<?php

namespace App\Filament\Widgets;

use App\Models\Logbook;
use Filament\Widgets\ChartWidget;

class LogbooksChart extends ChartWidget
{
    protected static ?int $sort = 2;
    
    protected int | string | array $columnSpan = 'full';

    public function getHeading(): ?string
    {
        return 'Logbook Activity';
    }

    public function getDescription(): ?string
    {
        return 'Aktivitas logbook 14 hari terakhir';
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
            return Logbook::whereBetween('created_at', [$date->copy()->startOfDay(), $date->copy()->endOfDay()])->count();
        });

        return [
            'datasets' => [
                [
                    'label' => 'Logbooks',
                    'data' => $counts->toArray(),
                    'borderColor' => '#3b82f6',
                    'backgroundColor' => 'rgba(59,130,246,0.2)',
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


