<?php

namespace App\Filament\Resources\SafetyVideos;

use App\Filament\Resources\SafetyVideos\Pages\CreateSafetyVideo;
use App\Filament\Resources\SafetyVideos\Pages\EditSafetyVideo;
use App\Filament\Resources\SafetyVideos\Pages\ListSafetyVideos;
use App\Models\SafetyVideo;
use BackedEnum;
use Filament\Forms\Components\RichEditor;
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

class SafetyVideoResource extends Resource
{
    protected static ?string $model = SafetyVideo::class;

    protected static BackedEnum|string|null $navigationIcon = 'heroicon-o-video-camera';

    protected static string|\UnitEnum|null $navigationGroup = 'Manajemen Konten';

    protected static ?string $modelLabel = 'Video Safety';

    protected static ?string $pluralModelLabel = 'Video Safety';

    public static function form(Schema $schema): Schema
    {
        return $schema
            ->components([
                Section::make('Informasi Video')
                    ->schema([
                        TextInput::make('title')
                            ->required()
                            ->maxLength(255),
                        RichEditor::make('description')
                            ->maxLength(65535)
                            ->columnSpanFull(),
                        TextInput::make('url')
                            ->label('URL Video (YouTube/Link)')
                            ->required()
                            ->url()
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
                TextColumn::make('url')
                    ->copyable()
                    ->searchable(),
                TextColumn::make('order')
                    ->sortable(),
                IconColumn::make('is_active')
                    ->boolean(),
                TextColumn::make('created_at')
                    ->dateTime()
                    ->sortable()
                    ->toggleable(isToggledHiddenByDefault: true),
            ])
            ->filters([
                //
            ])
            ->recordActions([
                EditAction::make(),
                DeleteAction::make(),
            ]);
    }

    public static function getPages(): array
    {
        return [
            'index' => ListSafetyVideos::route('/'),
            'create' => CreateSafetyVideo::route('/create'),
            'edit' => EditSafetyVideo::route('/{record}/edit'),
        ];
    }
}
