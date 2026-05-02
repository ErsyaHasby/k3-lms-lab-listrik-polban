<?php

namespace App\Filament\Resources\MasterHazardAnalyses\Schemas;

use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Textarea;
use Filament\Schemas\Schema;

class MasterHazardAnalysisForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                TextInput::make('potensi_bahaya')
                    ->required(),
                TextInput::make('frequensi')
                    ->required(),
                TextInput::make('severity')
                    ->required(),
                Textarea::make('mitigasi')
                    ->required()
                    ->columnSpanFull(),
            ]);
    }
}
