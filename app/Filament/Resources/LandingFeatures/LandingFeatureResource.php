<?php

namespace App\Filament\Resources\LandingFeatures;

use App\Filament\Resources\LandingFeatures\Pages\CreateLandingFeature;
use App\Filament\Resources\LandingFeatures\Pages\EditLandingFeature;
use App\Filament\Resources\LandingFeatures\Pages\ListLandingFeatures;
use App\Models\LandingFeature;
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

class LandingFeatureResource extends Resource
{
    protected static ?string $model = LandingFeature::class;

    protected static BackedEnum|string|null $navigationIcon = 'heroicon-o-star';

    protected static string|\UnitEnum|null $navigationGroup = 'Manajemen Konten';

    protected static ?string $modelLabel = 'Fitur Landing';

    protected static ?string $pluralModelLabel = 'Fitur Landing';

    public static function form(Schema $schema): Schema
    {
        return $schema
            ->components([
                Section::make('Informasi Fitur')
                    ->schema([
                        TextInput::make('title')
                            ->required()
                            ->maxLength(255),
                        TextInput::make('description')
                            ->required()
                            ->maxLength(255),
                        TextInput::make('icon')
                            ->label('Icon Name (Lucide/Heroicons)')
                            ->helperText('Contoh: Shield, Zap, Lock, etc.')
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
                TextColumn::make('title')
                    ->searchable(),
                TextColumn::make('icon'),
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
            'index' => ListLandingFeatures::route('/'),
            'create' => CreateLandingFeature::route('/create'),
            'edit' => EditLandingFeature::route('/{record}/edit'),
        ];
    }
}
