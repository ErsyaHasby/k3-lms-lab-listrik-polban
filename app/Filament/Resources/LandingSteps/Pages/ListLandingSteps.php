<?php

namespace App\Filament\Resources\LandingSteps\Pages;

use App\Filament\Resources\LandingSteps\LandingStepResource;
use Filament\Actions\CreateAction;
use Filament\Resources\Pages\ListRecords;

class ListLandingSteps extends ListRecords
{
    protected static string $resource = LandingStepResource::class;

    protected function getHeaderActions(): array
    {
        return [
            CreateAction::make(),
        ];
    }
}
