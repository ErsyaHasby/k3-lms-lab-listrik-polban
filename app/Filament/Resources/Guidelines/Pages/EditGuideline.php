<?php

namespace App\Filament\Resources\Guidelines\Pages;

use App\Filament\Resources\Guidelines\GuidelineResource;
use Filament\Actions\DeleteAction;
use Filament\Resources\Pages\EditRecord;

class EditGuideline extends EditRecord
{
    protected static string $resource = GuidelineResource::class;

    protected function getHeaderActions(): array
    {
        return [
            DeleteAction::make(),
        ];
    }
}
