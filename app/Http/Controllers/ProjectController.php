<?php

namespace App\Http\Controllers;

use App\Enums\BuildingType;
use App\Models\Project;
use App\Support\Media;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class ProjectController extends Controller
{
    public static function card(Project $p): array
    {
        $cover = $p->images->first();

        return [
            'id' => $p->id,
            'name' => $p->name,
            'slug' => $p->slug,
            'type' => $p->building_type->value,
            'type_label' => $p->building_type->getLabel(),
            'location' => $p->location,
            'year' => $p->year,
            'summary' => Str::limit(strip_tags((string) $p->description), 120),
            'cover' => Media::url($cover?->path),
            'cover_alt' => $cover?->caption ?: $p->name,
        ];
    }

    public function index(): Response
    {
        $type = BuildingType::tryFrom((string) request('jenis'));
        $years = Project::published()->distinct()->orderByDesc('year')->pluck('year');
        $year = $years->contains((int) request('tahun')) ? (int) request('tahun') : null;

        return Inertia::render('Portfolio/Index', [
            'projects' => Project::published()->with('images')
                ->when($type, fn ($q) => $q->where('building_type', $type))
                ->when($year, fn ($q) => $q->where('year', $year))
                ->orderBy('sort_order')->orderByDesc('year')
                ->paginate(8)->withQueryString()
                ->through(fn (Project $p) => self::card($p)),
            'filter' => $type?->value,
            'year' => $year,
            'years' => $years,
            'types' => collect(BuildingType::cases())->map(fn ($t) => ['value' => $t->value, 'label' => $t->getLabel()]),
        ]);
    }

    public function show(string $slug): Response
    {
        $project = Project::published()->where('slug', $slug)->with(['images', 'client'])->firstOrFail();

        return Inertia::render('Portfolio/Show', [
            'project' => self::card($project) + [
                'description' => $project->description,
                'area_sqm' => $project->area_sqm ? number_format((float) $project->area_sqm, 0, ',', '.') : null,
                'client' => $project->client?->name,
                'images' => $project->images->map(fn ($i) => [
                    'id' => $i->id,
                    'url' => Media::url($i->path),
                    'alt' => $i->caption ?: $project->name,
                ]),
            ],
            'related' => Project::published()->whereKeyNot($project->id)
                ->with('images')->orderBy('sort_order')->limit(4)->get()
                ->map(fn (Project $p) => self::card($p)),
        ]);
    }
}
