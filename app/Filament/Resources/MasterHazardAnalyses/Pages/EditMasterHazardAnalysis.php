<?php

namespace App\Filament\Resources\MasterHazardAnalyses\Pages;

use App\Filament\Resources\MasterHazardAnalyses\MasterHazardAnalysisResource;
use Filament\Actions\DeleteAction;
use Filament\Actions\ViewAction;
use Filament\Resources\Pages\EditRecord;

class EditMasterHazardAnalysis extends EditRecord
{
    protected static string $resource = MasterHazardAnalysisResource::class;

    protected function getHeaderActions(): array
    {
        return [
            ViewAction::make(),
            DeleteAction::make(),
        ];
    }
}
