<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Strict Proposal Section 16.1 separation: observations (vehicle_detections, number_plate_scans)
        // are stored separately from officer-authorized movements (gate_movements).
        Schema::create('vehicle_detections', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('gate_id')->constrained('gates')->cascadeOnDelete();
            $table->foreignId('device_id')->constrained('gate_devices')->cascadeOnDelete();
            $table->dateTime('detected_at');
            $table->string('ai_vehicle_category', 48)->nullable();
            $table->decimal('classification_confidence', 5, 2)->nullable();
            $table->foreignId('matched_vehicle_id')->nullable()->constrained('vehicles')->nullOnDelete();
            $table->foreignId('snapshot_media_id')->nullable()->constrained('media_files')->nullOnDelete();
            $table->string('status', 24)->default('new')->index();
            $table->timestamps();

            $table->index(['gate_id', 'detected_at']);
        });

        Schema::create('number_plate_scans', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('vehicle_detection_id')->constrained('vehicle_detections')->cascadeOnDelete();
            $table->foreignId('gate_id')->constrained('gates')->cascadeOnDelete();
            $table->foreignId('device_id')->constrained('gate_devices')->cascadeOnDelete();
            $table->string('raw_plate_text', 48);
            $table->string('normalized_plate', 32);
            $table->decimal('confidence_score', 5, 2)->default(0);
            $table->boolean('is_low_confidence')->default(false)->index();
            $table->foreignId('plate_crop_media_id')->nullable()->constrained('media_files')->nullOnDelete();
            $table->dateTime('scanned_at');
            $table->timestamps();

            $table->index(['normalized_plate', 'scanned_at']);
        });

        Schema::create('gate_movements', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('gate_pass_id')->nullable()->constrained('gate_passes')->nullOnDelete();
            $table->foreignId('vehicle_id')->constrained('vehicles')->restrictOnDelete();
            $table->foreignId('driver_id')->constrained('drivers')->restrictOnDelete();
            $table->foreignId('entry_gate_id')->constrained('gates')->restrictOnDelete();
            $table->foreignId('exit_gate_id')->nullable()->constrained('gates')->nullOnDelete();
            $table->foreignId('entry_detection_id')->nullable()->constrained('vehicle_detections')->nullOnDelete();
            $table->foreignId('exit_detection_id')->nullable()->constrained('vehicle_detections')->nullOnDelete();
            $table->foreignId('entry_verified_by')->constrained('users')->restrictOnDelete();
            $table->foreignId('exit_verified_by')->nullable()->constrained('users')->nullOnDelete();
            $table->string('assigned_zone', 80)->nullable();
            $table->dateTime('entry_time')->index();
            $table->dateTime('expected_exit_time')->nullable();
            $table->dateTime('exit_time')->nullable()->index();
            $table->string('status', 32)->default('inside');
            $table->boolean('is_overstay')->default(false)->index();
            $table->text('notes')->nullable();
            $table->timestamps();

            $table->index(['status', 'entry_time']);
            $table->index(['vehicle_id', 'exit_time']);
        });

        Schema::create('security_verifications', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('gate_movement_id')->nullable()->constrained('gate_movements')->nullOnDelete();
            $table->foreignId('gate_pass_id')->nullable()->constrained('gate_passes')->nullOnDelete();
            $table->foreignId('gate_id')->constrained('gates')->restrictOnDelete();
            $table->string('verification_type', 16);
            $table->foreignId('officer_id')->constrained('users')->restrictOnDelete();
            $table->boolean('check_vehicle_reg')->default(false);
            $table->boolean('check_driver_identity')->default(false);
            $table->boolean('check_licence_valid')->default(false);
            $table->boolean('check_pass_valid')->default(false);
            $table->boolean('check_manager_approval')->default(false);
            $table->boolean('check_not_blacklisted')->default(false);
            $table->boolean('check_supporting_docs')->default(false);
            $table->string('decision', 24)->index();
            $table->text('rejection_or_override_reason')->nullable();
            $table->dateTime('verified_at')->index();
            $table->timestamps();
        });

        Schema::create('driver_identifications', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('gate_movement_id')->nullable()->constrained('gate_movements')->nullOnDelete();
            $table->foreignId('gate_id')->constrained('gates')->restrictOnDelete();
            $table->foreignId('device_id')->nullable()->constrained('gate_devices')->nullOnDelete();
            $table->foreignId('driver_id')->nullable()->constrained('drivers')->nullOnDelete();
            $table->string('id_type', 24);
            $table->text('ocr_extracted_json')->nullable();
            $table->decimal('ocr_confidence', 5, 2)->nullable();
            $table->string('match_status', 24)->index();
            $table->foreignId('scan_media_id')->nullable()->constrained('media_files')->nullOnDelete();
            $table->foreignId('live_photo_media_id')->nullable()->constrained('media_files')->nullOnDelete();
            $table->dateTime('scanned_at')->index();
            $table->timestamps();
        });

        Schema::create('barrier_events', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('gate_id')->constrained('gates')->restrictOnDelete();
            $table->foreignId('device_id')->constrained('gate_devices')->restrictOnDelete();
            $table->foreignId('gate_movement_id')->nullable()->constrained('gate_movements')->nullOnDelete();
            $table->foreignId('security_verification_id')->nullable()->constrained('security_verifications')->nullOnDelete();
            $table->foreignId('triggered_by')->nullable()->constrained('users')->nullOnDelete();
            $table->string('command_type', 32)->index();
            $table->string('previous_state', 24);
            $table->string('new_state', 24);
            $table->text('reason')->nullable();
            $table->boolean('acknowledged_by_hardware')->default(false);
            $table->dateTime('occurred_at')->index();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('barrier_events');
        Schema::dropIfExists('driver_identifications');
        Schema::dropIfExists('security_verifications');
        Schema::dropIfExists('gate_movements');
        Schema::dropIfExists('number_plate_scans');
        Schema::dropIfExists('vehicle_detections');
    }
};
