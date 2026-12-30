<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('gate_passes', function (Blueprint $table): void {
            $table->id();
            $table->string('pass_code', 32)->unique();
            $table->string('pass_type', 32)->index();
            $table->string('direction', 24)->default('incoming');
            $table->foreignId('vehicle_id')->constrained('vehicles')->restrictOnDelete();
            $table->foreignId('driver_id')->constrained('drivers')->restrictOnDelete();
            $table->foreignId('department_id')->constrained('departments')->restrictOnDelete();
            $table->foreignId('requested_by')->constrained('users')->restrictOnDelete();
            $table->text('purpose');
            $table->boolean('is_urgent')->default(false)->index();
            $table->boolean('single_use')->default(true);
            $table->dateTime('valid_from');
            $table->dateTime('valid_until')->index();
            $table->char('qr_token_hash', 64)->nullable()->unique();
            $table->dateTime('qr_issued_at')->nullable();
            $table->dateTime('qr_used_at')->nullable();
            $table->string('status', 32)->default('pending_approval');
            $table->unsignedInteger('expected_duration_minutes')->nullable();
            $table->timestamps();

            $table->index(['status', 'valid_until']);
        });

        Schema::create('gate_pass_items', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('gate_pass_id')->constrained('gate_passes')->cascadeOnDelete();
            $table->string('item_description', 255);
            $table->decimal('quantity', 12, 3)->default(1);
            $table->string('unit', 32)->default('units');
            $table->decimal('declared_weight_kg', 10, 2)->nullable();
            $table->string('reference_code', 64)->nullable();
            $table->timestamps();
        });

        Schema::create('approvals', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('gate_pass_id')->constrained('gate_passes')->cascadeOnDelete();
            $table->foreignId('approver_id')->constrained('users')->restrictOnDelete();
            $table->string('stage', 32)->default('department_manager');
            $table->string('decision', 24)->default('pending')->index();
            $table->text('comments')->nullable();
            $table->dateTime('decided_at')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('approvals');
        Schema::dropIfExists('gate_pass_items');
        Schema::dropIfExists('gate_passes');
    }
};
