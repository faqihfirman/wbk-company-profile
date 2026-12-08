<?php

namespace App\Enums;

use Filament\Support\Contracts\HasLabel;

enum RfqBuildingType: string implements HasLabel
{
    case Industri = 'industri';
    case Pabrik = 'pabrik';
    case Pergudangan = 'pergudangan';
    case Lainnya = 'lainnya';

    public function getLabel(): string
    {
        return match ($this) {
            self::Industri => 'Bangunan Industri',
            self::Pabrik => 'Pabrik',
            self::Pergudangan => 'Pergudangan',
            self::Lainnya => 'Lainnya',
        };
    }
}
