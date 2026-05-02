<?php

namespace App\Filament\Resources\Logbooks;

use App\Filament\Resources\Logbooks\Pages\CreateLogbook;
use App\Filament\Resources\Logbooks\Pages\EditLogbook;
use App\Filament\Resources\Logbooks\Pages\ListLogbooks;
use App\Filament\Resources\Logbooks\Pages\ViewLogbook;
use App\Filament\Resources\Logbooks\Schemas\LogbookForm;
use App\Filament\Resources\Logbooks\Schemas\LogbookInfolist;
use App\Filament\Resources\Logbooks\Tables\LogbooksTable;
use App\Models\Logbook;
use BackedEnum;
use Filament\Resources\Resource;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Table;

class LogbookResource extends Resource
{
    protected static ?string $model = Logbook::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedBookmark;

    protected static string|\UnitEnum|null $navigationGroup = 'Laboratorium';

    protected static ?string $recordTitleAttribute = 'student_name';

    public static function form(Schema $schema): Schema
    {
        return LogbookForm::configure($schema);
    }

    public static function infolist(Schema $schema): Schema
    {
        return LogbookInfolist::configure($schema);
    }

    public static function table(Table $table): Table
    {
        return LogbooksTable::configure($table);
    }

    public static function getRelations(): array
    {
        return [
            //
        ];
    }

    public static function getPages(): array
    {
        return [
            'index' => ListLogbooks::route('/'),
            'create' => CreateLogbook::route('/create'),
            'view' => ViewLogbook::route('/{record}'),
            'edit' => EditLogbook::route('/{record}/edit'),
        ];
    }
}
