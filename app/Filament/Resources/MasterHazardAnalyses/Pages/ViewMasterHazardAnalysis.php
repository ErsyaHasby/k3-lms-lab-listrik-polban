<?php

namespace App\Filament\Resources\MasterHazardAnalyses\Pages;

use App\Filament\Resources\MasterHazardAnalyses\MasterHazardAnalysisResource;
use Filament\Actions\EditAction;
use Filament\Resources\Pages\ViewRecord;

class ViewMasterHazardAnalysis extends ViewRecord
{
    protected static string $resource = MasterHazardAnalysisResource::class;

    protected function getHeaderActions(): array
    {
        return [
            EditAction::make(),
        ];
    }
}
