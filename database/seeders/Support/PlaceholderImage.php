<?php

namespace Database\Seeders\Support;

use Illuminate\Support\Facades\Storage;

/** Copies the shared sample photo to the public disk so seeded content has visuals. */
class PlaceholderImage
{
    public static function make(string $path, string $label = ''): ?string
    {
        $sample = public_path('images/sample-image.jpg');

        if (! is_file($sample)) {
            return null;
        }

        $disk = Storage::disk(config('filesystems.media_disk'));

        if (! $disk->exists($path)) {
            $disk->put($path, file_get_contents($sample));
        }

        return $path;
    }
}
