<?php

namespace App\Filament\Resources\Projects\Tables;

use App\Enums\BuildingType;
use App\Enums\PublishStatus;
use Filament\Actions\BulkActionGroup;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\EditAction;
use Filament\Actions\ForceDeleteBulkAction;
use Filament\Actions\RestoreBulkAction;
use Filament\Tables\Columns\IconColumn;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Filters\SelectFilter;
use Filament\Tables\Filters\TrashedFilter;
use Filament\Tables\Table;

class ProjectsTable
{
    public static function configure(Table $table): Table
    {
        return $table
            ->defaultSort('sort_order')
            ->reorderable('sort_order')
            ->columns([
                TextColumn::make('name')->label('Nama')->searchable(),
                TextColumn::make('building_type')->label('Jenis')->badge(),
                TextColumn::make('location')->label('Lokasi')->searchable(),
                TextColumn::make('year')->label('Tahun')->sortable(),
                IconColumn::make('is_featured')->label('Unggulan')->boolean(),
                TextColumn::make('status')->badge()
                    ->color(fn (PublishStatus $state) => $state === PublishStatus::Published ? 'success' : 'gray'),
            ])
            ->filters([
                SelectFilter::make('building_type')->label('Jenis')->options(BuildingType::class),
                SelectFilter::make('status')->options(PublishStatus::class),
                TrashedFilter::make(),
            ])
            ->recordActions([
                EditAction::make(),
            ])
            ->toolbarActions([
                BulkActionGroup::make([
                    DeleteBulkAction::make(),
                    ForceDeleteBulkAction::make(),
                    RestoreBulkAction::make(),
                ]),
            ]);
    }
}
