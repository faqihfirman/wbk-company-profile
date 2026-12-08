<?php

namespace App\Support;

use Illuminate\Support\Facades\Storage;

class Media
{
    /** Public URL for a path stored relative to the public disk, or null when empty. */
    public static function url(?string $path): ?string
    {
        return $path ? Storage::disk(config('filesystems.media_disk'))->url($path) : null;
    }
}
