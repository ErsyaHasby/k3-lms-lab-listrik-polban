<?php

namespace App\Filament\Resources\Practicums\Schemas;

use Filament\Forms\Components\Select;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Schemas\Schema;
use Filament\Forms\Components\CheckboxList;
use Filament\Forms\Components\Repeater;
use Filament\Forms\Components\TextInput as FormsTextInput;
use Filament\Forms\Components\Textarea as FormsTextarea;
use Filament\Schemas\Components\Section;
// Removed Actions as it's not available in current Filament Forms version
use App\Models\MasterInstruction;
use App\Models\MasterItem;
use App\Models\MasterHazardAnalysis;

class PracticumForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema->components([
            TextInput::make('title')->required()->columnSpanFull(),

            Select::make('course_id')->relationship('course', 'name')->required()->columnSpanFull(),

            // Removed legacy K3 analysis field in favor of hazard analyses selection

            Section::make('Potensi Bahaya')
                ->schema([
                    CheckboxList::make('masterHazards')
                        ->relationship('masterHazards', 'title')
                        ->label('Potensi Bahaya'),
                ])->columnSpanFull(),

            Section::make('Instruksi Praktikum')
                ->schema([
                    Repeater::make('masterInstructions')
                        ->label('Urutan Instruksi')
                        ->reorderable()
                        ->minItems(0)
                        ->schema([
                            Select::make('master_instruction_id')
                                ->label('Instruksi')
                                ->options(fn() => MasterInstruction::query()->pluck('title', 'id'))
                                ->searchable()
                                ->preload()
                                ->required(),
                        ])
                        ->columns(1),
                ]),

            Section::make('Analisis Bahaya')
                ->description('Pilih analisis bahaya yang relevan dengan praktikum ini')
                ->schema([
                    CheckboxList::make('masterHazardAnalyses')
                        ->label('Daftar Analisis Bahaya')
                        ->relationship('masterHazardAnalyses', 'potensi_bahaya')
                        ->searchable()
                        ->bulkToggleable()
                        ->columns(2)
                        ->gridDirection('row')
                        ->descriptions(fn() => MasterHazardAnalysis::all()->pluck('mitigasi', 'id')->toArray())
                        ->columnSpanFull(),
                ])
                ->collapsible()
                ->columnSpanFull(),

            Section::make('Alat & Bahan')
                ->schema([
                    Repeater::make('masterItems')
                        ->label('Daftar Alat/Bahan')
                        ->minItems(0)
                        ->schema([
                            Select::make('master_item_id')
                                ->label('Item')
                                ->options(fn() => MasterItem::query()->pluck('name', 'id'))
                                ->searchable()
                                ->preload()
                                ->required(),
                            FormsTextInput::make('quantity')
                                ->label('Jumlah')
                                ->numeric()
                                ->default(1)
                                ->minValue(1)
                                ->required(),
                            FormsTextarea::make('specifications')
                                ->label('Spesifikasi')
                                ->rows(2),
                            Toggle::make('required')
                                ->label('Wajib')
                                ->default(false)
                                ->inline(false),
                        ])
                        ->columns(3),
                ]),

            Section::make('QR Code')
                ->schema([
                    TextInput::make('qr_url')
                        ->label('QR URL')
                        ->disabled()
                        ->dehydrated(),
                ])
                ->hiddenOn('create')
                ->columnSpanFull(),
        ]);
    }
}
