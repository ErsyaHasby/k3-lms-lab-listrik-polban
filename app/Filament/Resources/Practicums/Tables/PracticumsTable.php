<?php

namespace App\Filament\Resources\Practicums\Tables;

use Filament\Actions\BulkActionGroup;
use Filament\Actions\DeleteAction;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\EditAction;
use Filament\Actions\ViewAction;
use Filament\Actions\Action;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Columns\ImageColumn;
use Filament\Tables\Table;

class PracticumsTable
{
    public static function configure(Table $table): Table
    {
        return $table
            ->columns([
                TextColumn::make('title')
                    ->label('Judul Praktikum')
                    ->searchable()
                    ->sortable(),
                TextColumn::make('course.name')
                    ->label('Mata Kuliah')
                    ->searchable()
                    ->sortable(),
                TextColumn::make('course.lab.name')
                    ->label('Laboratorium')
                    ->searchable()
                    ->sortable(),
                ImageColumn::make('qr_code')
                    ->label('QR Code')
                    ->square()
                    ->size(80),
                TextColumn::make('hazards_count')
                    ->label('Bahaya')
                    ->getStateUsing(fn ($record) => $record->masterHazards()->count())
                    ->badge()
                    ->color('warning')
                    ->alignCenter(),
                TextColumn::make('analyses_count')
                    ->label('Analisis')
                    ->getStateUsing(fn ($record) => $record->masterHazardAnalyses()->count())
                    ->badge()
                    ->color('danger')
                    ->alignCenter(),
                TextColumn::make('items_count')
                    ->label('Alat & Bahan')
                    ->getStateUsing(fn ($record) => $record->masterItems()->count())
                    ->badge()
                    ->color('success')
                    ->alignCenter(),
                TextColumn::make('updated_at')
                    ->label('Diperbarui')
                    ->dateTime('d M Y H:i')
                    ->sortable()
                    ->toggleable(isToggledHiddenByDefault: true),
            ])
            ->filters([
                //
            ])
            ->recordActions([
                ViewAction::make(),
                EditAction::make(),
                Action::make('downloadQR')
                    ->label('Download QR')
                    ->icon('heroicon-o-arrow-down-tray')
                    ->url(fn ($record) => route('practicum.qr.download', $record->id))
                    ->openUrlInNewTab(),
                DeleteAction::make(),
            ])
            ->toolbarActions([
                BulkActionGroup::make([
                    DeleteBulkAction::make(),
                ]),
            ]);
    }
}
