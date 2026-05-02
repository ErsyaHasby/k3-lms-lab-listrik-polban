<?php

namespace App\Filament\Resources\Practicums;

use App\Filament\Resources\Practicums\Pages\CreatePracticum;
use App\Filament\Resources\Practicums\Pages\EditPracticum;
use App\Filament\Resources\Practicums\Pages\ListPracticums;
use App\Filament\Resources\Practicums\Pages\ViewPracticum;
use App\Filament\Resources\Practicums\Schemas\PracticumForm;
use App\Filament\Resources\Practicums\Schemas\PracticumInfolist;
use App\Filament\Resources\Practicums\Tables\PracticumsTable;
use App\Models\Practicum;
use BackedEnum;
use Filament\Resources\Resource;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Table;

class PracticumResource extends Resource
{
    protected static ?string $model = Practicum::class;

    public static function getEloquentQuery(): \Illuminate\Database\Eloquent\Builder
    {
        return parent::getEloquentQuery()
            ->withCount(['masterHazards', 'masterHazardAnalyses', 'masterItems']);
    }

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedFunnel;

    protected static string|\UnitEnum|null $navigationGroup = 'Laboratorium';

    protected static ?string $recordTitleAttribute = 'title';

    public static function form(Schema $schema): Schema
    {
        return PracticumForm::configure($schema);
    }

    protected function mutateFormDataBeforeFill(array $data): array
    {
        $record = $this->getRecord();

        // Load existing masterItems data for edit
        if ($record && $record->exists) {
            $data['masterItems'] = $record->masterItems->map(function ($item) {
                return [
                    'master_item_id' => $item->id,
                    'quantity' => $item->pivot->quantity,
                    'specifications' => $item->pivot->specifications,
                    'required' => $item->pivot->required ?? false,
                ];
            })->toArray();

            // Load existing masterInstructions data for edit
            $data['masterInstructions'] = $record->masterInstructions->map(function ($instruction) {
                return [
                    'master_instruction_id' => $instruction->id,
                ];
            })->toArray();
        }

        return $data;
    }



    public static function infolist(Schema $schema): Schema
    {
        return PracticumInfolist::configure($schema);
    }

    public static function table(Table $table): Table
    {
        return PracticumsTable::configure($table);
    }

    public static function getRelations(): array
    {
        return [
            \App\Filament\Resources\Practicums\RelationManagers\MasterInstructionsRelationManager::class,
            \App\Filament\Resources\Practicums\RelationManagers\MasterItemsRelationManager::class,
        ];
    }

    public static function getPages(): array
    {
        return [
            'index' => ListPracticums::route('/'),
            'create' => CreatePracticum::route('/create'),
            'view' => ViewPracticum::route('/{record}'),
            'edit' => EditPracticum::route('/{record}/edit'),
        ];
    }
}
