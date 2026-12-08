<?php

namespace Database\Seeders;

use App\Models\SiteSetting;
use Illuminate\Database\Seeder;

class SiteSettingSeeder extends Seeder
{
    public function run(): void
    {
        // sejarah, visi, and misi follow the company profile draft v2.3 (docs/); still pending management review.
        $defaults = [
            'sejarah' => 'Berawal dari pengalaman di industri besi dan baja, PT Wira Baja Konstruksi tumbuh menjadi perusahaan jasa konstruksi gedung dan bangunan sipil jalan.',
            'visi' => 'Menjadi perusahaan jasa konstruksi yang terpercaya di bidang gedung industri, gedung perkantoran, dan bangunan sipil jalan, dengan mutu terjaga dan penyelesaian tepat waktu.',
            'misi' => "Membangun kepercayaan klien lewat legalitas yang lengkap dan komunikasi proyek yang terbuka.\nMemperkuat kompetensi di gedung industri, perkantoran, dan bangunan sipil jalan.\nMenjaga mutu pekerjaan melalui pengendalian material dan inspeksi bertahap.\nMengelola waktu dan biaya melalui perencanaan terpadu, mulai dari survei hingga pelaksanaan.\nMengutamakan keselamatan kerja di setiap tahap pekerjaan.",
            'alamat' => 'Jl. Raya Kresek No. 88I, Duri Kosambi, Cengkareng, Jakarta Barat 11750',
            'email' => 'pt.wirabajakonstruksi@gmail.com',
            'telepon' => '021-54339760',
        ];

        foreach ($defaults as $key => $value) {
            // Never overwrite text staff already edited in the admin panel.
            SiteSetting::firstOrCreate(['key' => $key], ['value' => $value]);
        }
    }
}
