<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Dokumen legal hanya boleh dilihat di situs, tidak diunduh. Jadi tidak lagi menyimpan satu berkas PDF,
     * melainkan daftar gambar halaman (urut) yang ditampilkan di dalam modal.
     */
    public function up(): void
    {
        Schema::table('certifications', function (Blueprint $table) {
            $table->json('pages')->nullable()->after('details');
            $table->dropColumn('file_path');
        });
    }

    public function down(): void
    {
        Schema::table('certifications', function (Blueprint $table) {
            $table->string('file_path')->nullable();
            $table->dropColumn('pages');
        });
    }
};
