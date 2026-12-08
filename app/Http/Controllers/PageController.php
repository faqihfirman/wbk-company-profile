<?php

namespace App\Http\Controllers;

use App\Enums\BuildingType;
use App\Enums\ClientType;
use App\Models\Article;
use App\Models\Certification;
use App\Models\Client;
use App\Models\Project;
use App\Models\SiteSetting;
use App\Support\Media;
use Inertia\Inertia;
use Inertia\Response;

class PageController extends Controller
{
    public function home(): Response
    {
        return Inertia::render('Home', [
            'featured' => Project::published()->orderByDesc('is_featured')
                ->with('images')->orderBy('sort_order')->limit(4)->get()
                ->map(fn (Project $p) => ProjectController::card($p)),
            'articles' => Article::published()->orderByDesc('published_at')->limit(4)->get()
                ->map(fn (Article $a) => ArticleController::card($a)),
            'clients' => Client::orderBy('sort_order')->get()
                ->map(fn (Client $c) => ['id' => $c->id, 'name' => $c->name, 'logo' => Media::url($c->logo_path)]),
            'certifications' => Certification::orderBy('sort_order')->limit(4)->get()->map(fn (Certification $c) => $c->toPublicArray()),
            'certificationsTotal' => Certification::count(),
            'stats' => [
                'projects' => Project::published()->count(),
                'years' => max(now()->year - config('wbk.founded_year'), 1),
            ],
            'services' => $this->services(),
            'buildingTypes' => $this->buildingTypes(),
        ]);
    }

    public function about(): Response
    {
        return Inertia::render('About', [
            'about' => SiteSetting::whereIn('key', ['sejarah', 'visi', 'misi'])->pluck('value', 'key'),
            'stats' => [
                'projects' => Project::published()->count(),
                'founded' => config('wbk.founded_year'),
                'years' => max(now()->year - config('wbk.founded_year'), 1),
            ],
        ]);
    }

    public function services(): array
    {
        return collect(config('wbk.services'))
            ->map(fn (array $s, string $slug) => ['slug' => $slug] + $s)
            ->values()
            ->all();
    }

    /** @return list<array{value: string, label: string}> */
    public function buildingTypes(): array
    {
        return collect(BuildingType::cases())
            ->map(fn (BuildingType $t) => ['value' => $t->value, 'label' => $t->getLabel()])
            ->all();
    }

    public function certifications(): Response
    {
        return Inertia::render('Certifications', [
            'certifications' => Certification::orderBy('sort_order')->orderBy('id')->paginate(10)
                ->through(fn (Certification $c) => $c->toPublicArray()),
            'summary' => [
                'total' => Certification::count(),
                'active' => Certification::all()->filter(fn (Certification $c) => $c->status() === 'active')->count(),
            ],
        ]);
    }

    public function partners(): Response
    {
        $clients = Client::with(['projects' => fn ($q) => $q->published()])->orderBy('sort_order')->get()
            ->map(fn (Client $c) => [
                'id' => $c->id,
                'name' => $c->name,
                'type' => $c->type->value,
                'logo' => Media::url($c->logo_path),
                'projects' => $c->projects->map(fn (Project $p) => ['name' => $p->name, 'slug' => $p->slug]),
            ]);

        return Inertia::render('Partners', [
            'clients' => $clients->where('type', ClientType::Klien->value)->values(),
            'partners' => $clients->where('type', ClientType::Mitra->value)->values(),
        ]);
    }

    public function contact(): Response
    {
        return Inertia::render('Contact');
    }
}
