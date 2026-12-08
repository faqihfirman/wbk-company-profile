<?php

namespace App\Models;

use App\Enums\BuildingType;
use App\Enums\PublishStatus;
use App\Models\Concerns\LocksSlugWhenPublished;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Concerns\HasUlids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

#[Fillable([
    'client_id', 'name', 'slug', 'building_type', 'location', 'year', 'area_sqm',
    'description', 'is_featured', 'sort_order', 'status',
])]
class Project extends Model
{
    use HasUlids, LocksSlugWhenPublished, SoftDeletes;

    protected function casts(): array
    {
        return [
            'building_type' => BuildingType::class,
            'status' => PublishStatus::class,
            'year' => 'integer',
            'area_sqm' => 'decimal:2',
            'is_featured' => 'boolean',
            'sort_order' => 'integer',
        ];
    }

    public function client(): BelongsTo
    {
        return $this->belongsTo(Client::class);
    }

    public function images(): HasMany
    {
        return $this->hasMany(ProjectImage::class)->orderBy('sort_order');
    }

    public function articles(): HasMany
    {
        return $this->hasMany(Article::class);
    }

    public function scopePublished(Builder $query): void
    {
        $query->where('status', PublishStatus::Published);
    }
}
