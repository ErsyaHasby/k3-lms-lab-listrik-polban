<?php

namespace App\Filament\Resources\DownloadableFiles;

use App\Filament\Resources\DownloadableFiles\Pages\CreateDownloadableFile;
use App\Filament\Resources\DownloadableFiles\Pages\EditDownloadableFile;
use App\Filament\Resources\DownloadableFiles\Pages\ListDownloadableFiles;
use App\Models\DownloadableFile;
use BackedEnum;
use Filament\Forms\Components\FileUpload;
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

class DownloadableFileResource extends Resource
{
    protected static ?string $model = DownloadableFile::class;

    protected static BackedEnum|string|null $navigationIcon = 'heroicon-o-document-arrow-down';

    protected static string|\UnitEnum|null $navigationGroup = 'Manajemen Konten';

    protected static ?string $modelLabel = 'File Unduhan';

    protected static ?string $pluralModelLabel = 'File Unduhan';

    public static function form(Schema $schema): Schema
    {
        return $schema
            ->components([
                Section::make('Informasi File')
                    ->schema([
                        TextInput::make('title')
                            ->required()
                            ->maxLength(255),
                        Select::make('category')
                            ->options([
                                'SOP' => 'SOP',
                                'Work Permit' => 'Work Permit',
                                'Modul' => 'Modul Praktikum',
                                'Lainnya' => 'Lainnya',
                            ])
                            ->required(),
                        FileUpload::make('path')
                            ->label('File')
                            ->required()
                            ->disk('public')
                            ->directory('downloads')
                            ->preserveFilenames()
                            ->storeFileNamesIn('filename'),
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
                TextColumn::make('filename'),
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
            'index' => ListDownloadableFiles::route('/'),
            'create' => CreateDownloadableFile::route('/create'),
            'edit' => EditDownloadableFile::route('/{record}/edit'),
        ];
    }
}
