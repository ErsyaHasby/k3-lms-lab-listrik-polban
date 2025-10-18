<?php

namespace App\Filament\Resources\Logbooks\Pages;

use App\Filament\Resources\Logbooks\LogbookResource;
use Filament\Actions\EditAction;
use Filament\Resources\Pages\ViewRecord;

class ViewLogbook extends ViewRecord
{
    protected static string $resource = LogbookResource::class;

    protected function getHeaderActions(): array
    {
        return [
            EditAction::make(),
        ];
    }
}
