<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Logbook;
use App\Models\LogbookEntry;
use App\Models\Practicum;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Maatwebsite\Excel\Facades\Excel;
use PhpOffice\PhpSpreadsheet\Spreadsheet;
use PhpOffice\PhpSpreadsheet\Writer\Xlsx;
use PhpOffice\PhpSpreadsheet\Style\Alignment;
use PhpOffice\PhpSpreadsheet\Style\Border;
use PhpOffice\PhpSpreadsheet\Style\Fill;

class LogbookExportController extends Controller
{
    /**
     * Get list of practicums that a student (by NIM) has logbooks for.
     */
    public function practicums(Request $request): JsonResponse
    {
        $request->validate([
            'nim' => 'required|string|size:9',
        ]);

        $logbooks = Logbook::where('student_nim', $request->nim)
            ->with('practicum.course.lab')
            ->get();

        $practicums = $logbooks->map(function ($logbook) {
            return [
                'id' => $logbook->practicum->id ?? null,
                'title' => $logbook->practicum->title ?? 'Tidak Diketahui',
                'course' => $logbook->practicum->course->name ?? null,
                'lab' => $logbook->practicum->course->lab->name ?? null,
                'logbook_id' => $logbook->id,
                'entry_count' => $logbook->entries()->count(),
            ];
        })->filter(fn ($p) => $p['id'] !== null)->values();

        return response()->json([
            'success' => true,
            'data' => $practicums,
            'student_name' => $logbooks->first()->student_name ?? null,
        ]);
    }

    /**
     * Export logbook data as XLSX or PDF.
     */
    public function export(Request $request)
    {
        $request->validate([
            'nim' => 'required|string|size:9',
            'name' => 'required|string|max:255',
            'format' => 'required|in:xlsx,pdf',
            'filter_type' => 'required|in:all,practicum,date_range,practicum_date_range',
            'practicum_id' => 'nullable|integer',
            'date_from' => 'nullable|date',
            'date_to' => 'nullable|date',
        ]);

        // Build query
        $query = LogbookEntry::whereHas('logbook', function ($q) use ($request) {
            $q->where('student_nim', $request->nim);
            if ($request->practicum_id) {
                $q->where('practicum_id', $request->practicum_id);
            }
        });

        // Apply date filters
        if ($request->date_from) {
            $query->where('tanggal', '>=', $request->date_from);
        }
        if ($request->date_to) {
            $query->where('tanggal', '<=', $request->date_to);
        }

        $entries = $query->with('logbook.practicum.course.lab')
            ->orderBy('tanggal', 'asc')
            ->get();

        if ($entries->isEmpty()) {
            return response()->json([
                'success' => false,
                'message' => 'Tidak ada data logbook yang ditemukan untuk filter yang dipilih.'
            ], 404);
        }

        // Get practicum info for header
        $practicumTitle = 'Semua Praktikum';
        $courseTitle = '';
        $labTitle = 'Laboratorium Teknik Listrik';
        if ($request->practicum_id) {
            $practicum = Practicum::with('course.lab')->find($request->practicum_id);
            if ($practicum) {
                $practicumTitle = $practicum->title;
                $courseTitle = $practicum->course->name ?? '';
                $labTitle = $practicum->course->lab->name ?? $labTitle;
            }
        }

        $exportData = [
            'nim' => $request->nim,
            'name' => $request->name,
            'practicum_title' => $practicumTitle,
            'course_title' => $courseTitle,
            'lab_title' => $labTitle,
            'entries' => $entries,
            'date_from' => $request->date_from,
            'date_to' => $request->date_to,
        ];

        if ($request->format === 'pdf') {
            return $this->exportPdf($exportData);
        }

        return $this->exportXlsx($exportData);
    }

    /**
     * Generate PDF export.
     */
    private function exportPdf(array $data)
    {
        $pdf = Pdf::loadView('exports.logbook-pdf', $data);
        $pdf->setPaper('A4', 'landscape');

        $safeName = preg_replace('/[^a-zA-Z0-9 ]/', '', $data['name']);
        $safeName = str_replace(' ', '_', $safeName);
        $filename = 'Logbook_' . $data['nim'] . '_' . $safeName . '_' . now()->format('Y-m-d') . '.pdf';

        return $pdf->download($filename);
    }

