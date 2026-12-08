<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('certifications', function (Blueprint $table) {
            $table->ulid('id')->primary();
            $table->string('name');
            $table->string('number');
            $table->string('issuer')->nullable();
            $table->string('qualification')->nullable();
            $table->date('issued_at');
            $table->date('valid_until')->nullable();
            $table->json('details')->nullable();
            $table->string('file_path')->nullable();
            $table->string('verification_url')->nullable();
            $table->integer('sort_order')->default(0);
            $table->timestamps();
        });

        Schema::create('rfq_requests', function (Blueprint $table) {
            $table->ulid('id')->primary();
            $table->string('name');
            $table->string('company')->nullable();
            $table->string('email');
            $table->string('phone');
            $table->string('building_type');
            $table->string('location')->nullable();
            $table->text('message');
            $table->string('status')->default('baru')->index();
            $table->timestamps();
        });

        Schema::create('site_settings', function (Blueprint $table) {
            $table->ulid('id')->primary();
            $table->string('key')->unique();
            $table->text('value')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('site_settings');
        Schema::dropIfExists('rfq_requests');
        Schema::dropIfExists('certifications');
    }
};
