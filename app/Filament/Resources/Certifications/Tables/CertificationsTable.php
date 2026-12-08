<?php

namespace App\Filament\Resources\Certifications\Tables;

use Filament\Actions\BulkActionGroup;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\EditAction;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Table;

class CertificationsTable
{
    public static function configure(Table $table): Table
    {
        return $table
            ->defaultSort('sort_order')
            ->reorderable('sort_order')
            ->columns([
                TextColumn::make('name')->label('Dokumen')->searchable(),
                TextColumn::make('number')->label('Nomor')->searchable(),
                TextColumn::make('qualification')->label('Kualifikasi'),
                TextColumn::make('issued_at')->label('Terbit')->date('d M Y'),
                TextColumn::make('valid_until')->label('Berlaku sampai')->date('d M Y')->placeholder('Tanpa masa berlaku'),
            ])
            ->recordActions([
                EditAction::make(),
            ])
            ->toolbarActions([
                BulkActionGroup::make([
                    DeleteBulkAction::make(),
                ]),
            ]);
    }
}
