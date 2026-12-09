<?php

namespace App\Filament\Resources\PracticumSchedules;

use App\Filament\Resources\PracticumSchedules\Pages\CreatePracticumSchedule;
use App\Filament\Resources\PracticumSchedules\Pages\EditPracticumSchedule;
use App\Filament\Resources\PracticumSchedules\Pages\ListPracticumSchedules;
use App\Models\PracticumSchedule;
use BackedEnum;
use Filament\Actions\DeleteAction;
use Filament\Actions\EditAction;
use Filament\Forms\Components\DatePicker;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\TimePicker;
use Filament\Forms\Components\Toggle;
use Filament\Resources\Resource;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Schema;
use Filament\Tables\Columns\IconColumn;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Table;

class PracticumScheduleResource extends Resource
{
    protected static ?string $model = PracticumSchedule::class;

    protected static BackedEnum|string|null $navigationIcon = 'heroicon-o-calendar-days';

    protected static string|\UnitEnum|null $navigationGroup = 'Manajemen Akademik';

    protected static ?string $modelLabel = 'Kalender & Jadwal Praktikum';

    protected static ?string $pluralModelLabel = 'Kalender & Jadwal Praktikum';

    public static function form(Schema $schema): Schema
    {
        return $schema
            ->components([
                Section::make('Detail Jadwal Praktikum')
                    ->schema([
                        TextInput::make('title')
                            ->label('Judul Jadwal / Kegiatan')
                            ->required()
                            ->maxLength(255),
                        Select::make('practicum_id')
                            ->label('Praktikum Terkait')
                            ->relationship('practicum', 'title')
                            ->searchable()
                            ->preload(),
                        Select::make('lab_id')
                            ->label('Laboratorium')
                            ->relationship('lab', 'name')
                            ->searchable()
                            ->preload(),
                        TextInput::make('kelas')
                            ->label('Kelas (Opsional)')
                            ->placeholder('Contoh: 2A-TLI')
                            ->maxLength(50),
                        DatePicker::make('schedule_date')
                            ->label('Tanggal Praktikum')
                            ->required(),
                        TimePicker::make('start_time')
                            ->label('Jam Mulai'),
                        TimePicker::make('end_time')
                            ->label('Jam Selesai'),
                        Toggle::make('is_active')
                            ->label('Aktif')
                            ->default(true),
                        Textarea::make('description')
                            ->label('Keterangan')
                            ->rows(3)
                            ->columnSpanFull(),
                    ])->columns(2),
            ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                TextColumn::make('schedule_date')
                    ->label('Tanggal')
                    ->date('d M Y')
                    ->sortable(),
                TextColumn::make('title')
                    ->label('Judul')
                    ->searchable(),
                TextColumn::make('practicum.title')
                    ->label('Praktikum')
                    ->placeholder('-'),
                TextColumn::make('lab.name')
                    ->label('Lab')
                    ->placeholder('-'),
                TextColumn::make('kelas')
                    ->label('Kelas')
                    ->placeholder('Semua'),
                IconColumn::make('is_active')
                    ->label('Aktif')
                    ->boolean(),
            ])
            ->defaultSort('schedule_date', 'desc')
            ->recordActions([
                EditAction::make(),
                DeleteAction::make(),
            ]);
    }

    public static function getPages(): array
    {
        return [
            'index' => ListPracticumSchedules::route('/'),
            'create' => CreatePracticumSchedule::route('/create'),
            'edit' => EditPracticumSchedule::route('/{record}/edit'),
        ];
    }
}
