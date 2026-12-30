<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('vehicles', function (Blueprint $table): void {
            $table->id();
            $table->string('plate_number', 32)->unique();
            $table->string('ownership_type', 24)->default('external')->index();
            $table->string('category', 32)->index();
            $table->string('make', 80)->nullable();
            $table->string('model', 80)->nullable();
            $table->string('color', 40)->nullable();
            $table->foreignId('company_id')->nullable()->constrained('companies')->nullOnDelete();
            $table->foreignId('department_id')->nullable()->constrained('departments')->nullOnDelete();
            $table->decimal('tare_weight_kg', 10, 2)->nullable();
            $table->string('compliance_status', 24)->default('compliant')->index();
            $table->boolean('is_blacklisted')->default(false)->index();
            $table->timestamps();
            $table->softDeletes();
        });

        Schema::create('drivers', function (Blueprint $table): void {
            $table->id();
            $table->string('full_name', 140);
            $table->text('nic_encrypted');
            $table->char('nic_hash', 64)->unique();
            $table->string('nic_masked', 32)->index();
            $table->string('company_id_number', 64)->nullable();
            $table->string('driver_type', 24)->default('external')->index();
            $table->foreignId('company_id')->nullable()->constrained('companies')->nullOnDelete();
            $table->string('phone', 40)->nullable();
            $table->string('licence_number', 64)->unique();
            $table->date('licence_expiry_date')->index();
            $table->foreignId('photo_media_id')->nullable()->constrained('media_files')->nullOnDelete();
            $table->string('status', 24)->default('verified')->index();
            $table->boolean('is_blacklisted')->default(false)->index();
            $table->timestamps();
            $table->softDeletes();
        });

        Schema::create('driver_vehicle', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('driver_id')->constrained('drivers')->cascadeOnDelete();
            $table->foreignId('vehicle_id')->constrained('vehicles')->cascadeOnDelete();
            $table->boolean('is_primary')->default(false);
            $table->timestamp('assigned_at')->useCurrent();
            $table->timestamp('unassigned_at')->nullable();
            $table->unique(['driver_id', 'vehicle_id']);
        });

        Schema::create('vehicle_documents', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('vehicle_id')->constrained('vehicles')->cascadeOnDelete();
            $table->string('document_type', 32)->index();
            $table->string('document_number', 80)->nullable();
            $table->date('issue_date')->nullable();
            $table->date('expiry_date')->nullable()->index();
            $table->foreignId('media_file_id')->nullable()->constrained('media_files')->nullOnDelete();
            $table->string('verification_status', 24)->default('pending')->index();
            $table->foreignId('verified_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
        });

        Schema::create('driver_documents', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('driver_id')->constrained('drivers')->cascadeOnDelete();
            $table->string('document_type', 32)->index();
            $table->string('document_number_masked', 64)->nullable();
            $table->date('issue_date')->nullable();
            $table->date('expiry_date')->nullable()->index();
            $table->foreignId('media_file_id')->nullable()->constrained('media_files')->nullOnDelete();
            $table->string('verification_status', 24)->default('pending')->index();
            $table->foreignId('verified_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('driver_documents');
        Schema::dropIfExists('vehicle_documents');
        Schema::dropIfExists('driver_vehicle');
        Schema::dropIfExists('drivers');
        Schema::dropIfExists('vehicles');
    }
};
