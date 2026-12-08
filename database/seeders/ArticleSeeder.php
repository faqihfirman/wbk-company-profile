<?php

namespace Database\Seeders;

use App\Enums\PublishStatus;
use App\Models\Article;
use App\Models\Project;
use App\Models\User;
use Database\Seeders\Support\PlaceholderImage;
use Illuminate\Database\Seeder;

class ArticleSeeder extends Seeder
{
    /** Isi contoh artikel (teks lorem ipsum) untuk pengembangan; ganti dengan konten asli sebelum rilis. */
    public const SAMPLE_BODY = <<<'HTML'
<p>Lorem ipsum dolor sit amet consectetur adipiscing elit aliqua eos nostrud, voluptate quis est. Consectetur pariatur in non mollit accusamus ea dolore. Deserunt dignissimos enim tempor dolore eos, tempor magna sint ullamco eos veniam sunt. Nulla mollit adipiscing laboris est laboris duis reprehenderit, esse mollit. Consectetur pariatur adipiscing non irure reprehenderit dignissimos excepteur lorem, aute at dolor est.</p>
<p>Vero ex lorem fugiat accusamus ex eiusmod, enim velit deserunt dolore anim deserunt. Iusto voluptate ea mollit magna magna anim sit accusamus, ea cillum voluptate pariatur. Consectetur duis ad exercitation eos nostrud do, velit magna nostrud eu veniam esse occaecat. Id veniam ut reprehenderit occaecat consectetur nisi elit adipiscing. Incididunt dolor adipiscing id adipiscing aliqua laboris magna. Mollit enim anim duis cupidatat ullamco, vero officia tempor nulla ea ipsum pariatur.</p>
<p>Nostrud labore odio elit eos amet at enim elit, sint lorem cupidatat in. Cupidatat enim culpa esse voluptate id, aute dolore voluptate et nostrud. Occaecat elit elit dolore tempor ullamco non. Deserunt sint ut mollit ullamco iusto.</p>
<p>Minim enim velit at exercitation mollit id dolor sunt et, reprehenderit exercitation esse. Id laborum enim adipiscing adipiscing occaecat proident pariatur. Qui ea sunt amet nisi commodo commodo, vero non dolor velit adipiscing dolor velit. Vero aliquip elit aliquip officia proident dolor ut fugiat, qui esse. Consequat excepteur eiusmod aute eiusmod eiusmod. Ipsum culpa pariatur in culpa, fugiat do mollit ipsum laborum adipiscing et ad adipiscing. Enim enim quis non culpa amet odio ea qui.</p>
<p>Do aliqua nulla ipsum excepteur commodo laborum ea dolor, ullamco reprehenderit. Et dolore qui irure excepteur fugiat tempor cillum. Consectetur ipsum exercitation, irure id laborum esse cillum velit pariatur. Est elit qui, qui et lorem deserunt accusamus in velit proident. Minim consectetur odio aute vero id non dolore, aute qui amet amet eu in. Adipiscing lorem laboris sint non excepteur anim sint odio cillum, anim do.</p>
HTML;

    public function run(): void
    {
        $author = User::where('email', 'editor@wirabajakonstruksi.test')->first() ?? User::first();
        $project = Project::published()->first();

        foreach ([
            ['[Contoh] Progres Pembangunan Gudang Distribusi', 'progres-pembangunan-gudang-distribusi', PublishStatus::Published, now()->subDays(7)],
            ['[Contoh] Tips Memilih Kontraktor Bangunan Industri', 'tips-memilih-kontraktor-bangunan-industri', PublishStatus::Published, now()->subDays(30)],
            ['[Contoh] Keunggulan Struktur Rangka Baja untuk Gudang', 'keunggulan-struktur-rangka-baja-gudang', PublishStatus::Published, now()->subDays(45)],
            ['[Contoh] Memahami Keselamatan Kerja di Proyek Pabrik', 'keselamatan-kerja-proyek-pabrik', PublishStatus::Published, now()->subDays(60)],
            ['[Contoh] Tahapan Pembangunan Gedung Industri', 'tahapan-pembangunan-gedung-industri', PublishStatus::Published, now()->subDays(90)],
        ] as [$title, $slug, $status, $publishedAt]) {
            Article::firstOrCreate(['slug' => $slug], [
                'author_id' => $author?->id,
                'project_id' => $project?->id,
                'title' => $title,
                'excerpt' => 'Ringkasan contoh artikel.',
                'body' => self::SAMPLE_BODY,
                'cover_image' => PlaceholderImage::make("articles/covers/seed-$slug.jpg", $title),
                'status' => $status,
                'published_at' => $publishedAt,
            ]);
        }
    }
}
