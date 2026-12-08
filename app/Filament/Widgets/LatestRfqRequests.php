<?php

namespace App\Filament\Widgets;

use App\Enums\RfqStatus;
use App\Filament\Resources\RfqRequests\RfqRequestResource;
use App\Models\RfqRequest;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Table;
use Filament\Widgets\TableWidget;

class LatestRfqRequests extends TableWidget
{
    protected static ?int $sort = 4;

    protected int|string|array $columnSpan = 'full';

    protected static ?string $heading = 'Permintaan Penawaran Terbaru';

    public function table(Table $table): Table
    {
        return $table
            ->query(RfqRequest::query()->latest())
            ->paginated(false)
            ->defaultPaginationPageOption(5)
            ->recordUrl(fn (RfqRequest $record): string => RfqRequestResource::getUrl('edit', ['record' => $record]))
            ->emptyStateHeading('Belum ada permintaan')
            ->columns([
                TextColumn::make('created_at')->label('Masuk')->since(),
                TextColumn::make('name')->label('Nama'),
                TextColumn::make('company')->label('Perusahaan'),
                TextColumn::make('building_type')->label('Jenis')->badge(),
                TextColumn::make('status')->badge()->color(fn (RfqStatus $state): string => match ($state) {
                    RfqStatus::Baru => 'danger',
                    RfqStatus::Dihubungi => 'warning',
                    RfqStatus::Selesai => 'success',
                }),
            ]);
    }
}
