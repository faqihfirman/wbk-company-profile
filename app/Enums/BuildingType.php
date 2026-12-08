<?php

namespace App\Enums;

use Filament\Support\Contracts\HasLabel;

enum BuildingType: string implements HasLabel
{
    case Industri = 'industri';
    case Pabrik = 'pabrik';
    case Pergudangan = 'pergudangan';

    public function getLabel(): string
    {
        return match ($this) {
            self::Industri => 'Bangunan Industri',
            self::Pabrik => 'Pabrik',
            self::Pergudangan => 'Pergudangan',
        };
    }
}
