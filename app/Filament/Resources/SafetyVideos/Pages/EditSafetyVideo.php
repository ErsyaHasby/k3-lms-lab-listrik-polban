<?php

namespace App\Filament\Resources\SafetyVideos\Pages;

use App\Filament\Resources\SafetyVideos\SafetyVideoResource;
use Filament\Actions\DeleteAction;
use Filament\Resources\Pages\EditRecord;

class EditSafetyVideo extends EditRecord
{
    protected static string $resource = SafetyVideoResource::class;

    protected function getHeaderActions(): array
    {
        return [
            DeleteAction::make(),
        ];
    }
}
