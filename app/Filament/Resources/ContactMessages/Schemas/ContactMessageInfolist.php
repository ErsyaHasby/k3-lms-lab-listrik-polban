<?php

namespace App\Filament\Resources\ContactMessages\Schemas;

use Filament\Infolists\Components\TextEntry;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Schema;

class ContactMessageInfolist
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                Section::make('Informasi Pengirim')
                    ->schema([
                        TextEntry::make('name')
                            ->label('Nama Pengirim'),
                        TextEntry::make('email')
                            ->label('Alamat Email')
                            ->icon('heroicon-m-envelope'),
                        TextEntry::make('created_at')
                            ->label('Dikirim Pada')
                            ->dateTime()
                            ->icon('heroicon-m-clock'),
                    ])->columns(3),
                
                Section::make('Isi Pesan')
                    ->schema([
                        TextEntry::make('message')
                            ->label('')
                            ->prose()
                            ->columnSpanFull(),
                    ]),
            ]);
    }
}
