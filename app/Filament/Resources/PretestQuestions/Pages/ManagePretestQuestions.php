<?php

namespace App\Filament\Resources\PretestQuestions\Pages;

use App\Filament\Resources\PretestQuestions\PretestQuestionResource;
use Filament\Actions\CreateAction;
use Filament\Resources\Pages\ManageRecords;

class ManagePretestQuestions extends ManageRecords
{
    protected static string $resource = PretestQuestionResource::class;

    protected function getHeaderActions(): array
    {
        return [
            CreateAction::make(),
        ];
    }
}
