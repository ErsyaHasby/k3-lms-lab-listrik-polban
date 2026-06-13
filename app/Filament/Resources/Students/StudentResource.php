<?php

namespace App\Filament\Resources\Students;

use App\Filament\Resources\Students\Pages\CreateStudent;
use App\Filament\Resources\Students\Pages\EditStudent;
use App\Filament\Resources\Students\Pages\ListStudents;
use App\Models\User;
use BackedEnum;
use Filament\Actions\BulkActionGroup;
use Filament\Actions\DeleteAction;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\EditAction;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Select;
use Filament\Resources\Resource;
use Filament\Schemas\Schema;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Facades\Hash;
use UnitEnum;

class StudentResource extends Resource
{
    protected static ?string $model = User::class;

    protected static string|\BackedEnum|null $navigationIcon = 'heroicon-o-academic-cap';

    protected static string|\UnitEnum|null $navigationGroup = 'Akademik';

    protected static ?string $modelLabel = 'Mahasiswa';
    
    protected static ?string $pluralModelLabel = 'Mahasiswa';

    protected static ?string $slug = 'students';

    public static function getEloquentQuery(): Builder
    {
        return parent::getEloquentQuery()->where('role', 'student');
    }

    public static function form(Schema $schema): Schema
    {
        return $schema
            ->components([
                TextInput::make('name')
                    ->required()
                    ->maxLength(255),
                TextInput::make('email')
                    ->email()
                    ->required()
                    ->unique(ignoreRecord: true)
                    ->maxLength(255),
                TextInput::make('nim_nip')
                    ->label('NIM')
                    ->required()
                    ->unique(ignoreRecord: true)
                    ->maxLength(255),
                TextInput::make('angkatan')
                    ->numeric()
                    ->maxLength(4),
                Select::make('jurusan_id')
                    ->label('Jurusan')
                    ->relationship('jurusan', 'name')
                    ->searchable()
                    ->preload(),
                Select::make('program_studi_id')
                    ->label('Program Studi')
                    ->relationship('programStudi', 'name')
                    ->searchable()
                    ->preload(),
                Select::make('kelas')
                    ->label('Kelas (Abjad)')
                    ->options([
                        'A' => 'Kelas A',
                        'B' => 'Kelas B',
                        'C' => 'Kelas C',
                        'D' => 'Kelas D',
                        'E' => 'Kelas E',
                    ]),
                TextInput::make('password')
                    ->password()
                    ->dehydrateStateUsing(fn ($state) => Hash::make($state))
                    ->dehydrated(fn ($state) => filled($state))
                    ->required(fn (string $context): bool => $context === 'create')
                    ->maxLength(255),
            ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                TextColumn::make('name')
                    ->searchable(),
                TextColumn::make('email')
                    ->searchable(),
                TextColumn::make('nim_nip')
                    ->label('NIM')
                    ->searchable(),
                TextColumn::make('full_kelas')
                    ->label('Kelas')
                    ->sortable(),
                TextColumn::make('jurusan.name')
                    ->label('Jurusan')
                    ->toggleable(),
                TextColumn::make('programStudi.name')
                    ->label('Program Studi')
                    ->searchable(),
                TextColumn::make('created_at')
                    ->dateTime()
                    ->sortable()
                    ->toggleable(isToggledHiddenByDefault: true),
            ])
            ->filters([
                \Filament\Tables\Filters\SelectFilter::make('jurusan_id')
                    ->label('Jurusan')
                    ->relationship('jurusan', 'name'),
                \Filament\Tables\Filters\SelectFilter::make('program_studi_id')
                    ->label('Program Studi')
                    ->relationship('programStudi', 'name'),
                \Filament\Tables\Filters\SelectFilter::make('angkatan')
                    ->options(fn() => User::where('role', 'student')->whereNotNull('angkatan')->distinct()->pluck('angkatan', 'angkatan')->toArray()),
            ])
            ->actions([
                EditAction::make(),
                DeleteAction::make(),
            ])
            ->bulkActions([
                BulkActionGroup::make([
                    DeleteBulkAction::make(),
                ]),
            ]);
    }

    public static function getPages(): array
    {
        return [
            'index' => ListStudents::route('/'),
            'create' => CreateStudent::route('/create'),
            'edit' => EditStudent::route('/{record}/edit'),
        ];
    }
}
