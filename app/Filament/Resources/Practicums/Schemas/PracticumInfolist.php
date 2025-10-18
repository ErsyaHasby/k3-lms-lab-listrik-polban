<?php

namespace App\Filament\Resources\Practicums\Schemas;

use Filament\Infolists\Components\TextEntry;
use Filament\Schemas\Schema;

class PracticumInfolist
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                TextEntry::make('title'),
                TextEntry::make('course.name')
                    ->label('Course'),
                TextEntry::make('k3_analysis')
                    ->placeholder('-')
                    ->columnSpanFull(),
                TextEntry::make('qr_code_path')
                    ->placeholder('-'),
                TextEntry::make('created_at')
                    ->dateTime()
                    ->placeholder('-'),
                TextEntry::make('updated_at')
                    ->dateTime()
                    ->placeholder('-'),
            ]);
    }
}
