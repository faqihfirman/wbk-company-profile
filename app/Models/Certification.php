<?php

namespace App\Models;

use App\Support\Media;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Concerns\HasUlids;
use Illuminate\Database\Eloquent\Model;

#[Fillable([
    'name', 'number', 'issuer', 'qualification', 'issued_at', 'valid_until',
    'details', 'pages', 'verification_url', 'sort_order',
])]
class Certification extends Model
{
    use HasUlids;

    protected function casts(): array
    {
        return [
            'issued_at' => 'date',
            'valid_until' => 'date',
            'details' => 'array',
            'pages' => 'array',
            'sort_order' => 'integer',
        ];
    }

    /** Hari sebelum masa berlaku habis ketika dokumen ditandai "segera berakhir". */
    public const EXPIRING_WITHIN_DAYS = 90;

    /**
     * @return 'active'|'expiring'|'expired'
     */
    public function status(): string
    {
        if ($this->valid_until === null) {
            return 'active';
        }

        if ($this->valid_until->isPast() && ! $this->valid_until->isToday()) {
            return 'expired';
        }

        return $this->valid_until->lte(now()->addDays(self::EXPIRING_WITHIN_DAYS)) ? 'expiring' : 'active';
    }

    /**
     * @return array<string, mixed>
     */
    public function toPublicArray(): array
    {
        $status = $this->status();

        return [
            'id' => $this->id,
            'name' => $this->name,
            'number' => $this->number,
            'issuer' => $this->issuer,
            'qualification' => $this->qualification,
            'issued_at' => $this->issued_at?->translatedFormat('j F Y'),
            'valid_until' => $this->valid_until?->translatedFormat('j F Y'),
            'status' => $status,
            'status_label' => match ($status) {
                'expired' => 'Kedaluwarsa',
                'expiring' => 'Segera berakhir',
                default => 'Aktif',
            },
            'details' => $this->details ?? [],
            'pages' => collect($this->pages ?? [])->map(fn (string $page) => Media::url($page))->values()->all(),
            'verification_url' => $this->verification_url,
        ];
    }
}
