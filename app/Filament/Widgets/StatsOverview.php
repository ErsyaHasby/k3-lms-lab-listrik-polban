<?php

namespace App\Filament\Widgets;

use App\Models\Course;
use App\Models\Lab;
use App\Models\Practicum;
use App\Models\Logbook;
use App\Models\User;
use App\Models\AdminLog;
use Filament\Widgets\StatsOverviewWidget as BaseWidget;
use Filament\Widgets\StatsOverviewWidget\Stat;

class StatsOverview extends BaseWidget
{
    protected static ?int $sort = 1;

    protected function getStats(): array
    {
        $logbooksToday = Logbook::whereDate('created_at', today())->count();
        $logbooksYesterday = Logbook::whereDate('created_at', today()->subDay())->count();
        $logbookTrend = $logbooksYesterday > 0 
            ? round((($logbooksToday - $logbooksYesterday) / $logbooksYesterday) * 100) 
            : 0;

        return [
            Stat::make('Total Practicums', Practicum::count())
                ->description('Jumlah praktikum tersedia')
                ->descriptionIcon('heroicon-m-clipboard-document-list')
                ->color('danger')
                ->chart([7, 12, 8, 15, 10, 18, Practicum::count()])
                ->chartColor('danger'),

            Stat::make('Total Logbooks', Logbook::count())
                ->description($logbookTrend >= 0 ? "↑ {$logbookTrend}% dari kemarin" : "↓ " . abs($logbookTrend) . "% dari kemarin")
                ->descriptionIcon('heroicon-m-book-open')
                ->color('success')
                ->chart([5, 10, 8, 15, 12, 18, $logbooksToday])
                ->chartColor('success'),

            Stat::make('Total Courses', Course::count())
                ->description('Mata kuliah terdaftar')
                ->descriptionIcon('heroicon-m-academic-cap')
                ->color('warning')
                ->chart([3, 5, 4, 6, 5, 6, Course::count()])
                ->chartColor('warning'),

            Stat::make('Total Labs', Lab::count())
                ->description('Laboratorium aktif')
                ->descriptionIcon('heroicon-m-beaker')
                ->color('danger')
                ->chart([2, 3, 4, 4, 5, 5, Lab::count()])
                ->chartColor('danger'),

            Stat::make('Total Users', User::count())
                ->description('Pengguna sistem')
                ->descriptionIcon('heroicon-m-users')
                ->color('gray')
                ->chart([1, 1, 2, 2, 2, 2, User::count()])
                ->chartColor('gray'),

            Stat::make('Total Admin Logs', AdminLog::count())
                ->description('Aktivitas tercatat')
                ->descriptionIcon('heroicon-m-rectangle-stack')
                ->color('danger')
                ->chart([10, 15, 20, 25, 30, 35, AdminLog::count()])
                ->chartColor('danger'),
        ];
    }
}
