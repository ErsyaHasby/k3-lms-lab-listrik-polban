<?php

namespace App\Filament\Resources\PracticumSchedules\Pages;

use App\Filament\Resources\PracticumSchedules\PracticumScheduleResource;
use Filament\Actions\DeleteAction;
use Filament\Resources\Pages\EditRecord;

class EditPracticumSchedule extends EditRecord
{
    protected static string $resource = PracticumScheduleResource::class;

    protected function getHeaderActions(): array
    {
        return [
            DeleteAction::make(),
        ];
    }
}
