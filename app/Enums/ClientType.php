<?php

namespace App\Enums;

use Filament\Support\Contracts\HasLabel;

enum ClientType: string implements HasLabel
{
    case Klien = 'klien';
    case Mitra = 'mitra';

    public function getLabel(): string
    {
        return match ($this) {
            self::Klien => 'Klien',
            self::Mitra => 'Mitra',
        };
    }
}
