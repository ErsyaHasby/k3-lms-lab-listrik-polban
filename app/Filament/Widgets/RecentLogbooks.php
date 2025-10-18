<?php

namespace App\Filament\Widgets;

use App\Models\Logbook;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Table;
use Filament\Widgets\TableWidget as BaseWidget;

class RecentLogbooks extends BaseWidget
{
    protected static ?string $heading = 'Logbook Terbaru';

    protected static ?int $sort = 3;

    protected int | string | array $columnSpan = 'full';
    
    protected static ?string $pollingInterval = '10s';

    public function table(Table $table): Table
    {
        return $table
            ->query(
                Logbook::query()
                    ->with(['practicum'])
                    ->latest()
                    ->limit(7)
            )
            ->columns([
                TextColumn::make('practicum.title')
                    ->label('Praktikum')
                    ->searchable()
                    ->sortable()
                    ->wrap()
                    ->weight('medium'),
                TextColumn::make('student_name')
                    ->label('Nama Mahasiswa')
                    ->searchable()
                    ->sortable()
                    ->icon('heroicon-m-user'),
                TextColumn::make('student_nim')
                    ->label('NIM')
                    ->searchable()
                    ->sortable()
                    ->badge()
                    ->color('gray'),
                TextColumn::make('created_at')
                    ->label('Waktu')
                    ->dateTime('d M Y, H:i')
                    ->sortable()
                    ->since()
                    ->description(fn ($record) => $record->created_at->format('d M Y, H:i'))
                    ->toggleable(),
            ])
            ->defaultSort('created_at', 'desc')
            ->paginated(false)
            ->striped();
    }
}
