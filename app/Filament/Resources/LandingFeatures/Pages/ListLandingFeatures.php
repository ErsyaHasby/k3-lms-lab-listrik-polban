<?php

namespace App\Filament\Resources\LandingFeatures\Pages;

use App\Filament\Resources\LandingFeatures\LandingFeatureResource;
use Filament\Actions\CreateAction;
use Filament\Resources\Pages\ListRecords;

class ListLandingFeatures extends ListRecords
{
    protected static string $resource = LandingFeatureResource::class;

    protected function getHeaderActions(): array
    {
        return [
            CreateAction::make(),
        ];
    }
}
