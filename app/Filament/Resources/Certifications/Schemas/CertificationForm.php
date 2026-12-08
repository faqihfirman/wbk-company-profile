<?php

namespace App\Filament\Resources\Certifications\Schemas;

use Filament\Forms\Components\DatePicker;
use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\KeyValue;
use Filament\Forms\Components\TextInput;
use Filament\Schemas\Schema;

class CertificationForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                TextInput::make('name')->label('Nama dokumen')->required()->maxLength(255)
                    ->placeholder('NIB / SBU Konstruksi'),
                TextInput::make('number')->label('Nomor')->required()->maxLength(255),
                TextInput::make('issuer')->label('Penerbit / pelaksana sertifikasi')->maxLength(255),
                TextInput::make('qualification')->label('Kualifikasi')->maxLength(255),
                DatePicker::make('issued_at')->label('Tanggal terbit')->required(),
                DatePicker::make('valid_until')->label('Berlaku sampai')
                    ->afterOrEqual('issued_at')
                    ->helperText('Kosongkan bila tidak memiliki masa berlaku (mis. NIB).'),
                KeyValue::make('details')
                    ->label('Data tambahan')
                    ->keyLabel('Nama data')
                    ->valueLabel('Isi')
                    ->addActionLabel('Tambah data')
                    ->columnSpanFull(),
                FileUpload::make('pages')
                    ->label('Halaman dokumen (gambar)')
                    ->helperText('Unggah tiap halaman sebagai gambar, urut dari halaman 1. Dokumen hanya ditampilkan untuk dilihat di situs dan tidak bisa diunduh. Sebaiknya beri watermark dan jangan sertakan halaman berisi data pribadi.')
                    ->disk(config('filesystems.media_disk'))
                    ->directory('certifications/pages')
                    ->image()
                    ->multiple()
                    ->reorderable()
                    ->maxFiles(10)
                    ->maxSize(5120)
                    ->columnSpanFull(),
                TextInput::make('verification_url')->label('Tautan verifikasi (LPJK)')->url()->maxLength(255),
                TextInput::make('sort_order')->label('Urutan')->numeric()->default(0),
            ]);
    }
}
