<?php

namespace App\Filament\Resources\MasterHazards\Pages;

use App\Filament\Resources\MasterHazards\MasterHazardResource;
use Filament\Actions\CreateAction;
use Filament\Resources\Pages\ListRecords;

class ListMasterHazards extends ListRecords
{
    protected static string $resource = MasterHazardResource::class;

    protected function getHeaderActions(): array
    {
        return [
            CreateAction::make(),
        ];
    }
}
