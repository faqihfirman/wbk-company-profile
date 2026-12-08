<?php

namespace App\Filament\Resources\Clients\Schemas;

use App\Enums\ClientType;
use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\TextInput;
use Filament\Schemas\Schema;

class ClientForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                TextInput::make('name')->label('Nama')->required()->maxLength(255),
                Select::make('type')->label('Tipe')->options(ClientType::class)->default(ClientType::Klien)->required(),
                FileUpload::make('logo_path')
                    ->label('Logo')
                    ->image()
                    ->imageEditor()
                    ->disk(config('filesystems.media_disk'))
                    ->directory('clients')
                    ->maxSize(2048),
                TextInput::make('sort_order')->label('Urutan tampil')->numeric()->default(0),
            ]);
    }
}
