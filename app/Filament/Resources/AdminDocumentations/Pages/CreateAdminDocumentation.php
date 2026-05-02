<?php

namespace App\Filament\Resources\AdminDocumentations\Pages;

use App\Filament\Resources\AdminDocumentations\AdminDocumentationResource;
use Filament\Resources\Pages\CreateRecord;

class CreateAdminDocumentation extends CreateRecord
{
    protected static string $resource = AdminDocumentationResource::class;
}
