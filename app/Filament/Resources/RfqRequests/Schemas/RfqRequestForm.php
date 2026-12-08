<?php

namespace App\Filament\Resources\RfqRequests\Schemas;

use App\Enums\RfqBuildingType;
use App\Enums\RfqStatus;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Schemas\Schema;

class RfqRequestForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                Select::make('status')->options(RfqStatus::class)->required(),
                TextInput::make('name')->label('Nama')->required()->maxLength(255),
                TextInput::make('company')->label('Perusahaan')->maxLength(255),
                TextInput::make('email')->email()->required()->maxLength(255),
                TextInput::make('phone')->label('Telepon')->tel()->required()->maxLength(255),
                Select::make('building_type')->label('Jenis bangunan')->options(RfqBuildingType::class)->required(),
                TextInput::make('location')->label('Lokasi proyek')->maxLength(255),
                Textarea::make('message')->label('Deskripsi')->required()->rows(6)->columnSpanFull(),
            ]);
    }
}
