<?php

namespace Database\Seeders;

use App\Models\Department;
use App\Models\Gate;
use App\Models\Role;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DemoUserSeeder extends Seeder
{
    public function run(): void
    {
        if (app()->isProduction()) {
            return;
        }

        $roles = Role::pluck('id', 'slug');
        $departments = Department::pluck('id', 'code');
        $gates = Gate::pluck('id', 'code');
        $defaultPassword = (string) env('SFGPACS_SEED_PASSWORD', 'ChangeMe!2026');

        $users = [
            [
                'employee_id' => 'EMP-0001',
                'name' => 'A. Perera',
                'email' => 'superadmin@factory.local',
                'role_slug' => 'super_admin',
                'dept_code' => 'ADMIN',
                'gate_code' => null,
                'status' => 'active',
            ],
            [
                'employee_id' => 'EMP-0002',
                'name' => 'K. Fernando',
                'email' => 'admin@factory.local',
                'role_slug' => 'admin',
                'dept_code' => 'ADMIN',
                'gate_code' => null,
                'status' => 'active',
            ],
            [
                'employee_id' => 'EMP-1042',
                'name' => 'N. Jayawardena',
                'email' => 'officer@factory.local',
                'role_slug' => 'security_officer',
                'dept_code' => 'SEC',
                'gate_code' => 'G-01',
                'status' => 'on_shift',
            ],
            [
                'employee_id' => 'EMP-2010',
                'name' => 'R. Silva',
                'email' => 'manager@factory.local',
                'role_slug' => 'manager',
                'dept_code' => 'WH',
                'gate_code' => null,
                'status' => 'active',
            ],
            [
                'employee_id' => 'EMP-3015',
                'name' => 'S. Bandara',
                'email' => 'staff@factory.local',
                'role_slug' => 'department_staff',
                'dept_code' => 'WH',
                'gate_code' => 'G-02',
                'status' => 'active',
            ],
            [
                'employee_id' => 'EMP-4001',
                'name' => 'M. De Alwis',
                'email' => 'viewer@factory.local',
                'role_slug' => 'report_viewer',
                'dept_code' => 'FIN',
                'gate_code' => null,
                'status' => 'active',
            ],
        ];

        foreach ($users as $item) {
            User::updateOrCreate(
                ['email' => $item['email']],
                [
                    'employee_id' => $item['employee_id'],
                    'name' => $item['name'],
                    'password' => Hash::make($defaultPassword),
                    'role_id' => $roles[$item['role_slug']] ?? null,
                    'department_id' => $departments[$item['dept_code']] ?? null,
                    'assigned_gate_id' => $item['gate_code'] ? ($gates[$item['gate_code']] ?? null) : null,
                    'status' => $item['status'],
                    'email_verified_at' => now(),
                ]
            );
        }

        // Link Warehouse Manager to WH department
        $warehouseManager = User::where('email', 'manager@factory.local')->first();
        if ($warehouseManager) {
            Department::where('code', 'WH')->update(['manager_user_id' => $warehouseManager->id]);
        }
    }
}
