<?php

namespace App\Filament\Resources\MasterHazards;

use App\Filament\Resources\MasterHazards\Pages\CreateMasterHazard;
use App\Filament\Resources\MasterHazards\Pages\EditMasterHazard;
use App\Filament\Resources\MasterHazards\Pages\ListMasterHazards;
use App\Filament\Resources\MasterHazards\Pages\ViewMasterHazard;
use App\Filament\Resources\MasterHazards\Schemas\MasterHazardForm;
use App\Filament\Resources\MasterHazards\Schemas\MasterHazardInfolist;
use App\Filament\Resources\MasterHazards\Tables\MasterHazardsTable;
use App\Models\MasterHazard;
use BackedEnum;
use Filament\Resources\Resource;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Table;

class MasterHazardResource extends Resource
{
    protected static ?string $model = MasterHazard::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedExclamationTriangle;

    protected static string|\UnitEnum|null $navigationGroup = 'Master K3';

    protected static ?string $recordTitleAttribute = 'title';

    public static function form(Schema $schema): Schema
    {
        return MasterHazardForm::configure($schema);
    }

    public static function infolist(Schema $schema): Schema
    {
        return MasterHazardInfolist::configure($schema);
    }

    public static function table(Table $table): Table
    {
        return MasterHazardsTable::configure($table);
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
            'index' => ListMasterHazards::route('/'),
            'create' => CreateMasterHazard::route('/create'),
            'view' => ViewMasterHazard::route('/{record}'),
            'edit' => EditMasterHazard::route('/{record}/edit'),
        ];
    }
}
