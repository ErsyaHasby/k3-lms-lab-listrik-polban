<?php

namespace App\Filament\Resources\MasterInstructions\Pages;

use App\Filament\Resources\MasterInstructions\MasterInstructionResource;
use Filament\Actions\CreateAction;
use Filament\Resources\Pages\ListRecords;

class ListMasterInstructions extends ListRecords
{
    protected static string $resource = MasterInstructionResource::class;

    protected function getHeaderActions(): array
    {
        return [
            CreateAction::make(),
        ];
    }
}
