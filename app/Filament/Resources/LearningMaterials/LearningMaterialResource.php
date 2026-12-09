<?php

namespace App\Filament\Resources\LearningMaterials;

use App\Filament\Resources\LearningMaterials\Pages\CreateLearningMaterial;
use App\Filament\Resources\LearningMaterials\Pages\EditLearningMaterial;
use App\Filament\Resources\LearningMaterials\Pages\ListLearningMaterials;
use App\Models\LearningMaterial;
use BackedEnum;
use Filament\Actions\DeleteAction;
use Filament\Actions\EditAction;
use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Resources\Resource;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Schema;
use Filament\Tables\Columns\IconColumn;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Table;

class LearningMaterialResource extends Resource
{
    protected static ?string $model = LearningMaterial::class;

    protected static BackedEnum|string|null $navigationIcon = 'heroicon-o-book-open';

    protected static string|\UnitEnum|null $navigationGroup = 'Manajemen Konten';

    protected static ?string $modelLabel = 'Materi Pembelajaran';

    protected static ?string $pluralModelLabel = 'Materi Pembelajaran';

    public static function form(Schema $schema): Schema
    {
        return $schema
            ->components([
                Section::make('Informasi Materi Pembelajaran')
                    ->schema([
                        TextInput::make('title')
                            ->label('Judul Materi')
                            ->required()
                            ->maxLength(255),
                        Select::make('course_id')
                            ->label('Mata Kuliah')
                            ->relationship('course', 'name')
                            ->searchable()
                            ->preload(),
                        Select::make('type')
                            ->label('Jenis Materi')
                            ->options([
                                'document' => 'Dokumen (PDF / PPT / DOC)',
                                'video' => 'Video Pembelajaran (URL)',
                                'link' => 'Tautan Eksternal',
                            ])
                            ->default('document')
                            ->required(),
                        Toggle::make('is_published')
                            ->label('Publikasikan')
                            ->default(true),
                        FileUpload::make('file_path')
                            ->label('Upload Berkas Materi')
                            ->directory('learning-materials')
                            ->disk('public')
                            ->acceptedFileTypes(['application/pdf', 'application/vnd.ms-powerpoint', 'application/vnd.openxmlformats-officedocument.presentationml.presentation']),
                        TextInput::make('video_url')
                            ->label('URL Video (YouTube)')
                            ->url()
                            ->maxLength(500),
                        TextInput::make('external_url')
                            ->label('URL Referensi Eksternal')
                            ->url()
                            ->maxLength(500),
                        Textarea::make('description')
                            ->label('Deskripsi Materi')
                            ->rows(3)
                            ->columnSpanFull(),
                    ])->columns(2),
            ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                TextColumn::make('title')
                    ->label('Judul Materi')
                    ->searchable(),
                TextColumn::make('course.name')
                    ->label('Mata Kuliah')
                    ->placeholder('Umum'),
                TextColumn::make('type')
                    ->label('Jenis')
                    ->badge(),
                IconColumn::make('is_published')
                    ->label('Dipublikasikan')
                    ->boolean(),
                TextColumn::make('created_at')
                    ->label('Dibuat')
                    ->date('d M Y')
                    ->sortable(),
            ])
            ->defaultSort('created_at', 'desc')
            ->recordActions([
                EditAction::make(),
                DeleteAction::make(),
            ]);
    }

    public static function getPages(): array
    {
        return [
            'index' => ListLearningMaterials::route('/'),
            'create' => CreateLearningMaterial::route('/create'),
            'edit' => EditLearningMaterial::route('/{record}/edit'),
        ];
    }
}
