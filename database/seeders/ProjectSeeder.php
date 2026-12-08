<?php

namespace Database\Seeders;

use App\Enums\BuildingType;
use App\Enums\PublishStatus;
use App\Models\Client;
use App\Models\Project;
use Database\Seeders\Support\PlaceholderImage;
use Illuminate\Database\Seeder;

class ProjectSeeder extends Seeder
{
    /** Deskripsi contoh proyek (teks lorem ipsum, paragraf dipisah baris kosong); ganti dengan proyek asli sebelum rilis. */
    public const SAMPLE_DESCRIPTION = <<<'TEXT'
Lorem ipsum dolor sit amet consectetur adipiscing elit aliqua eos nostrud, voluptate quis est. Consectetur pariatur in non mollit accusamus ea dolore. Deserunt dignissimos enim tempor dolore eos, tempor magna sint ullamco eos veniam sunt. Nulla mollit adipiscing laboris est laboris duis reprehenderit, esse mollit. Consectetur pariatur adipiscing non irure reprehenderit dignissimos excepteur lorem, aute at dolor est.

Vero ex lorem fugiat accusamus ex eiusmod, enim velit deserunt dolore anim deserunt. Iusto voluptate ea mollit magna magna anim sit accusamus, ea cillum voluptate pariatur. Consectetur duis ad exercitation eos nostrud do, velit magna nostrud eu veniam esse occaecat. Id veniam ut reprehenderit occaecat consectetur nisi elit adipiscing. Incididunt dolor adipiscing id adipiscing aliqua laboris magna. Mollit enim anim duis cupidatat ullamco, vero officia tempor nulla ea ipsum pariatur.

Nostrud labore odio elit eos amet at enim elit, sint lorem cupidatat in. Cupidatat enim culpa esse voluptate id, aute dolore voluptate et nostrud. Occaecat elit elit dolore tempor ullamco non. Deserunt sint ut mollit ullamco iusto.

Minim enim velit at exercitation mollit id dolor sunt et, reprehenderit exercitation esse. Id laborum enim adipiscing adipiscing occaecat proident pariatur. Qui ea sunt amet nisi commodo commodo, vero non dolor velit adipiscing dolor velit. Vero aliquip elit aliquip officia proident dolor ut fugiat, qui esse. Consequat excepteur eiusmod aute eiusmod eiusmod. Ipsum culpa pariatur in culpa, fugiat do mollit ipsum laborum adipiscing et ad adipiscing. Enim enim quis non culpa amet odio ea qui.

Do aliqua nulla ipsum excepteur commodo laborum ea dolor, ullamco reprehenderit. Et dolore qui irure excepteur fugiat tempor cillum. Consectetur ipsum exercitation, irure id laborum esse cillum velit pariatur. Est elit qui, qui et lorem deserunt accusamus in velit proident. Minim consectetur odio aute vero id non dolore, aute qui amet amet eu in. Adipiscing lorem laboris sint non excepteur anim sint odio cillum, anim do.
TEXT;

    public function run(): void
    {
        $clients = Client::orderBy('sort_order')->get();

        foreach ([
            ['[Contoh] Pabrik Pengolahan Plastik', 'pabrik-pengolahan-plastik', BuildingType::Pabrik, 'Tangerang, Banten', 2024, 3200, true],
            ['[Contoh] Gudang Distribusi', 'gudang-distribusi', BuildingType::Pergudangan, 'Cikarang, Bekasi', 2025, 5400, true],
            ['[Contoh] Gedung Industri Ringan', 'gedung-industri-ringan', BuildingType::Industri, 'Cengkareng, Jakarta Barat', 2023, 1800, false],
            ['[Contoh] Gudang Material', 'gudang-material', BuildingType::Pergudangan, 'Bogor, Jawa Barat', 2026, 2600, false],
            ['[Contoh] Pabrik Kemasan', 'pabrik-kemasan', BuildingType::Pabrik, 'Karawang, Jawa Barat', 2022, 4100, false],
        ] as $i => [$name, $slug, $type, $location, $year, $area, $featured]) {
            $project = Project::firstOrCreate(['slug' => $slug], [
                'client_id' => $clients[$i % max($clients->count(), 1)]->id ?? null,
                'name' => $name,
                'building_type' => $type,
                'location' => $location,
                'year' => $year,
                'area_sqm' => $area,
                'description' => self::SAMPLE_DESCRIPTION,
                'is_featured' => $featured,
                'sort_order' => $i,
                'status' => PublishStatus::Published,
            ]);

            if ($project->wasRecentlyCreated) {
                foreach ([1, 2] as $n) {
                    if ($path = PlaceholderImage::make("projects/seed-$slug-$n.jpg", $name)) {
                        $project->images()->create(['path' => $path, 'caption' => "$name, foto $n", 'sort_order' => $n]);
                    }
                }
            }
        }
    }
}
