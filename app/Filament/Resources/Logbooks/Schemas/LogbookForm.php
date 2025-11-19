<?php

namespace App\Filament\Resources\Logbooks\Schemas;

use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Textarea;
use Filament\Schemas\Schema;

class LogbookForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                TextInput::make('practicum_id')
                    ->required()
                    ->numeric(),
                TextInput::make('student_name')
                    ->required(),
                TextInput::make('student_nim')
                    ->required(),
                Textarea::make('progress')
                    ->label('Progress')
                    ->columnSpanFull(),
            ]);
    }
}
