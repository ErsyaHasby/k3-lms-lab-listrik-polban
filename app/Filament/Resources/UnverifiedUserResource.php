<?php

namespace App\Filament\Resources;

use App\Models\User;
use Filament\Resources\Resource;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use Filament\Actions\ViewAction;

class UnverifiedUserResource extends Resource
{
    protected static ?string $model = User::class;

    protected static string|\BackedEnum|null $navigationIcon = 'heroicon-o-user-minus';

    protected static string|\UnitEnum|null $navigationGroup = 'Sistem';

    protected static ?string $modelLabel = 'User Belum Verifikasi';
    
    protected static ?string $pluralModelLabel = 'User Belum Verifikasi';

    protected static ?string $slug = 'unverified-users';

    public static function getEloquentQuery(): Builder
    {
        return parent::getEloquentQuery()->whereNull('email_verified_at');
    }

    public static function canCreate(): bool
    {
        return false;
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                TextColumn::make('name')
                    ->searchable()
                    ->sortable(),
                TextColumn::make('email')
                    ->searchable()
                    ->sortable(),
                TextColumn::make('role')
                    ->badge()
                    ->color(fn (string $state): string => match ($state) {
                        'admin' => 'danger',
                        'lecturer' => 'warning',
                        'student' => 'success',
                        default => 'gray',
                    }),
                TextColumn::make('nim_nip')
                    ->label('NIM/NIP')
                    ->searchable(),
                TextColumn::make('created_at')
                    ->label('Tanggal Registrasi')
                    ->dateTime()
                    ->sortable(),
            ])
            ->filters([
                \Filament\Tables\Filters\SelectFilter::make('role')
                    ->options([
                        'student' => 'Mahasiswa',
                        'lecturer' => 'Dosen',
                        'admin' => 'Admin',
                    ]),
            ])
            ->actions([
                ViewAction::make(),
            ])
            ->bulkActions([]);
    }

    public static function getPages(): array
    {
        return [
            'index' => \App\Filament\Resources\UnverifiedUserResource\Pages\ListUnverifiedUsers::route('/'),
        ];
    }
}
