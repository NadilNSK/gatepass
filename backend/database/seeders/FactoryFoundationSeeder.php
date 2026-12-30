<?php

namespace Database\Seeders;

use App\Models\Department;
use App\Models\Gate;
use App\Models\GateDevice;
use App\Models\SystemSetting;
use Illuminate\Database\Seeder;

class FactoryFoundationSeeder extends Seeder
{
    public function run(): void
    {
        $departments = [
            ['code' => 'SEC', 'name' => 'Plant Security & Gate Control'],
            ['code' => 'WH', 'name' => 'Warehouse & Logistics'],
            ['code' => 'PROD', 'name' => 'Production Operations'],
            ['code' => 'MAINT', 'name' => 'Plant Maintenance & Engineering'],
            ['code' => 'ADMIN', 'name' => 'Administration & HR'],
            ['code' => 'FIN', 'name' => 'Finance & Procurement'],
        ];

        foreach ($departments as $dept) {
            Department::updateOrCreate(
                ['code' => $dept['code']],
                ['name' => $dept['name'], 'status' => 'active']
            );
        }

        $gates = [
            [
                'code' => 'G-01',
                'name' => 'Main Gate',
                'gate_type' => 'main',
                'direction_mode' => 'bidirectional',
                'barrier_state' => 'locked',
                'status' => 'online',
                'assigned_zone' => 'Main Entrance Plaza',
            ],
            [
                'code' => 'G-02',
                'name' => 'Goods Entrance',
                'gate_type' => 'goods',
                'direction_mode' => 'entry',
                'barrier_state' => 'locked',
                'status' => 'online',
                'assigned_zone' => 'Receiving Bays A-C',
            ],
            [
                'code' => 'G-03',
                'name' => 'Staff Gate',
                'gate_type' => 'staff',
                'direction_mode' => 'bidirectional',
                'barrier_state' => 'locked',
                'status' => 'online',
                'assigned_zone' => 'Staff & Visitor Parking',
            ],
            [
                'code' => 'G-04',
                'name' => 'Dispatch Gate',
                'gate_type' => 'dispatch',
                'direction_mode' => 'exit',
                'barrier_state' => 'locked',
                'status' => 'online',
                'assigned_zone' => 'Dispatch & Weighbridge Yard',
            ],
        ];

        $gatesByCode = [];
        foreach ($gates as $gateData) {
            $gatesByCode[$gateData['code']] = Gate::updateOrCreate(
                ['code' => $gateData['code']],
                $gateData
            );
        }

        $devices = [
            [
                'gate_code' => 'G-01',
                'device_code' => 'CAM-G01-IN',
                'name' => 'Main Gate Entry ANPR Camera',
                'device_type' => 'anpr_camera',
                'protocol' => 'rtsp',
                'endpoint_address' => '192.168.10.21:554',
                'config_json' => ['resolution' => '1920x1080', 'fps' => 25, 'mode' => 'simulator'],
                'health_status' => 'online',
            ],
            [
                'gate_code' => 'G-01',
                'device_code' => 'BAR-G01',
                'name' => 'Main Gate Boom Barrier Controller',
                'device_type' => 'boom_barrier',
                'protocol' => 'modbus_tcp',
                'endpoint_address' => '192.168.10.31:502',
                'config_json' => ['interlock_enabled' => true, 'mode' => 'simulator'],
                'health_status' => 'online',
            ],
            [
                'gate_code' => 'G-01',
                'device_code' => 'SCAN-G01-ID',
                'name' => 'Main Gate NIC / Company ID Scanner',
                'device_type' => 'id_scanner',
                'protocol' => 'usb_sdk',
                'endpoint_address' => 'USB-HID-01',
                'config_json' => ['ocr_languages' => ['en'], 'mode' => 'simulator'],
                'health_status' => 'online',
            ],
            [
                'gate_code' => 'G-02',
                'device_code' => 'CAM-G02-IN',
                'name' => 'Goods Entrance ANPR Camera',
                'device_type' => 'anpr_camera',
                'protocol' => 'onvif',
                'endpoint_address' => '192.168.10.22:554',
                'config_json' => ['resolution' => '1920x1080', 'fps' => 25, 'mode' => 'simulator'],
                'health_status' => 'online',
            ],
            [
                'gate_code' => 'G-02',
                'device_code' => 'BAR-G02',
                'name' => 'Goods Entrance Boom Barrier',
                'device_type' => 'boom_barrier',
                'protocol' => 'modbus_tcp',
                'endpoint_address' => '192.168.10.32:502',
                'config_json' => ['interlock_enabled' => true, 'mode' => 'simulator'],
                'health_status' => 'online',
            ],
            [
                'gate_code' => 'G-03',
                'device_code' => 'CAM-G03-MAIN',
                'name' => 'Staff Gate Monitoring Camera',
                'device_type' => 'cctv_camera',
                'protocol' => 'rtsp',
                'endpoint_address' => '192.168.10.23:554',
                'config_json' => ['resolution' => '1920x1080', 'fps' => 20, 'mode' => 'simulator'],
                'health_status' => 'online',
            ],
            [
                'gate_code' => 'G-04',
                'device_code' => 'CAM-G04-OUT',
                'name' => 'Dispatch Gate Exit ANPR Camera',
                'device_type' => 'anpr_camera',
                'protocol' => 'rtsp',
                'endpoint_address' => '192.168.10.24:554',
                'config_json' => ['resolution' => '1920x1080', 'fps' => 25, 'mode' => 'simulator'],
                'health_status' => 'online',
            ],
            [
                'gate_code' => 'G-04',
                'device_code' => 'WB-01',
                'name' => 'Dispatch Yard Weighbridge WB-01',
                'device_type' => 'weighbridge',
                'protocol' => 'rs232',
                'endpoint_address' => 'COM3@9600',
                'config_json' => ['max_capacity_kg' => 60000, 'mode' => 'simulator'],
                'health_status' => 'calibrated',
            ],
        ];

        foreach ($devices as $device) {
            $gate = $gatesByCode[$device['gate_code']];
            GateDevice::updateOrCreate(
                ['device_code' => $device['device_code']],
                [
                    'gate_id' => $gate->id,
                    'name' => $device['name'],
                    'device_type' => $device['device_type'],
                    'protocol' => $device['protocol'],
                    'endpoint_address' => $device['endpoint_address'],
                    'config_json' => $device['config_json'],
                    'health_status' => $device['health_status'],
                    'last_heartbeat_at' => now(),
                ]
            );
        }

        $settings = [
            ['group' => 'company', 'setting_key' => 'factory_name', 'setting_value' => 'SFGPACS Manufacturing Plant', 'value_type' => 'string'],
            ['group' => 'company', 'setting_key' => 'factory_timezone', 'setting_value' => 'Asia/Colombo', 'value_type' => 'string'],
            ['group' => 'policy', 'setting_key' => 'overstay_hours', 'setting_value' => '4', 'value_type' => 'int'],
            ['group' => 'policy', 'setting_key' => 'weighbridge_variance_pct', 'setting_value' => '1.5', 'value_type' => 'float'],
            ['group' => 'policy', 'setting_key' => 'anpr_confidence_pct', 'setting_value' => '90', 'value_type' => 'float'],
            ['group' => 'policy', 'setting_key' => 'enforce_two_stage_approval', 'setting_value' => 'true', 'value_type' => 'bool'],
            ['group' => 'policy', 'setting_key' => 'document_expiry_warning_days', 'setting_value' => '30', 'value_type' => 'int'],
            ['group' => 'security', 'setting_key' => 'mask_nic_in_general_ui', 'setting_value' => 'true', 'value_type' => 'bool'],
            ['group' => 'security', 'setting_key' => 'require_override_reason', 'setting_value' => 'true', 'value_type' => 'bool'],
            ['group' => 'backup', 'setting_key' => 'backup_schedule_cron', 'setting_value' => '0 2 * * *', 'value_type' => 'string'],
        ];

        foreach ($settings as $setting) {
            SystemSetting::updateOrCreate(
                ['setting_key' => $setting['setting_key']],
                $setting
            );
        }
    }
}
