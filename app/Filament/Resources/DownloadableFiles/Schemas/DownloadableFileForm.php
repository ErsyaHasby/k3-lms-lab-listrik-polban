<?php

namespace App\Filament\Resources\DownloadableFiles\Schemas;

use Filament\Schemas\Schema;

class DownloadableFileForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                //
            ]);
    }
}
