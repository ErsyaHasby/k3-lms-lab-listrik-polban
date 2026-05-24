<?php

namespace App\Filament\Resources\Labs\Schemas;

use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\FileUpload;
use Filament\Schemas\Schema;

class LabForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                TextInput::make('name')
                    ->required(),
                TextInput::make('code')
                    ->required()
                    ->unique(ignoreRecord: true),
                TextInput::make('capacity')
                    ->numeric()
                    ->required(),
                Textarea::make('description')
                    ->rows(3)
                    ->columnSpanFull(),
                FileUpload::make('image_path')
                    ->label('Foto Laboratorium')
                    ->image()
                    ->disk('public')
                    ->directory('labs')
                    ->visibility('public')
                    ->columnSpanFull(),
            ]);
    }
}
