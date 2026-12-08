<?php

namespace App\Models;

use App\Enums\PublishStatus;
use App\Models\Concerns\LocksSlugWhenPublished;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Concerns\HasUlids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

#[Fillable([
    'author_id', 'project_id', 'title', 'slug', 'excerpt', 'body', 'cover_image',
    'status', 'published_at', 'meta_title', 'meta_description',
])]
class Article extends Model
{
    use HasUlids, LocksSlugWhenPublished, SoftDeletes;

    protected function casts(): array
    {
        return [
            'status' => PublishStatus::class,
            'published_at' => 'datetime',
        ];
    }

    public function author(): BelongsTo
    {
        return $this->belongsTo(User::class, 'author_id');
    }

    public function project(): BelongsTo
    {
        return $this->belongsTo(Project::class);
    }

    /** Visible on the public site: published, not scheduled for the future. */
    public function scopePublished(Builder $query): void
    {
        $query->where('status', PublishStatus::Published)
            ->where('published_at', '<=', now());
    }
}
