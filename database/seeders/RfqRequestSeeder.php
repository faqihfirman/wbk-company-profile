<?php

namespace Database\Seeders;

use App\Enums\RfqBuildingType;
use App\Enums\RfqStatus;
use App\Models\RfqRequest;
use Illuminate\Database\Seeder;

class RfqRequestSeeder extends Seeder
{
    public function run(): void
    {
        foreach ([
            ['Budi Contoh', 'budi@contoh.test', RfqBuildingType::Pabrik, RfqStatus::Baru],
            ['Sari Contoh', 'sari@contoh.test', RfqBuildingType::Pergudangan, RfqStatus::Dihubungi],
            ['Andi Contoh', 'andi@contoh.test', RfqBuildingType::Lainnya, RfqStatus::Selesai],
        ] as [$name, $email, $type, $status]) {
            RfqRequest::firstOrCreate(['email' => $email], [
                'name' => $name,
                'company' => 'PT Contoh',
                'phone' => '081200000000',
                'building_type' => $type,
                'location' => 'Jakarta',
                'message' => 'Permintaan penawaran contoh untuk pengembangan.',
                'status' => $status,
            ]);
        }
    }
}
