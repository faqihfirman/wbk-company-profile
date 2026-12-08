<?php

namespace App\Models\Concerns;

use App\Enums\PublishStatus;

/**
 * Keeps URLs stable: once a row has been published its slug cannot change.
 */
trait LocksSlugWhenPublished
{
    public static function bootLocksSlugWhenPublished(): void
    {
        static::updating(function ($model) {
            $wasPublished = $model->getOriginal('status') === PublishStatus::Published
                || $model->getOriginal('status') === PublishStatus::Published->value;

            if ($wasPublished && $model->isDirty('slug')) {
                $model->slug = $model->getOriginal('slug');
            }
        });
    }
}
