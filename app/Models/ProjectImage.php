<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Concerns\HasUlids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Fillable(['project_id', 'path', 'caption', 'sort_order'])]
class ProjectImage extends Model
{
    use HasUlids;

    public function project(): BelongsTo
    {
        return $this->belongsTo(Project::class);
    }
}
