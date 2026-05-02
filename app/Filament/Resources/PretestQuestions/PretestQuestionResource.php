<?php

namespace App\Filament\Resources\PretestQuestions;

use App\Filament\Resources\PretestQuestions\Pages\ManagePretestQuestions;
use App\Models\PretestQuestion;
use BackedEnum;
use Filament\Actions\BulkActionGroup;
use Filament\Actions\DeleteAction;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\EditAction;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Textarea;
use Filament\Resources\Resource;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Table;

class PretestQuestionResource extends Resource
{
    protected static ?string $model = PretestQuestion::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedDocumentCheck;
    protected static string|\UnitEnum|null $navigationGroup = 'Evaluasi';
    protected static ?string $modelLabel = 'Soal Pretest';
    protected static ?string $pluralModelLabel = 'Soal Pretest';

    protected static ?string $recordTitleAttribute = 'question';

    public static function form(Schema $schema): Schema
    {
        return $schema
            ->components([
                Textarea::make('question')
                    ->label('Pertanyaan')
                    ->required()
                    ->columnSpanFull(),
                TextInput::make('option_a')
                    ->label('Pilihan A')
                    ->required(),
                TextInput::make('option_b')
                    ->label('Pilihan B')
                    ->required(),
                TextInput::make('option_c')
                    ->label('Pilihan C')
                    ->required(),
                TextInput::make('option_d')
                    ->label('Pilihan D')
                    ->required(),
                \Filament\Forms\Components\Select::make('correct_answer')
                    ->label('Kunci Jawaban')
                    ->options([
                        'A' => 'Pilihan A',
                        'B' => 'Pilihan B',
                        'C' => 'Pilihan C',
                        'D' => 'Pilihan D',
                    ])
                    ->required(),
                TextInput::make('order')
                    ->label('Urutan')
                    ->required()
                    ->numeric()
                    ->default(0),
            ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->recordTitleAttribute('question')
            ->columns([
                TextColumn::make('order')
                    ->label('No')
                    ->numeric()
                    ->sortable(),
                TextColumn::make('question')
                    ->label('Pertanyaan')
                    ->searchable()
                    ->limit(50),
                TextColumn::make('correct_answer')
                    ->label('Kunci')
                    ->searchable(),
                TextColumn::make('created_at')
                    ->dateTime()
                    ->sortable()
                    ->toggleable(isToggledHiddenByDefault: true),
                TextColumn::make('updated_at')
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
            ])
            ->toolbarActions([
                BulkActionGroup::make([
                    DeleteBulkAction::make(),
                ]),
            ]);
    }

    public static function getPages(): array
    {
        return [
            'index' => ManagePretestQuestions::route('/'),
        ];
    }
}
