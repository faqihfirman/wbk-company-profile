<?php

namespace App\Filament\Resources\Projects\Schemas;

use App\Enums\BuildingType;
use App\Enums\PublishStatus;
use App\Models\Project;
use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\Repeater;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Components\Utilities\Set;
use Filament\Schemas\Schema;
use Illuminate\Support\Str;

class ProjectForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->columns(3)
            ->components([
                Section::make('Informasi proyek')
                    ->columnSpan(2)
                    ->schema([
                        TextInput::make('name')
                            ->label('Nama proyek')
                            ->required()
                            ->maxLength(255)
                            ->live(onBlur: true)
                            ->afterStateUpdated(function (Set $set, ?string $state, ?Project $record) {
                                if (! $record?->exists || $record->status !== PublishStatus::Published) {
                                    $set('slug', Str::slug($state ?? ''));
                                }
                            }),
                        TextInput::make('slug')
                            ->required()
                            ->maxLength(255)
                            ->unique(ignoreRecord: true)
                            ->disabled(fn (?Project $record) => $record?->status === PublishStatus::Published)
                            ->helperText('Tidak bisa diubah setelah proyek terbit.'),
                        Select::make('building_type')
                            ->label('Jenis bangunan')
                            ->options(BuildingType::class)
                            ->required(),
                        TextInput::make('location')->label('Lokasi')->required()->maxLength(255),
                        TextInput::make('year')
                            ->label('Tahun selesai')
                            ->numeric()
                            ->required()
                            ->minValue(2000)
                            ->maxValue((int) date('Y') + 1),
                        TextInput::make('area_sqm')->label('Luas (m²)')->numeric()->minValue(0),
                        Textarea::make('description')->label('Deskripsi')->required()->rows(6)->columnSpanFull(),
                    ])->columns(2),
                Section::make('Pengaturan')
                    ->columnSpan(1)
                    ->schema([
                        Select::make('status')
                            ->options(PublishStatus::class)
                            ->default(PublishStatus::Draft)
                            ->required(),
                        Select::make('client_id')
                            ->label('Klien')
                            ->relationship('client', 'name')
                            ->searchable()
                            ->preload(),
                        Toggle::make('is_featured')->label('Proyek unggulan (tampil di beranda)'),
                        TextInput::make('sort_order')->label('Urutan')->numeric()->default(0),
                    ]),
                Section::make('Galeri foto')
                    ->description('Foto urutan pertama menjadi sampul proyek.')
                    ->columnSpanFull()
                    ->schema([
                        Repeater::make('images')
                            ->relationship()
                            ->orderColumn('sort_order')
                            ->hiddenLabel()
                            ->addActionLabel('Tambah foto')
                            ->collapsible()
                            ->schema([
                                FileUpload::make('path')
                                    ->label('Foto')
                                    ->image()
                                    ->imageEditor()
                                    ->disk(config('filesystems.media_disk'))
                                    ->directory('projects')
                                    ->maxSize(5120)
                                    ->required(),
                                TextInput::make('caption')
                                    ->label('Keterangan (juga teks alternatif)')
                                    ->maxLength(255),
                            ]),
                    ]),
            ]);
    }
}
