<?php

namespace Database\Seeders;

use App\Enums\UserRole;
use App\Models\User;
use Illuminate\Database\Seeder;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        // Production must set SEED_ADMIN_PASSWORD; the default is for local use only.
        $password = env('SEED_ADMIN_PASSWORD', 'password');

        User::firstOrCreate(['email' => 'admin@wirabajakonstruksi.test'], [
            'name' => 'Admin',
            'password' => $password,
            'role' => UserRole::Admin,
        ]);

        if (app()->isLocal()) {
            User::firstOrCreate(['email' => 'editor@wirabajakonstruksi.test'], [
                'name' => 'Editor',
                'password' => $password,
                'role' => UserRole::Editor,
            ]);
        }
    }
}
