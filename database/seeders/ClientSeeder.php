<?php

namespace Database\Seeders;

use App\Enums\ClientType;
use App\Models\Client;
use Illuminate\Database\Seeder;

class ClientSeeder extends Seeder
{
    public function run(): void
    {
        foreach ([
            ['[Contoh] PT Industri Nusantara', ClientType::Klien],
            ['[Contoh] PT Gudang Sentosa', ClientType::Klien],
            ['[Contoh] PT Pabrik Makmur', ClientType::Klien],
            ['[Contoh] PT Logistik Prima', ClientType::Klien],
            ['[Contoh] PT Kemasan Jaya', ClientType::Klien],
            ['[Contoh] PT Distribusi Utama', ClientType::Klien],
            ['[Contoh] PT Tekstil Mandiri', ClientType::Klien],
            ['[Contoh] PT Otomotif Sejahtera', ClientType::Klien],
            ['[Contoh] CV Pemasok Baja', ClientType::Mitra],
            ['[Contoh] PT Beton Perkasa', ClientType::Mitra],
        ] as $i => [$name, $type]) {
            Client::firstOrCreate(['name' => $name], ['type' => $type, 'sort_order' => $i]);
        }
    }
}
