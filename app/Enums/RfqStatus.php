<?php

namespace App\Enums;

use Filament\Support\Contracts\HasLabel;

enum RfqStatus: string implements HasLabel
{
    case Baru = 'baru';
    case Dihubungi = 'dihubungi';
    case Selesai = 'selesai';

    public function getLabel(): string
    {
        return match ($this) {
            self::Baru => 'Baru',
            self::Dihubungi => 'Dihubungi',
            self::Selesai => 'Selesai',
        };
    }
}
