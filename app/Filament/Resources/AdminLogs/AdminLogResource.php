<?php

namespace App\Filament\Resources\AdminLogs;

use App\Filament\Resources\AdminLogs\Pages\CreateAdminLog;
use App\Filament\Resources\AdminLogs\Pages\EditAdminLog;
use App\Filament\Resources\AdminLogs\Pages\ListAdminLogs;
use App\Filament\Resources\AdminLogs\Pages\ViewAdminLog;
use App\Filament\Resources\AdminLogs\Schemas\AdminLogForm;
use App\Filament\Resources\AdminLogs\Schemas\AdminLogInfolist;
use App\Filament\Resources\AdminLogs\Tables\AdminLogsTable;
use App\Models\AdminLog;
use BackedEnum;
use Filament\Resources\Resource;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Table;

class AdminLogResource extends Resource
{
    protected static ?string $model = AdminLog::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedRectangleStack;

    protected static string|\UnitEnum|null $navigationGroup = 'System';

    protected static ?int $navigationSort = 99;

    public static function form(Schema $schema): Schema
    {
        return AdminLogForm::configure($schema);
    }

    public static function infolist(Schema $schema): Schema
    {
        return AdminLogInfolist::configure($schema);
    }

    public static function table(Table $table): Table
    {
        return AdminLogsTable::configure($table);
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
            'index' => ListAdminLogs::route('/'),
            'view' => ViewAdminLog::route('/{record}'),
        ];
    }

    public static function canCreate(): bool
    {
        return false;
    }

    public static function canEdit($record): bool
    {
        return false;
    }

    public static function canDelete($record): bool
    {
        return false;
    }

    public static function canDeleteAny(): bool
    {
        return false;
    }
}
