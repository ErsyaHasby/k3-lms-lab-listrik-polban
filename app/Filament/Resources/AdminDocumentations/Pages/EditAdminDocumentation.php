<?php

namespace App\Filament\Resources\AdminDocumentations\Pages;

use App\Filament\Resources\AdminDocumentations\AdminDocumentationResource;
use Filament\Actions\DeleteAction;
use Filament\Resources\Pages\EditRecord;

class EditAdminDocumentation extends EditRecord
{
    protected static string $resource = AdminDocumentationResource::class;

    protected function getHeaderActions(): array
    {
        return [
            DeleteAction::make(),
        ];
    }
}
