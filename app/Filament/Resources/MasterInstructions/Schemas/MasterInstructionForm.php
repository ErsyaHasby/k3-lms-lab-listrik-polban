<?php

namespace App\Filament\Resources\MasterInstructions\Schemas;

use Filament\Forms\Components\Textarea;
use Filament\Schemas\Schema;

class MasterInstructionForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                Textarea::make('text')
                    ->required()
                    ->columnSpanFull(),
            ]);
    }
}
