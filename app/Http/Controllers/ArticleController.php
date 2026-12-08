<?php

namespace App\Http\Controllers;

use App\Models\Article;
use App\Support\Media;
use Filament\Forms\Components\RichEditor\RichContentRenderer;
use Inertia\Inertia;
use Inertia\Response;

class ArticleController extends Controller
{
    public static function card(Article $a): array
    {
        return [
            'id' => $a->id,
            'title' => $a->title,
            'slug' => $a->slug,
            'excerpt' => $a->excerpt,
            'cover' => Media::url($a->cover_image),
            'published_at' => $a->published_at?->translatedFormat('j F Y'),
            'published_iso' => $a->published_at?->toIso8601String(),
            'read_minutes' => max(1, (int) ceil(str_word_count(strip_tags((string) $a->body)) / 200)),
        ];
    }

    public function index(): Response
    {
        $months = Article::published()->orderByDesc('published_at')->pluck('published_at')
            ->map(fn ($date) => $date->format('Y-m'))->unique()->values();
        $month = $months->contains(request('bulan')) ? (string) request('bulan') : null;

        return Inertia::render('Articles/Index', [
            'articles' => Article::published()
                ->when($month, fn ($q) => $q->whereYear('published_at', substr($month, 0, 4))->whereMonth('published_at', substr($month, 5, 2)))
                ->orderByDesc('published_at')
                ->paginate(8)->withQueryString()->through(fn (Article $a) => self::card($a)),
            'month' => $month,
            'months' => $months,
        ]);
    }

    public function show(string $slug): Response
    {
        $article = Article::published()->where('slug', $slug)->with('project.images')->firstOrFail();

        return Inertia::render('Articles/Show', [
            'article' => self::card($article) + [
                // toHtml() sanitises; never use toUnsafeHtml() for public output.
                'body' => RichContentRenderer::make($article->body)->fileAttachmentsDisk(config('filesystems.media_disk'))->toHtml(),
                'meta_title' => $article->meta_title,
                'meta_description' => $article->meta_description,
                'project' => $article->project?->status->value === 'published'
                    ? ['name' => $article->project->name, 'slug' => $article->project->slug]
                    : null,
            ],
        ]);
    }
}
