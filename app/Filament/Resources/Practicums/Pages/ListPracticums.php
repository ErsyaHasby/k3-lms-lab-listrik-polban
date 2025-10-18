<?php

namespace App\Filament\Resources\Practicums\Pages;

use App\Filament\Resources\Practicums\PracticumResource;
use Filament\Actions\CreateAction;
use Filament\Resources\Pages\ListRecords;

class ListPracticums extends ListRecords
{
    protected static string $resource = PracticumResource::class;

    protected function getHeaderActions(): array
    {
        return [
            CreateAction::make(),
        ];
    }
}
