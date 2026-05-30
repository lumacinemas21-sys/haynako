<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ResourceRate extends Model
{
    protected $fillable = [
        'resource_type',
        'hardware_metric',
        'cost_per_unit',
    ];

    protected $casts = [
        'cost_per_unit' => 'decimal:4',
    ];
}
