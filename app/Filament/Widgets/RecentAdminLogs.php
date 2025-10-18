<?php

namespace App\Filament\Widgets;

use App\Models\AdminLog;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Table;
use Filament\Widgets\TableWidget as BaseWidget;

class RecentAdminLogs extends BaseWidget
{
    protected static ?string $heading = 'Log Aktivitas Admin';

    protected static ?int $sort = 4;

    protected int | string | array $columnSpan = 'full';
    
    protected static ?string $pollingInterval = '30s';

    public function table(Table $table): Table
    {
        return $table
            ->query(
                AdminLog::query()
                    ->with(['user'])
                    ->latest()
                    ->limit(7)
            )
            ->columns([
                TextColumn::make('user.name')
                    ->label('Pengguna')
                    ->searchable()
                    ->sortable()
                    ->icon('heroicon-m-user-circle')
                    ->weight('medium'),
                TextColumn::make('action')
                    ->label('Aksi')
                    ->badge()
                    ->color(fn (string $state): string => match ($state) {
                        'create' => 'success',
                        'update' => 'warning',
                        'delete' => 'danger',
                        'view' => 'info',
                        default => 'gray',
                    })
                    ->formatStateUsing(fn (string $state): string => match ($state) {
                        'create' => 'Buat',
                        'update' => 'Ubah',
                        'delete' => 'Hapus',
                        'view' => 'Lihat',
                        default => ucfirst($state),
                    })
                    ->searchable()
                    ->sortable(),
                TextColumn::make('model')
                    ->label('Model')
                    ->searchable()
                    ->sortable()
                    ->formatStateUsing(fn (string $state): string => class_basename($state)),
                TextColumn::make('model_id')
                    ->label('ID')
                    ->sortable()
                    ->badge()
                    ->color('gray'),
                TextColumn::make('ip_address')
                    ->label('IP Address')
                    ->searchable()
                    ->toggleable(),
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
