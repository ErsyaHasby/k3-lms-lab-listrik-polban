<?php

namespace App\Filament\Resources\ContactMessages\Tables;

use Filament\Actions\ViewAction;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Columns\Layout\Stack;
use Filament\Tables\Columns\Layout\Split;
use Filament\Tables\Table;

class ContactMessagesTable
{
    public static function configure(Table $table): Table
    {
        return $table
            ->contentGrid([
                'md' => 2,
                'xl' => 3,
            ])
            ->columns([
                Stack::make([
                    Split::make([
                        TextColumn::make('name')
                            ->weight('bold')
                            ->searchable(),
                        TextColumn::make('created_at')
                            ->dateTime()
                            ->size('xs')
                            ->color('gray')
                            ->grow(false),
                    ]),
                    TextColumn::make('email')
                        ->size('sm')
                        ->color('gray')
                        ->icon('heroicon-m-envelope'),
                    TextColumn::make('message')
                        ->limit(150)
                        ->color('gray')
                        ->wrap(),
                ])->space(3),
            ])
            ->filters([
                //
            ])
            ->recordActions([
                ViewAction::make(),
            ])
            ->toolbarActions([
                // No bulk actions
            ]);
    }
}
