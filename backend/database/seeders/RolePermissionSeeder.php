<?php

namespace Database\Seeders;

use App\Models\Permission;
use App\Models\Role;
use Illuminate\Database\Seeder;

class RolePermissionSeeder extends Seeder
{
    public function run(): void
    {
        $permissions = [
            ['slug' => 'dashboard.view', 'name' => 'View Dashboard', 'module' => 'dashboard'],
            ['slug' => 'vehicles.view', 'name' => 'View Vehicles', 'module' => 'vehicles'],
            ['slug' => 'vehicles.manage', 'name' => 'Manage Vehicles', 'module' => 'vehicles'],
            ['slug' => 'drivers.view', 'name' => 'View Drivers', 'module' => 'drivers'],
            ['slug' => 'drivers.manage', 'name' => 'Manage Drivers', 'module' => 'drivers'],
            ['slug' => 'drivers.unmask_nic', 'name' => 'View Unmasked NIC (Audited)', 'module' => 'drivers'],
            ['slug' => 'gate_passes.view', 'name' => 'View Gate Passes', 'module' => 'gate_passes'],
            ['slug' => 'gate_passes.create', 'name' => 'Create Gate Pass Requests', 'module' => 'gate_passes'],
            ['slug' => 'gate_passes.cancel', 'name' => 'Cancel or Revoke Gate Passes', 'module' => 'gate_passes'],
            ['slug' => 'approvals.view', 'name' => 'View Approval Queue', 'module' => 'approvals'],
            ['slug' => 'approvals.decide', 'name' => 'Approve or Reject Gate Passes', 'module' => 'approvals'],
            ['slug' => 'gate_operations.verify', 'name' => 'Perform Security Gate Verification', 'module' => 'gate_operations'],
            ['slug' => 'gate_operations.barrier', 'name' => 'Trigger Authorized Barrier Release', 'module' => 'gate_operations'],
            ['slug' => 'gate_operations.override', 'name' => 'Execute Emergency Manual Override', 'module' => 'gate_operations'],
            ['slug' => 'monitoring.view', 'name' => 'View Live Camera & ANPR Monitoring', 'module' => 'monitoring'],
            ['slug' => 'movements.view', 'name' => 'View Vehicle Inside Monitoring & History', 'module' => 'movements'],
            ['slug' => 'goods.view', 'name' => 'View Goods & Delivery Notes', 'module' => 'goods'],
            ['slug' => 'goods.manage', 'name' => 'Manage & Verify Delivery Notes', 'module' => 'goods'],
            ['slug' => 'weighbridge.view', 'name' => 'View Weighbridge Records', 'module' => 'weighbridge'],
            ['slug' => 'weighbridge.operate', 'name' => 'Capture Weighbridge Tickets & Zero Scale', 'module' => 'weighbridge'],
            ['slug' => 'visitors.view', 'name' => 'View Visitors & Suppliers', 'module' => 'visitors'],
            ['slug' => 'visitors.manage', 'name' => 'Register & Check-In/Out Visitors', 'module' => 'visitors'],
            ['slug' => 'alerts.view', 'name' => 'View Security Alerts', 'module' => 'alerts'],
            ['slug' => 'alerts.manage', 'name' => 'Acknowledge & Resolve Security Alerts', 'module' => 'alerts'],
            ['slug' => 'blacklist.view', 'name' => 'View Blacklist Records', 'module' => 'blacklist'],
            ['slug' => 'blacklist.manage', 'name' => 'Manage Blacklist Entries', 'module' => 'blacklist'],
            ['slug' => 'reports.view', 'name' => 'View Reports & Analytics', 'module' => 'reports'],
            ['slug' => 'reports.export', 'name' => 'Export Reports (PDF / Excel)', 'module' => 'reports'],
            ['slug' => 'users.manage', 'name' => 'Manage System Users & Roles', 'module' => 'users'],
            ['slug' => 'audit_logs.view', 'name' => 'View Immutable Audit Logs', 'module' => 'audit_logs'],
            ['slug' => 'settings.manage', 'name' => 'Configure System & Hardware Settings', 'module' => 'settings'],
        ];

        $permissionIdsBySlug = [];
        foreach ($permissions as $perm) {
            $model = Permission::updateOrCreate(
                ['slug' => $perm['slug']],
                ['name' => $perm['name'], 'module' => $perm['module']]
            );
            $permissionIdsBySlug[$perm['slug']] = $model->id;
        }

        $roles = [
            'super_admin' => [
                'name' => 'Super Administrator',
                'description' => 'Full system access, user/role management, system and hardware configuration, and audit log oversight.',
                'permissions' => array_keys($permissionIdsBySlug),
            ],
            'admin' => [
                'name' => 'Administrator',
                'description' => 'Fleet, driver, gate pass, supplier, and reporting operations without super-admin hardware or role overrides.',
                'permissions' => [
                    'dashboard.view',
                    'vehicles.view', 'vehicles.manage',
                    'drivers.view', 'drivers.manage',
                    'gate_passes.view', 'gate_passes.create', 'gate_passes.cancel',
                    'approvals.view',
                    'monitoring.view',
                    'movements.view',
                    'goods.view', 'goods.manage',
                    'weighbridge.view',
                    'visitors.view', 'visitors.manage',
                    'alerts.view',
                    'blacklist.view', 'blacklist.manage',
                    'reports.view', 'reports.export',
                ],
            ],
            'security_officer' => [
                'name' => 'Security Officer',
                'description' => 'Final gate entry/exit verification, 7-point security checklist, live monitoring, alert resolution, and authorized barrier release.',
                'permissions' => [
                    'dashboard.view',
                    'vehicles.view',
                    'drivers.view',
                    'gate_passes.view',
                    'gate_operations.verify',
                    'gate_operations.barrier',
                    'gate_operations.override',
                    'monitoring.view',
                    'movements.view',
                    'goods.view',
                    'weighbridge.view',
                    'visitors.view', 'visitors.manage',
                    'alerts.view', 'alerts.manage',
                    'blacklist.view',
                ],
            ],
            'manager' => [
                'name' => 'Manager',
                'description' => 'Departmental gate pass approval, rejection, additional-info requests, and department-level reports.',
                'permissions' => [
                    'dashboard.view',
                    'vehicles.view',
                    'drivers.view',
                    'gate_passes.view', 'gate_passes.create',
                    'approvals.view', 'approvals.decide',
                    'movements.view',
                    'goods.view',
                    'weighbridge.view',
                    'visitors.view',
                    'alerts.view',
                    'reports.view', 'reports.export',
                ],
            ],
            'department_staff' => [
                'name' => 'Department Staff',
                'description' => 'Create gate pass requests, select vehicles/drivers, and track personal request history.',
                'permissions' => [
                    'dashboard.view',
                    'vehicles.view',
                    'drivers.view',
                    'gate_passes.view', 'gate_passes.create',
                    'movements.view',
                    'goods.view', 'goods.manage',
                    'weighbridge.view', 'weighbridge.operate',
                    'visitors.view', 'visitors.manage',
                ],
            ],
            'report_viewer' => [
                'name' => 'Report Viewer',
                'description' => 'Read-only access to dashboard metrics and authorized operational reports.',
                'permissions' => [
                    'dashboard.view',
                    'movements.view',
                    'reports.view', 'reports.export',
                ],
            ],
        ];

        foreach ($roles as $slug => $config) {
            $role = Role::updateOrCreate(
                ['slug' => $slug],
                [
                    'name' => $config['name'],
                    'description' => $config['description'],
                    'is_system' => true,
                ]
            );

            $ids = array_map(fn (string $p) => $permissionIdsBySlug[$p], $config['permissions']);
            $role->permissions()->sync($ids);
        }
    }
}
