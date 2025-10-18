<?php

namespace App\Filament\Resources\MasterInstructions\Pages;

use App\Filament\Resources\MasterInstructions\MasterInstructionResource;
use Filament\Actions\EditAction;
use Filament\Resources\Pages\ViewRecord;

class ViewMasterInstruction extends ViewRecord
{
    protected static string $resource = MasterInstructionResource::class;

    protected function getHeaderActions(): array
    {
        return [
            EditAction::make(),
        ];
    }
}
