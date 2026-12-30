<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('blacklist_records', function (Blueprint $table): void {
            $table->id();
            $table->string('entity_type', 16)->index();
            $table->foreignId('vehicle_id')->nullable()->constrained('vehicles')->nullOnDelete();
            $table->foreignId('driver_id')->nullable()->constrained('drivers')->nullOnDelete();
            $table->string('identifier_snapshot', 64)->index();
            $table->text('reason');
            $table->foreignId('evidence_media_id')->nullable()->constrained('media_files')->nullOnDelete();
            $table->foreignId('added_by')->constrained('users')->restrictOnDelete();
            $table->date('effective_from');
            $table->date('effective_until')->nullable();
            $table->string('status', 24)->default('blocked')->index();
            $table->foreignId('deactivated_by')->nullable()->constrained('users')->nullOnDelete();
            $table->dateTime('deactivated_at')->nullable();
            $table->text('deactivation_reason')->nullable();
            $table->timestamps();
        });

        Schema::create('security_alerts', function (Blueprint $table): void {
            $table->id();
            $table->string('alert_code', 32)->unique();
            $table->string('alert_type', 32)->index();
            $table->string('severity', 16);
            $table->foreignId('gate_id')->nullable()->constrained('gates')->nullOnDelete();
            $table->foreignId('device_id')->nullable()->constrained('gate_devices')->nullOnDelete();
            $table->foreignId('vehicle_id')->nullable()->constrained('vehicles')->nullOnDelete();
            $table->foreignId('driver_id')->nullable()->constrained('drivers')->nullOnDelete();
            $table->foreignId('gate_pass_id')->nullable()->constrained('gate_passes')->nullOnDelete();
            $table->foreignId('gate_movement_id')->nullable()->constrained('gate_movements')->nullOnDelete();
            $table->foreignId('weighbridge_record_id')->nullable()->constrained('weighbridge_records')->nullOnDelete();
            $table->string('title', 180);
            $table->text('description');
            $table->string('status', 24)->default('active');
            $table->foreignId('acknowledged_by')->nullable()->constrained('users')->nullOnDelete();
            $table->dateTime('acknowledged_at')->nullable();
            $table->text('investigation_notes')->nullable();
            $table->foreignId('resolved_by')->nullable()->constrained('users')->nullOnDelete();
            $table->dateTime('resolved_at')->nullable();
            $table->text('resolution_notes')->nullable();
            $table->timestamps();

            $table->index(['status', 'severity', 'created_at']);
        });

        Schema::create('notifications', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->cascadeOnDelete();
            $table->string('type', 64)->index();
            $table->string('title', 180);
            $table->text('message');
            $table->string('severity', 16)->default('info');
            $table->string('reference_type', 64)->nullable();
            $table->unsignedBigInteger('reference_id')->nullable();
            $table->dateTime('read_at')->nullable()->index();
            $table->timestamp('created_at')->useCurrent();
        });

        // Append-only immutable audit log table (application services only execute INSERT).
        Schema::create('audit_logs', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('actor_user_id')->nullable()->constrained('users')->nullOnDelete();
            $table->string('actor_name_snapshot', 140);
            $table->string('actor_role_snapshot', 64);
            $table->string('module', 48);
            $table->string('action', 64)->index();
            $table->string('entity_type', 64)->nullable();
            $table->unsignedBigInteger('entity_id')->nullable();
            $table->string('summary', 255);
            $table->json('old_values_json')->nullable();
            $table->json('new_values_json')->nullable();
            $table->string('workstation_ip', 45)->nullable();
            $table->string('user_agent', 255)->nullable();
            $table->timestamp('created_at')->useCurrent();

            $table->index(['module', 'created_at']);
        });

        Schema::create('system_settings', function (Blueprint $table): void {
            $table->id();
            $table->string('group', 32)->index();
            $table->string('setting_key', 96)->unique();
            $table->text('setting_value')->nullable();
            $table->string('value_type', 16)->default('string');
            $table->foreignId('updated_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('system_settings');
        Schema::dropIfExists('audit_logs');
        Schema::dropIfExists('notifications');
        Schema::dropIfExists('security_alerts');
        Schema::dropIfExists('blacklist_records');
    }
};
