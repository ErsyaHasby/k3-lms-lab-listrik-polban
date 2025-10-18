<?php

namespace App\Filament\Resources\MasterHazardAnalyses\Schemas;

use Filament\Infolists\Components\TextEntry;
use Filament\Schemas\Schema;

class MasterHazardAnalysisInfolist
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                TextEntry::make('potensi_bahaya'),
                TextEntry::make('frequensi')
                    ->numeric(),
                TextEntry::make('severity')
                    ->numeric(),
                TextEntry::make('mitigasi')
                    ->columnSpanFull(),
                TextEntry::make('created_at')
                    ->dateTime()
                    ->placeholder('-'),
                TextEntry::make('updated_at')
                    ->dateTime()
                    ->placeholder('-'),
            ]);
    }
}
