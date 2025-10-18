<?php

namespace App\Filament\Resources\MasterHazards\Pages;

use App\Filament\Resources\MasterHazards\MasterHazardResource;
use Filament\Actions\DeleteAction;
use Filament\Actions\ViewAction;
use Filament\Resources\Pages\EditRecord;

class EditMasterHazard extends EditRecord
{
    protected static string $resource = MasterHazardResource::class;

    protected function getHeaderActions(): array
    {
        return [
            ViewAction::make(),
            DeleteAction::make(),
        ];
    }
}
