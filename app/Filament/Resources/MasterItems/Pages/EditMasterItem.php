<?php

namespace App\Filament\Resources\MasterItems\Pages;

use App\Filament\Resources\MasterItems\MasterItemResource;
use Filament\Actions\DeleteAction;
use Filament\Actions\ViewAction;
use Filament\Resources\Pages\EditRecord;

class EditMasterItem extends EditRecord
{
    protected static string $resource = MasterItemResource::class;

    protected function getHeaderActions(): array
    {
        return [
            ViewAction::make(),
            DeleteAction::make(),
        ];
    }
}
