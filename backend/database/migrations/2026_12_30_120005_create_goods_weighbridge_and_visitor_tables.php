<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('delivery_notes', function (Blueprint $table): void {
            $table->id();
            $table->string('dn_number', 48)->unique();
            $table->string('po_or_so_number', 48)->nullable()->index();
            $table->foreignId('gate_pass_id')->nullable()->constrained('gate_passes')->nullOnDelete();
            $table->foreignId('gate_movement_id')->nullable()->constrained('gate_movements')->nullOnDelete();
            $table->string('direction', 16)->default('incoming')->index();
            $table->foreignId('company_id')->constrained('companies')->restrictOnDelete();
            $table->foreignId('department_id')->constrained('departments')->restrictOnDelete();
            $table->string('seal_number', 64)->nullable();
            $table->string('assigned_bay', 64)->nullable();
            $table->decimal('declared_total_weight_kg', 10, 2)->nullable();
            $table->string('inspection_status', 32)->default('at_main_gate')->index();
            $table->foreignId('verified_by')->nullable()->constrained('users')->nullOnDelete();
            $table->dateTime('verified_at')->nullable();
            $table->foreignId('attachment_media_id')->nullable()->constrained('media_files')->nullOnDelete();
            $table->text('notes')->nullable();
            $table->timestamps();
        });

        Schema::create('goods_items', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('delivery_note_id')->constrained('delivery_notes')->cascadeOnDelete();
            $table->string('item_name', 160);
            $table->text('description')->nullable();
            $table->string('category', 64)->nullable();
            $table->decimal('quantity', 12, 3)->default(0);
            $table->string('unit', 32)->default('units');
            $table->decimal('declared_weight_kg', 10, 2)->nullable();
            $table->decimal('verified_quantity', 12, 3)->nullable();
            $table->text('discrepancy_notes')->nullable();
            $table->timestamps();
        });

        Schema::create('weighbridge_records', function (Blueprint $table): void {
            $table->id();
            $table->string('ticket_number', 40)->unique();
            $table->foreignId('gate_pass_id')->nullable()->constrained('gate_passes')->nullOnDelete();
            $table->foreignId('gate_movement_id')->nullable()->constrained('gate_movements')->nullOnDelete();
            $table->foreignId('delivery_note_id')->nullable()->constrained('delivery_notes')->nullOnDelete();
            $table->foreignId('vehicle_id')->constrained('vehicles')->restrictOnDelete();
            $table->foreignId('device_id')->constrained('gate_devices')->restrictOnDelete();
            $table->foreignId('operator_id')->constrained('users')->restrictOnDelete();
            $table->string('weighing_type', 24)->default('incoming');
            $table->decimal('gross_weight_kg', 10, 2);
            $table->decimal('tare_weight_kg', 10, 2);
            $table->decimal('net_weight_kg', 10, 2);
            $table->decimal('declared_weight_kg', 10, 2)->nullable();
            $table->decimal('variance_percent', 6, 2)->nullable();
            $table->string('status', 24)->default('matched')->index();
            $table->dateTime('weighed_at')->index();
            $table->timestamps();
        });

        Schema::create('visitor_records', function (Blueprint $table): void {
            $table->id();
            $table->string('badge_code', 32)->unique();
            $table->string('full_name', 140);
            $table->text('nic_encrypted');
            $table->char('nic_hash', 64)->index();
            $table->string('nic_masked', 32);
            $table->string('phone', 40)->nullable();
            $table->foreignId('company_id')->nullable()->constrained('companies')->nullOnDelete();
            $table->string('visitor_category', 32)->default('business_guest')->index();
            $table->foreignId('host_user_id')->nullable()->constrained('users')->nullOnDelete();
            $table->string('host_name', 140);
            $table->foreignId('department_id')->constrained('departments')->restrictOnDelete();
            $table->string('vehicle_plate', 32)->nullable();
            $table->foreignId('photo_media_id')->nullable()->constrained('media_files')->nullOnDelete();
            $table->char('qr_token_hash', 64)->nullable()->unique();
            $table->dateTime('expected_arrival_at')->nullable();
            $table->dateTime('check_in_at')->nullable()->index();
            $table->dateTime('check_out_at')->nullable();
            $table->string('status', 24)->default('pre_registered')->index();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('visitor_records');
        Schema::dropIfExists('weighbridge_records');
        Schema::dropIfExists('goods_items');
        Schema::dropIfExists('delivery_notes');
    }
};