    /**
     * Generate XLSX export.
     */
    private function exportXlsx(array $data)
    {
        $spreadsheet = new Spreadsheet();
        $sheet = $spreadsheet->getActiveSheet();
        $sheet->setTitle('Logbook');

        // --- Header Section ---
        $sheet->mergeCells('A1:G1');
        $sheet->setCellValue('A1', 'LOGBOOK PRAKTIKUM MAHASISWA');
        $sheet->getStyle('A1')->getFont()->setBold(true)->setSize(14);
        $sheet->getStyle('A1')->getAlignment()->setHorizontal(Alignment::HORIZONTAL_CENTER);

        $sheet->mergeCells('A2:G2');
        $sheet->setCellValue('A2', $data['lab_title'] . ' — Program Studi Teknik Listrik Jurusan Teknik Elektro, Politeknik Negeri Bandung');
        $sheet->getStyle('A2')->getAlignment()->setHorizontal(Alignment::HORIZONTAL_CENTER);
        $sheet->getStyle('A2')->getFont()->setSize(9);

        $sheet->mergeCells('A3:G3');
        $sheet->setCellValue('A3', '');

        // Student info
        $sheet->setCellValue('A4', 'Nama');
        $sheet->setCellValue('B4', ': ' . $data['name']);
        $sheet->setCellValue('A5', 'NIM');
        $sheet->setCellValue('B5', ': ' . $data['nim']);
        $sheet->setCellValue('A6', 'Praktikum');
        $sheet->setCellValue('B6', ': ' . $data['practicum_title']);
        $sheet->getStyle('A4:A6')->getFont()->setBold(true);

        if ($data['date_from'] || $data['date_to']) {
            $sheet->setCellValue('A7', 'Periode');
            $dateRange = ($data['date_from'] ?? '...') . ' s/d ' . ($data['date_to'] ?? '...');
            $sheet->setCellValue('B7', ': ' . $dateRange);
            $sheet->getStyle('A7')->getFont()->setBold(true);
            $startRow = 9;
        } else {
            $startRow = 8;
        }

        // --- Table Header ---
        $headers = ['No', 'Tanggal', 'Pertemuan', 'Kegiatan', 'Evaluasi', 'Keterangan', 'Validasi'];
        $cols = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];

        foreach ($headers as $i => $header) {
            $cell = $cols[$i] . $startRow;
            $sheet->setCellValue($cell, $header);
        }

        $headerRange = 'A' . $startRow . ':G' . $startRow;
        $sheet->getStyle($headerRange)->applyFromArray([
            'font' => ['bold' => true, 'color' => ['rgb' => 'FFFFFF'], 'size' => 10],
            'fill' => ['fillType' => Fill::FILL_SOLID, 'startColor' => ['rgb' => '2C3E6B']],
            'alignment' => ['horizontal' => Alignment::HORIZONTAL_CENTER],
            'borders' => ['allBorders' => ['borderStyle' => Border::BORDER_THIN]],
        ]);

        // --- Data Rows ---
        $row = $startRow + 1;
        foreach ($data['entries'] as $idx => $entry) {
            $sheet->setCellValue('A' . $row, $idx + 1);
            $sheet->setCellValue('B' . $row, $entry->tanggal ? $entry->tanggal->format('d/m/Y') : '-');
            $sheet->setCellValue('C' . $row, $entry->pertemuan ?? '-');
            $sheet->setCellValue('D' . $row, $entry->kegiatan ?? '-');
            $sheet->setCellValue('E' . $row, $entry->evaluasi ?? '-');
            $sheet->setCellValue('F' . $row, $entry->keterangan ?? '-');
            $sheet->setCellValue('G' . $row, $entry->validasi ?? '-');

            $sheet->getStyle('A' . $row . ':G' . $row)->getBorders()->getAllBorders()
                ->setBorderStyle(Border::BORDER_THIN);
            $sheet->getStyle('A' . $row)->getAlignment()->setHorizontal(Alignment::HORIZONTAL_CENTER);

            $row++;
        }

        // Column widths
        $sheet->getColumnDimension('A')->setWidth(5);
        $sheet->getColumnDimension('B')->setWidth(14);
        $sheet->getColumnDimension('C')->setWidth(14);
        $sheet->getColumnDimension('D')->setWidth(30);
        $sheet->getColumnDimension('E')->setWidth(22);
        $sheet->getColumnDimension('F')->setWidth(22);
        $sheet->getColumnDimension('G')->setWidth(12);

        // Write to response
        $safeName = preg_replace('/[^a-zA-Z0-9 ]/', '', $data['name']);
        $safeName = str_replace(' ', '_', $safeName);
        $filename = 'Logbook_' . $data['nim'] . '_' . $safeName . '_' . now()->format('Y-m-d') . '.xlsx';

        $writer = new Xlsx($spreadsheet);

        return response()->streamDownload(function () use ($writer) {
            $writer->save('php://output');
        }, $filename, [
            'Content-Type' => 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        ]);
    }
}
