<?php

namespace Tests\Feature;

use App\Models\Department;
use App\Models\Gate;
use App\Models\GateDevice;
use App\Models\Role;
use App\Models\SystemSetting;
use App\Models\User;
use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Schema;
use Tests\TestCase;

class DatabaseSchemaTest extends TestCase
{
    use RefreshDatabase;

    private const CORE_TABLES = [
        'users',
        'roles',
        'permissions',
        'role_permission',
        'departments',
        'companies',
        'vehicles',
        'drivers',
        'driver_vehicle',
        'vehicle_documents',
        'driver_documents',
        'gates',
        'gate_devices',
        'gate_passes',
        'gate_pass_items',
        'approvals',
        'gate_movements',
        'security_verifications',
        'vehicle_detections',
        'number_plate_scans',
        'driver_identifications',
        'media_files',
        'delivery_notes',
        'goods_items',
        'weighbridge_records',
        'blacklist_records',
        'security_alerts',
        'notifications',
        'audit_logs',
        'system_settings',
        'barrier_events',
        'visitor_records',
    ];

    public function test_all_31_core_tables_and_role_permission_pivot_exist(): void
    {
        foreach (self::CORE_TABLES as $table) {
            $this->assertTrue(
                Schema::hasTable($table),
                "Expected SFGPACS table [{$table}] to exist in MySQL schema."
            );
        }

        // Verify strict Proposal Section 16.1 separation columns
        $this->assertTrue(Schema::hasColumns('vehicle_detections', ['gate_id', 'device_id', 'ai_vehicle_category']));
        $this->assertTrue(Schema::hasColumns('gate_movements', ['vehicle_id', 'entry_verified_by', 'entry_time', 'exit_time']));
        $this->assertTrue(Schema::hasColumns('drivers', ['nic_encrypted', 'nic_hash', 'nic_masked']));
        $this->assertTrue(Schema::hasColumns('security_verifications', [
            'check_vehicle_reg',
            'check_driver_identity',
            'check_licence_valid',
            'check_pass_valid',
            'check_manager_approval',
            'check_not_blacklisted',
            'check_supporting_docs',
        ]));
    }

    public function test_foundation_seeders_are_idempotent_and_enforce_role_boundaries(): void
    {
        $this->seed(DatabaseSeeder::class);
        $this->seed(DatabaseSeeder::class);

        $this->assertSame(6, Role::count());
        $this->assertSame(6, Department::count());
        $this->assertSame(4, Gate::count());
        $this->assertGreaterThanOrEqual(8, GateDevice::count());
        $this->assertSame('4', SystemSetting::where('setting_key', 'overstay_hours')->value('setting_value'));
        $this->assertSame('true', SystemSetting::where('setting_key', 'enforce_two_stage_approval')->value('setting_value'));

        $manager = User::where('email', 'manager@factory.local')->firstOrFail();
        $officer = User::where('email', 'officer@factory.local')->firstOrFail();
        $staff = User::where('email', 'staff@factory.local')->firstOrFail();
        $viewer = User::where('email', 'viewer@factory.local')->firstOrFail();

        // Two-stage separation of duties checks
        $this->assertTrue($manager->hasPermission('approvals.decide'));
        $this->assertFalse($manager->hasPermission('gate_operations.barrier'));

        $this->assertTrue($officer->hasPermission('gate_operations.verify'));
        $this->assertTrue($officer->hasPermission('gate_operations.barrier'));
        $this->assertFalse($officer->hasPermission('approvals.decide'));

        $this->assertTrue($staff->hasPermission('gate_passes.create'));
        $this->assertFalse($staff->hasPermission('approvals.decide'));

        $this->assertTrue($viewer->hasPermission('reports.view'));
        $this->assertFalse($viewer->hasPermission('vehicles.manage'));
    }
}
