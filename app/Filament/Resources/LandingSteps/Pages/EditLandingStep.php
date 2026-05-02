<?php

namespace App\Filament\Resources\LandingSteps\Pages;

use App\Filament\Resources\LandingSteps\LandingStepResource;
use Filament\Actions\DeleteAction;
use Filament\Resources\Pages\EditRecord;

class EditLandingStep extends EditRecord
{
    protected static string $resource = LandingStepResource::class;

    protected function getHeaderActions(): array
    {
        return [
            DeleteAction::make(),
        ];
    }
}
