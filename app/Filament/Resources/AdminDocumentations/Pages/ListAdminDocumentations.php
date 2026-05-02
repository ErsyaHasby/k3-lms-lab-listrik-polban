<?php

namespace App\Filament\Resources\AdminDocumentations\Pages;

use App\Filament\Resources\AdminDocumentations\AdminDocumentationResource;
use Filament\Actions\CreateAction;
use Filament\Resources\Pages\ListRecords;

class ListAdminDocumentations extends ListRecords
{
    protected static string $resource = AdminDocumentationResource::class;

    protected function getHeaderActions(): array
    {
        return [
            CreateAction::make(),
        ];
    }
}
