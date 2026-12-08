<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Real data from the PRD: safe in every environment.
        $this->call([
            UserSeeder::class,
            CertificationSeeder::class,
            SiteSettingSeeder::class,
        ]);

        // Placeholder content: must never reach production, since tender
        // committees verify what the site claims.
        if (app()->isLocal() || app()->runningUnitTests()) {
            $this->call([
                ClientSeeder::class,
                ProjectSeeder::class,
                ArticleSeeder::class,
                RfqRequestSeeder::class,
            ]);
        }
    }
}
