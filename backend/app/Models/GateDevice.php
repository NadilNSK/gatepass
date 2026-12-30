<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class GateDevice extends Model
{
    protected $fillable = [
        'gate_id',
        'device_code',
        'name',
        'device_type',
        'protocol',
        'endpoint_address',
        'config_json',
        'health_status',
        'last_heartbeat_at',
    ];

    protected function casts(): array
    {
        return [
            'config_json' => 'array',
            'last_heartbeat_at' => 'datetime',
        ];
    }

    public function gate(): BelongsTo
    {
        return $this->belongsTo(Gate::class);
    }
}
