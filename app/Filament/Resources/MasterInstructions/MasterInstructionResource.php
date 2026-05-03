<?php

namespace App\Filament\Resources\MasterInstructions;

use App\Filament\Resources\MasterInstructions\Pages\CreateMasterInstruction;
use App\Filament\Resources\MasterInstructions\Pages\EditMasterInstruction;
use App\Filament\Resources\MasterInstructions\Pages\ListMasterInstructions;
use App\Filament\Resources\MasterInstructions\Pages\ViewMasterInstruction;
use App\Filament\Resources\MasterInstructions\Schemas\MasterInstructionForm;
use App\Filament\Resources\MasterInstructions\Schemas\MasterInstructionInfolist;
use App\Filament\Resources\MasterInstructions\Tables\MasterInstructionsTable;
use App\Models\MasterInstruction;
use BackedEnum;
use Filament\Resources\Resource;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Table;

class MasterInstructionResource extends Resource
{
    protected static ?string $model = MasterInstruction::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedQueueList;

    protected static string|\UnitEnum|null $navigationGroup = 'Master K3';

    protected static ?string $recordTitleAttribute = 'text';

    public static function form(Schema $schema): Schema
    {
        return MasterInstructionForm::configure($schema);
    }

    public static function infolist(Schema $schema): Schema
    {
        return MasterInstructionInfolist::configure($schema);
    }

    public static function table(Table $table): Table
    {
        return MasterInstructionsTable::configure($table);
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
            'index' => ListMasterInstructions::route('/'),
            'create' => CreateMasterInstruction::route('/create'),
            'view' => ViewMasterInstruction::route('/{record}'),
            'edit' => EditMasterInstruction::route('/{record}/edit'),
        ];
    }
}
