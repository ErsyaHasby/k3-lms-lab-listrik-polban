<?php

namespace App\Filament\Resources\MasterHazardAnalyses;

use App\Filament\Resources\MasterHazardAnalyses\Pages\CreateMasterHazardAnalysis;
use App\Filament\Resources\MasterHazardAnalyses\Pages\EditMasterHazardAnalysis;
use App\Filament\Resources\MasterHazardAnalyses\Pages\ListMasterHazardAnalyses;
use App\Filament\Resources\MasterHazardAnalyses\Pages\ViewMasterHazardAnalysis;
use App\Filament\Resources\MasterHazardAnalyses\Schemas\MasterHazardAnalysisForm;
use App\Filament\Resources\MasterHazardAnalyses\Schemas\MasterHazardAnalysisInfolist;
use App\Filament\Resources\MasterHazardAnalyses\Tables\MasterHazardAnalysesTable;
use App\Models\MasterHazardAnalysis;
use BackedEnum;
use Filament\Resources\Resource;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Table;

class MasterHazardAnalysisResource extends Resource
{
    protected static ?string $model = MasterHazardAnalysis::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedRectangleStack;

    protected static string|\UnitEnum|null $navigationGroup = 'Master K3';

    protected static ?string $recordTitleAttribute = 'potensi_bahaya';

    public static function form(Schema $schema): Schema
    {
        return MasterHazardAnalysisForm::configure($schema);
    }

    public static function infolist(Schema $schema): Schema
    {
        return MasterHazardAnalysisInfolist::configure($schema);
    }

    public static function table(Table $table): Table
    {
        return MasterHazardAnalysesTable::configure($table);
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
            'index' => ListMasterHazardAnalyses::route('/'),
            'create' => CreateMasterHazardAnalysis::route('/create'),
            'view' => ViewMasterHazardAnalysis::route('/{record}'),
            'edit' => EditMasterHazardAnalysis::route('/{record}/edit'),
        ];
    }
}
