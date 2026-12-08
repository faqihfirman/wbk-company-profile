<?php

/*
 * Static public-site content that does not live in the admin panel.
 * Service copy is deliberately neutral (draft, pending management review): the SBU currently covers only
 * BG009 (Konstruksi Gedung Lainnya, KBLI 41019, kualifikasi Kecil), so
 * management must review these texts before launch (see PRD, "Konten dan kepatuhan").
 */
return [
    'founded_year' => 2022,

    'services' => [
        'survei-lokasi' => [
            'title' => 'Survei Lokasi',
            'summary' => 'Kami meninjau kondisi lahan dan lingkungan sekitar untuk memastikan lokasi sesuai dengan kebutuhan proyek.',
        ],
        'desain-bangunan' => [
            'title' => 'Desain Bangunan',
            'summary' => 'Kami menyusun rancangan bangunan yang fungsional dan sesuai dengan karakter lokasi.',
        ],
        'pembuatan-anggaran' => [
            'title' => 'Pembuatan Anggaran',
            'summary' => 'Kami menghitung rencana biaya yang rinci sebelum pekerjaan dimulai.',
        ],
        'pelaksanaan-pembangunan' => [
            'title' => 'Pelaksanaan Pembangunan',
            'summary' => 'Kami membangun sesuai desain dan anggaran yang telah disepakati.',
        ],
    ],
];
