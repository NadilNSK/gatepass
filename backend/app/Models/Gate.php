<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Gate extends Model
{
    protected $fillable = [
        'code',
        'name',
        'gate_type',
        'direction_mode',
        'barrier_state',
        'status',
        'assigned_zone',
    ];

    public function devices(): HasMany
    {
        return $this->hasMany(GateDevice::class);
    }
}
