<?php

namespace App\Models;

use App\Enums\RfqBuildingType;
use App\Enums\RfqStatus;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Concerns\HasUlids;
use Illuminate\Database\Eloquent\Model;

#[Fillable(['name', 'company', 'email', 'phone', 'building_type', 'location', 'message', 'status'])]
class RfqRequest extends Model
{
    use HasUlids;

    protected $attributes = ['status' => 'baru'];

    protected function casts(): array
    {
        return [
            'building_type' => RfqBuildingType::class,
            'status' => RfqStatus::class,
        ];
    }
}
