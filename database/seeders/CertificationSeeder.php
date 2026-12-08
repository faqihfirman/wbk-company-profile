<?php

namespace Database\Seeders;

use App\Models\Certification;
use Illuminate\Database\Seeder;

class CertificationSeeder extends Seeder
{
    public function run(): void
    {
        Certification::updateOrCreate(['number' => 'AHU-0052132.AH.01.01.Tahun 2022'], [
            'name' => 'SK Pengesahan Badan Hukum',
            'issuer' => 'Kementerian Hukum dan HAM',
            'issued_at' => '2022-08-03',
            'details' => [
                'scope' => 'Pendirian PT Wira Baja Konstruksi (Akta No. 15, 29 Juli 2022)',
            ],
            'sort_order' => 1,
        ]);

        Certification::updateOrCreate(['number' => '0408220029746'], [
            'name' => 'NIB',
            'qualification' => 'Usaha Kecil',
            'issued_at' => '2022-08-04',
            'details' => [
                'kbli' => '41019, 41012, 41013, 42101',
                'scale' => 'Usaha Kecil',
            ],
            'sort_order' => 2,
        ]);

        Certification::updateOrCreate(['number' => '202605021141074715620'], [
            'name' => 'SBU Konstruksi',
            'issuer' => 'ASPEKNAS',
            'qualification' => 'Kecil',
            'issued_at' => '2026-05-05',
            'valid_until' => '2029-05-04',
            'details' => [
                'subclassification' => 'BG009 Konstruksi Gedung Lainnya (KBLI 41019)',
            ],
            'sort_order' => 3,
        ]);

        Certification::updateOrCreate(['number' => '00087736.001'], [
            'name' => 'Kartu Tanda Anggota HJKI',
            'issuer' => 'Himpunan Jasa Konstruksi Indonesia (HJKI)',
            'issued_at' => '2026-05-02',
            'details' => [
                'scope' => 'Anggota asosiasi badan usaha jasa konstruksi',
            ],
            'sort_order' => 4,
        ]);
    }
}
