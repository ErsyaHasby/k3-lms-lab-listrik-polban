<?php

namespace App\Filament\Resources\MasterHazards\Pages;

use App\Filament\Resources\MasterHazards\MasterHazardResource;
use Filament\Actions\EditAction;
use Filament\Resources\Pages\ViewRecord;

class ViewMasterHazard extends ViewRecord
{
    protected static string $resource = MasterHazardResource::class;

    protected function getHeaderActions(): array
    {
        return [
            EditAction::make(),
        ];
    }
}
