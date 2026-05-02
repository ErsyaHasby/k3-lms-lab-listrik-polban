<?php

namespace App\Filament\Resources\LandingFeatures\Pages;

use App\Filament\Resources\LandingFeatures\LandingFeatureResource;
use Filament\Actions\DeleteAction;
use Filament\Resources\Pages\EditRecord;

class EditLandingFeature extends EditRecord
{
    protected static string $resource = LandingFeatureResource::class;

    protected function getHeaderActions(): array
    {
        return [
            DeleteAction::make(),
        ];
    }
}
