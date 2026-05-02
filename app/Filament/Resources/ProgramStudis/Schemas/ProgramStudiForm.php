<?php

namespace App\Filament\Resources\ProgramStudis\Schemas;

use Filament\Forms\Components\TextInput;
use Filament\Schemas\Schema;

class ProgramStudiForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                TextInput::make('name')
                    ->required()
                    ->maxLength(255),
                TextInput::make('identifier')
                    ->label('Kode Identifier (2 Digit)')
                    ->required()
                    ->unique(ignoreRecord: true)
                    ->length(2)
                    ->numeric(),
            ]);
    }
}
