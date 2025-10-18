<?php

namespace App\Filament\Widgets;

use App\Models\AdminLog;
use Filament\Widgets\ChartWidget;

class AdminLogsChart extends ChartWidget
{
    protected static ?int $sort = 5;
    
    protected int | string | array $columnSpan = 'full';

    public function getHeading(): ?string
    {
        return 'Admin Activity';
    }

    public function getDescription(): ?string
    {
        return 'Aktivitas admin 14 hari terakhir';
    }

    protected function getMaxHeight(): ?string
    {
        return '300px';
    }

    protected function getData(): array
    {
        $start = now()->subDays(13)->startOfDay();

        $dates = collect(range(0, 13))->map(fn ($i) => $start->copy()->addDays($i));

        $counts = $dates->map(function ($date) {
            return AdminLog::whereBetween('created_at', [$date->copy()->startOfDay(), $date->copy()->endOfDay()])->count();
        });

        return [
            'datasets' => [
                [
                    'label' => 'Admin Logs',
                    'data' => $counts->toArray(),
                    'borderColor' => '#10b981',
                    'backgroundColor' => 'rgba(16,185,129,0.2)',
                    'tension' => 0.4,
                ],
            ],
            'labels' => $dates->map(fn ($d) => $d->format('d M'))->toArray(),
        ];
    }

    protected function getType(): string
    {
        return 'line';
    }
}


