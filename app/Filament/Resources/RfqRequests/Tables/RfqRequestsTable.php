<?php

namespace App\Filament\Resources\RfqRequests\Tables;

use App\Enums\RfqBuildingType;
use App\Enums\RfqStatus;
use App\Models\RfqRequest;
use Filament\Actions\Action;
use Filament\Actions\BulkAction;
use Filament\Actions\BulkActionGroup;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\EditAction;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Filters\SelectFilter;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Collection;
use Symfony\Component\HttpFoundation\StreamedResponse;

class RfqRequestsTable
{
    public static function configure(Table $table): Table
    {
        return $table
            ->defaultSort('created_at', 'desc')
            ->columns([
                TextColumn::make('created_at')->label('Masuk')->dateTime('d M Y H:i')->sortable(),
                TextColumn::make('name')->label('Nama')->searchable(),
                TextColumn::make('company')->label('Perusahaan')->searchable(),
                TextColumn::make('email')->searchable()->copyable(),
                TextColumn::make('phone')->label('Telepon')->copyable(),
                TextColumn::make('building_type')->label('Jenis')->badge(),
                TextColumn::make('status')->badge()->color(fn (RfqStatus $state) => match ($state) {
                    RfqStatus::Baru => 'danger',
                    RfqStatus::Dihubungi => 'warning',
                    RfqStatus::Selesai => 'success',
                }),
            ])
            ->filters([
                SelectFilter::make('status')->options(RfqStatus::class),
                SelectFilter::make('building_type')->label('Jenis')->options(RfqBuildingType::class),
            ])
            ->headerActions([
                Action::make('export')
                    ->label('Ekspor CSV')
                    ->icon('heroicon-o-arrow-down-tray')
                    ->action(fn () => static::csv(RfqRequest::query()->latest()->get())),
            ])
            ->recordActions([
                EditAction::make(),
            ])
            ->toolbarActions([
                BulkActionGroup::make([
                    BulkAction::make('export')
                        ->label('Ekspor CSV terpilih')
                        ->icon('heroicon-o-arrow-down-tray')
                        ->action(fn (Collection $records) => static::csv($records)),
                    DeleteBulkAction::make(),
                ]),
            ]);
    }

    protected static function csv(iterable $records): StreamedResponse
    {
        return response()->streamDownload(function () use ($records) {
            $out = fopen('php://output', 'w');
            fputcsv($out, ['Masuk', 'Nama', 'Perusahaan', 'Email', 'Telepon', 'Jenis bangunan', 'Lokasi', 'Pesan', 'Status']);

            foreach ($records as $r) {
                fputcsv($out, array_map(static::safeCell(...), [
                    $r->created_at?->format('Y-m-d H:i'),
                    $r->name,
                    $r->company,
                    $r->email,
                    $r->phone,
                    $r->building_type->getLabel(),
                    $r->location,
                    $r->message,
                    $r->status->getLabel(),
                ]));
            }

            fclose($out);
        }, 'rfq-'.now()->format('Ymd-His').'.csv', ['Content-Type' => 'text/csv']);
    }

    /** Neutralise spreadsheet formula injection from public form input. */
    protected static function safeCell(?string $value): ?string
    {
        return $value !== null && preg_match('/^[=+\-@\t\r]/', $value) ? "'".$value : $value;
    }
}
