<?php

namespace App\Filament\Widgets;

use App\Models\Logbook;
use Filament\Notifications\Notification;
use Filament\Widgets\Widget;
use Illuminate\Support\Facades\Response;
use Barryvdh\DomPDF\Facade\Pdf;

class LogbookExportWidget extends Widget
{
    protected static ?string $heading = 'Export Logbook';
    
    protected static ?int $sort = 6;
    
    protected int | string | array $columnSpan = 'full';
    
    protected static bool $isLazy = false;
    
    protected string $view = 'filament.widgets.logbook-export';

    public array $data = [
        'export_type' => 'excel',
        'student_name' => '',
        'student_nim' => '',
    ];

    public function export()
    {
        $query = Logbook::query()->with('practicum');

        if (!empty($this->data['student_name'])) {
            $query->where('student_name', 'like', '%' . $this->data['student_name'] . '%');
        }

        if (!empty($this->data['student_nim'])) {
            $query->where('student_nim', 'like', '%' . $this->data['student_nim'] . '%');
        }

        $logbooks = $query->orderByDesc('created_at')->get();

        if ($logbooks->isEmpty()) {
            Notification::make()
                ->title('Tidak ada data logbook')
                ->warning()
                ->send();
            return;
        }

        $exportType = $this->data['export_type'] ?? 'excel';

        if ($exportType === 'excel') {
            return $this->exportExcel($logbooks);
        } else {
            return $this->exportPdf($logbooks);
        }
    }

    protected function exportExcel($logbooks)
    {
        $filename = 'logbook_' . date('Y-m-d_His') . '.csv';
        
        $csv = $this->generateCsv($logbooks);
        
        Notification::make()
            ->title('Export berhasil')
            ->body('File Excel telah diunduh')
            ->success()
            ->send();

        return Response::streamDownload(function() use ($csv) {
            echo $csv;
        }, $filename, [
            'Content-Type' => 'text/csv; charset=UTF-8',
            'Content-Disposition' => 'attachment; filename="' . $filename . '"',
            'Cache-Control' => 'no-cache, no-store, must-revalidate',
            'Pragma' => 'no-cache',
            'Expires' => '0',
        ]);
    }

    protected function generateCsv($logbooks)
    {
        $output = chr(0xEF).chr(0xBB).chr(0xBF); // BOM for UTF-8
        
        // Header row
        $output .= '"No","Praktikum","Nama Mahasiswa","NIM","Tanggal"' . "\n";
        
        // Data rows
        foreach ($logbooks as $index => $logbook) {
            $output .= '"' . ($index + 1) . '",';
            $output .= '"' . str_replace('"', '""', $logbook->practicum?->title ?? '-') . '",';
            $output .= '"' . str_replace('"', '""', $logbook->student_name) . '",';
            $output .= '"' . str_replace('"', '""', $logbook->student_nim) . '",';
            $output .= '"' . $logbook->created_at->format('d/m/Y H:i') . '"' . "\n";
        }
        
        return $output;
    }

    protected function exportPdf($logbooks)
    {
        $filename = 'logbook_' . date('Y-m-d_His') . '.pdf';

        $pdf = Pdf::loadView('exports.logbooks-pdf', [
            'logbooks' => $logbooks,
            'student_name' => $this->data['student_name'],
            'student_nim' => $this->data['student_nim'],
            'export_date' => now()->format('d F Y'),
        ]);

        $pdf->setPaper('A4', 'portrait');
        
        Notification::make()
            ->title('Export berhasil')
            ->body('File PDF telah diunduh')
            ->success()
            ->send();

        return Response::streamDownload(function() use ($pdf) {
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


