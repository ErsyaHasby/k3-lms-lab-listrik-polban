<?php

namespace App\Filament\Resources\MasterHazardAnalyses\Pages;

use App\Filament\Resources\MasterHazardAnalyses\MasterHazardAnalysisResource;
use Filament\Actions\CreateAction;
use Filament\Resources\Pages\ListRecords;

class ListMasterHazardAnalyses extends ListRecords
{
    protected static string $resource = MasterHazardAnalysisResource::class;

    protected function getHeaderActions(): array
    {
        return [
            CreateAction::make(),
        ];
    }
}
