<?php

namespace App\Filament\Resources\Practicums\Pages;

use App\Filament\Resources\Practicums\PracticumResource;
use Filament\Actions\EditAction;
use Filament\Resources\Pages\ViewRecord;

class ViewPracticum extends ViewRecord
{
    protected static string $resource = PracticumResource::class;

    protected function getHeaderActions(): array
    {
        return [
            EditAction::make(),
        ];
    }
}
