<?php

namespace App\Filament\Resources\Lecturers\Pages;

use App\Filament\Resources\Lecturers\LecturerResource;
use Filament\Resources\Pages\CreateRecord;

class CreateLecturer extends CreateRecord
{
    protected static string $resource = LecturerResource::class;

    protected function mutateFormDataBeforeCreate(array $data): array
    {
        $data['role'] = 'lecturer';
        return $data;
    }
}
