<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SystemSetting extends Model
{
    protected $fillable = [
        'group',
        'setting_key',
        'setting_value',
        'value_type',
        'updated_by',
    ];
}
