<?php

namespace App\Filament\Resources\AdminDocumentations;

use App\Filament\Resources\AdminDocumentations\Pages\CreateAdminDocumentation;
use App\Filament\Resources\AdminDocumentations\Pages\EditAdminDocumentation;
use App\Filament\Resources\AdminDocumentations\Pages\ListAdminDocumentations;
use App\Models\AdminDocumentation;
use BackedEnum;
use UnitEnum;
use Filament\Forms\Components\RichEditor;
use Filament\Schemas\Components\Section;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Actions\DeleteAction;
use Filament\Actions\EditAction;
use Filament\Resources\Resource;
use Filament\Schemas\Schema;
use Filament\Tables\Columns\IconColumn;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Table;

class AdminDocumentationResource extends Resource
{
    protected static ?string $model = AdminDocumentation::class;

    protected static BackedEnum|string|null $navigationIcon = 'heroicon-o-book-open';

    protected static string|\UnitEnum|null $navigationGroup = 'Sistem';

    protected static ?string $modelLabel = 'Dokumentasi Admin';

    protected static ?string $pluralModelLabel = 'Dokumentasi Admin';

    public static function form(Schema $schema): Schema
    {
        return $schema
            ->components([
                Section::make('Konten Dokumentasi')
                    ->schema([
                        TextInput::make('title')
                            ->required()
                            ->maxLength(255),
                        Select::make('category')
                            ->options(fn () => AdminDocumentation::distinct()->pluck('category', 'category')->toArray())
                            ->required()
                            ->searchable()
                            ->createOptionAction(function ($action) {
                                return $action->form([
                                    TextInput::make('category')
                                        ->label('Kategori Baru')
                                        ->required(),
                                ]);
                            }),
                        RichEditor::make('content')
                            ->required()
                            ->columnSpanFull(),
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
                TextColumn::make('category')
                    ->badge(),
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
            'index' => ListAdminDocumentations::route('/'),
            'create' => CreateAdminDocumentation::route('/create'),
            'edit' => EditAdminDocumentation::route('/{record}/edit'),
        ];
    }
}
