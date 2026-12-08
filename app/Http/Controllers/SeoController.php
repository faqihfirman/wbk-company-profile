<?php

namespace App\Http\Controllers;

use App\Models\Article;
use App\Models\Project;
use Illuminate\Http\Response;

class SeoController extends Controller
{
    public function sitemap(): Response
    {
        $urls = collect(['/', '/tentang', '/portofolio', '/artikel', '/sertifikasi', '/mitra-klien', '/kontak'])
            ->map(fn ($p) => ['loc' => url($p), 'lastmod' => null]);

        foreach (Project::published()->get(['slug', 'updated_at']) as $p) {
            $urls->push(['loc' => url("/portofolio/$p->slug"), 'lastmod' => $p->updated_at]);
        }
        foreach (Article::published()->get(['slug', 'updated_at']) as $a) {
            $urls->push(['loc' => url("/artikel/$a->slug"), 'lastmod' => $a->updated_at]);
        }

        return response(
            // Prolog is added here: a literal <?xml tag would be parsed as PHP inside Blade.
            '<?xml version="1.0" encoding="UTF-8"?>'."\n".view('sitemap', ['urls' => $urls])->render(),
            200, ['Content-Type' => 'application/xml']);
    }

    public function robots(): Response
    {
        $body = "User-agent: *\nDisallow: /admin\nAllow: /\n\nSitemap: ".url('/sitemap.xml')."\n";

        return response($body, 200, ['Content-Type' => 'text/plain']);
    }
}
