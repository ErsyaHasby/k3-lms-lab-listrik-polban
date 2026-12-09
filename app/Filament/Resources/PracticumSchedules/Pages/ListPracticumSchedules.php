<?php

namespace App\Filament\Resources\PracticumSchedules\Pages;

use App\Filament\Resources\PracticumSchedules\PracticumScheduleResource;
use Filament\Actions\CreateAction;
use Filament\Resources\Pages\ListRecords;

class ListPracticumSchedules extends ListRecords
{
    protected static string $resource = PracticumScheduleResource::class;

    protected function getHeaderActions(): array
    {
        return [
            CreateAction::make(),
        ];
    }
}
