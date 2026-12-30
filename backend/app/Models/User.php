<?php

namespace App\Models;

use Database\Factories\UserFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Hidden;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

#[Fillable([
    'employee_id',
    'name',
    'email',
    'password',
    'role_id',
    'department_id',
    'assigned_gate_id',
    'phone',
    'avatar_media_id',
    'status',
    'last_login_at',
    'last_login_ip',
])]
#[Hidden(['password', 'remember_token'])]
class User extends Authenticatable
{
    /** @use HasFactory<UserFactory> */
    use HasApiTokens, HasFactory, Notifiable, SoftDeletes;

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'last_login_at' => 'datetime',
            'password' => 'hashed',
        ];
    }

    public function role(): BelongsTo
    {
        return $this->belongsTo(Role::class);
    }

    public function department(): BelongsTo
    {
        return $this->belongsTo(Department::class);
    }

    public function assignedGate(): BelongsTo
    {
        return $this->belongsTo(Gate::class, 'assigned_gate_id');
    }

    public function hasRole(string|array $slugs): bool
    {
        $roleSlug = $this->role?->slug;
        if (! $roleSlug) {
            return false;
        }

        return is_array($slugs) ? in_array($roleSlug, $slugs, true) : $roleSlug === $slugs;
    }

    public function hasPermission(string $permissionSlug): bool
    {
        if ($this->hasRole('super_admin')) {
            return true;
        }

        return $this->role?->permissions()->where('slug', $permissionSlug)->exists() ?? false;
    }
}
