<?php

namespace App\Filament\Resources\MasterInstructions\Pages;

use App\Filament\Resources\MasterInstructions\MasterInstructionResource;
use Filament\Actions\DeleteAction;
use Filament\Actions\ViewAction;
use Filament\Resources\Pages\EditRecord;

class EditMasterInstruction extends EditRecord
{
    protected static string $resource = MasterInstructionResource::class;

    protected function getHeaderActions(): array
    {
        return [
            ViewAction::make(),
            DeleteAction::make(),
        ];
    }
}
