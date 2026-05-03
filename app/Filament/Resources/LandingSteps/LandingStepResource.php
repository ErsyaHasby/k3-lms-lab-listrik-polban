<?php

namespace App\Filament\Resources\LandingSteps;

use App\Filament\Resources\LandingSteps\Pages\CreateLandingStep;
use App\Filament\Resources\LandingSteps\Pages\EditLandingStep;
use App\Filament\Resources\LandingSteps\Pages\ListLandingSteps;
use App\Models\LandingStep;
use BackedEnum;
use Filament\Schemas\Components\Section;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Actions\DeleteAction;
use Filament\Actions\EditAction;
use Filament\Resources\Resource;
use Filament\Schemas\Schema;
use Filament\Tables\Columns\IconColumn;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Table;

class LandingStepResource extends Resource
{
    protected static ?string $model = LandingStep::class;

    protected static BackedEnum|string|null $navigationIcon = 'heroicon-o-list-bullet';

    protected static string|\UnitEnum|null $navigationGroup = 'Manajemen Konten';

    protected static ?string $modelLabel = 'Alur Kerja (Step)';

    protected static ?string $pluralModelLabel = 'Alur Kerja (Steps)';

    public static function form(Schema $schema): Schema
    {
        return $schema
            ->components([
                Section::make('Informasi Langkah')
                    ->schema([
                        TextInput::make('title')
                            ->required()
                            ->maxLength(255),
                        TextInput::make('description')
                            ->required()
                            ->maxLength(255),
                        TextInput::make('step_number')
                            ->label('Nomor Langkah (Contoh: 01)')
                            ->maxLength(255),
                        TextInput::make('order')
                            ->numeric()
                            ->default(0),
                        Toggle::make('is_active')
                            ->default(true),
                    ])->columns(2),
            ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                TextColumn::make('step_number')
                    ->sortable(),
                TextColumn::make('title')
                    ->searchable(),
                TextColumn::make('order')
                    ->sortable(),
                IconColumn::make('is_active')
                    ->boolean(),
            ])
            ->recordActions([
                EditAction::make(),
                DeleteAction::make(),
            ]);
    }

    public static function getPages(): array
    {
        return [
            'index' => ListLandingSteps::route('/'),
            'create' => CreateLandingStep::route('/create'),
            'edit' => EditLandingStep::route('/{record}/edit'),
        ];
    }
}
