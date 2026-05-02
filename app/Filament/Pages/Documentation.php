<?php

namespace App\Filament\Pages;

use App\Models\AdminDocumentation;
use BackedEnum;
use Filament\Pages\Page;
use UnitEnum;

class Documentation extends Page
{
    protected static string|\BackedEnum|null $navigationIcon = 'heroicon-o-book-open';

    protected string $view = 'filament.pages.documentation';

    protected static ?string $title = 'Dokumentasi Sistem';

    protected static ?string $navigationLabel = 'Dokumentasi';

    protected static string|\UnitEnum|null $navigationGroup = 'Sistem';

    protected static ?int $navigationSort = 1;

    protected $queryString = ['recordId' => ['as' => 'record', 'except' => '']];
    
    public ?int $recordId = null;

    public function getDocumentations()
    {
        return $this->getFlattenedDocumentations()->groupBy('category');
    }

    public function getFlattenedDocumentations()
    {
        return AdminDocumentation::where('is_active', true)
            ->orderBy('category')
            ->orderBy('order')
            ->get();
    }

    public function getActiveRecord()
    {
        if ($this->recordId) {
            return AdminDocumentation::find($this->recordId);
        }
        return $this->getFlattenedDocumentations()->first();
    }
}
