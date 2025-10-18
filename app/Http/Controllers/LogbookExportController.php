<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Response;
use Barryvdh\DomPDF\Facade\Pdf;

class LogbookExportController extends Controller
{
    public function download(Request $request)
    {
        $logbooks = collect(session('export_logbooks', []));
        $exportType = session('export_type', 'excel');
        $filters = session('export_filters', []);

        if ($logbooks->isEmpty()) {
            abort(404, 'No data to export');
        }

        // Clear session data
        session()->forget(['export_logbooks', 'export_type', 'export_filters']);

        if ($exportType === 'excel') {
            return $this->downloadExcel($logbooks, $filters);
        } else {
            return $this->downloadPdf($logbooks, $filters);
        }
    }

    protected function downloadExcel($logbooks, $filters)
    {
        $filename = 'logbook_' . date('Y-m-d_His') . '.csv';
        
        $headers = [
            'Content-Type' => 'text/csv; charset=UTF-8',
            'Content-Disposition' => 'attachment; filename="' . $filename . '"',
            'Cache-Control' => 'no-cache, no-store, must-revalidate',
            'Pragma' => 'no-cache',
            'Expires' => '0',
        ];

        $callback = function() use ($logbooks) {
            $file = fopen('php://output', 'w');
            
            // Add BOM for UTF-8 (Excel compatibility)
            fprintf($file, chr(0xEF).chr(0xBB).chr(0xBF));
            
            // Header row
            fputcsv($file, ['No', 'Praktikum', 'Nama Mahasiswa', 'NIM', 'Tanggal']);
            
            // Data rows
            foreach ($logbooks as $index => $logbook) {
                $logbook = (object) $logbook;
                $practicum = isset($logbook->practicum) ? (object) $logbook->practicum : null;
                
                fputcsv($file, [
                    $index + 1,
                    $practicum->title ?? '-',
                    $logbook->student_name ?? '-',
                    $logbook->student_nim ?? '-',
                    isset($logbook->created_at) ? date('d/m/Y H:i', strtotime($logbook->created_at)) : '-',
                ]);
            }
            
            fclose($file);
        };

        return Response::stream($callback, 200, $headers);
    }

    protected function downloadPdf($logbooks, $filters)
    {
        $filename = 'logbook_' . date('Y-m-d_His') . '.pdf';

        $pdf = Pdf::loadView('exports.logbooks-pdf', [
            'logbooks' => $logbooks,
            'student_name' => $filters['student_name'] ?? '',
            'student_nim' => $filters['student_nim'] ?? '',
            'export_date' => now()->format('d F Y'),
        ]);

        // Set paper size and orientation
        $pdf->setPaper('A4', 'portrait');
        
        // Stream with proper headers to avoid IDM issues
        return response()->streamDownload(function() use ($pdf) {
            echo $pdf->output();
        }, $filename, [
            'Content-Type' => 'application/pdf',
            'Content-Disposition' => 'attachment; filename="' . $filename . '"',
            'Cache-Control' => 'no-cache, no-store, must-revalidate',
            'Pragma' => 'no-cache',
            'Expires' => '0',
        ]);
    }
}
