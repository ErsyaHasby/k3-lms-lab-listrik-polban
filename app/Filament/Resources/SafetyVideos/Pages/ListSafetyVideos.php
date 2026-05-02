<?php

namespace App\Filament\Resources\SafetyVideos\Pages;

use App\Filament\Resources\SafetyVideos\SafetyVideoResource;
use Filament\Actions\CreateAction;
use Filament\Resources\Pages\ListRecords;

class ListSafetyVideos extends ListRecords
{
    protected static string $resource = SafetyVideoResource::class;

    protected function getHeaderActions(): array
    {
        return [
            CreateAction::make(),
        ];
    }
}
