<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('roles', function (Blueprint $table): void {
            $table->id();
            $table->string('name', 100)->unique();
            $table->string('slug', 64)->unique();
            $table->string('description', 255)->nullable();
            $table->boolean('is_system')->default(true);
            $table->timestamps();
        });

        Schema::create('permissions', function (Blueprint $table): void {
            $table->id();
            $table->string('name', 120)->unique();
            $table->string('slug', 100)->unique();
            $table->string('module', 64)->index();
            $table->string('description', 255)->nullable();
            $table->timestamps();
        });

        Schema::create('role_permission', function (Blueprint $table): void {
            $table->foreignId('role_id')->constrained('roles')->cascadeOnDelete();
            $table->foreignId('permission_id')->constrained('permissions')->cascadeOnDelete();
            $table->primary(['role_id', 'permission_id']);
        });

        Schema::create('departments', function (Blueprint $table): void {
            $table->id();
            $table->string('code', 32)->unique();
            $table->string('name', 120);
            $table->foreignId('manager_user_id')->nullable()->constrained('users')->nullOnDelete();
            $table->string('status', 32)->default('active')->index();
            $table->timestamps();
        });

        Schema::create('companies', function (Blueprint $table): void {
            $table->id();
            $table->string('name', 160);
            $table->string('registration_no', 80)->nullable();
            $table->string('type', 32)->default('supplier')->index();
            $table->string('contact_person', 120)->nullable();
            $table->string('phone', 40)->nullable();
            $table->string('email', 160)->nullable();
            $table->text('address')->nullable();
            $table->string('agreement_status', 32)->default('approved')->index();
            $table->timestamps();
        });

        Schema::create('gates', function (Blueprint $table): void {
            $table->id();
            $table->string('code', 24)->unique();
            $table->string('name', 120);
            $table->string('gate_type', 32)->default('main');
            $table->string('direction_mode', 24)->default('bidirectional');
            $table->string('barrier_state', 24)->default('locked');
            $table->string('status', 24)->default('online')->index();
            $table->string('assigned_zone', 80)->nullable();
            $table->timestamps();
        });

        Schema::create('gate_devices', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('gate_id')->constrained('gates')->cascadeOnDelete();
            $table->string('device_code', 48)->unique();
            $table->string('name', 120);
            $table->string('device_type', 32)->index();
            $table->string('protocol', 32);
            $table->string('endpoint_address', 160)->nullable();
            $table->json('config_json')->nullable();
            $table->string('health_status', 24)->default('online')->index();
            $table->timestamp('last_heartbeat_at')->nullable();
            $table->timestamps();
        });

        Schema::create('media_files', function (Blueprint $table): void {
            $table->id();
            $table->uuid('uuid')->unique();
            $table->string('disk', 40)->default('private_local');
            $table->string('storage_path', 255);
            $table->string('original_filename', 255);
            $table->string('mime_type', 120);
            $table->unsignedBigInteger('size_bytes')->default(0);
            $table->char('sha256_checksum', 64)->nullable();
            $table->string('category', 48)->index();
            $table->foreignId('uploaded_by')->nullable()->constrained('users')->nullOnDelete();
            $table->date('retention_until')->nullable()->index();
            $table->timestamps();
        });

        Schema::table('users', function (Blueprint $table): void {
            $table->string('employee_id', 32)->nullable()->unique()->after('id');
            $table->foreignId('role_id')->nullable()->after('password')->constrained('roles')->nullOnDelete();
            $table->foreignId('department_id')->nullable()->after('role_id')->constrained('departments')->nullOnDelete();
            $table->foreignId('assigned_gate_id')->nullable()->after('department_id')->constrained('gates')->nullOnDelete();
            $table->string('phone', 40)->nullable()->after('assigned_gate_id');
            $table->foreignId('avatar_media_id')->nullable()->after('phone')->constrained('media_files')->nullOnDelete();
            $table->string('status', 24)->default('active')->index()->after('avatar_media_id');
            $table->timestamp('last_login_at')->nullable()->after('status');
            $table->string('last_login_ip', 45)->nullable()->after('last_login_at');
            $table->softDeletes();
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table): void {
            $table->dropConstrainedForeignId('avatar_media_id');
            $table->dropConstrainedForeignId('assigned_gate_id');
            $table->dropConstrainedForeignId('department_id');
            $table->dropConstrainedForeignId('role_id');
            $table->dropColumn([
                'employee_id',
                'phone',
                'status',
                'last_login_at',
                'last_login_ip',
                'deleted_at',
            ]);
        });

        Schema::dropIfExists('media_files');
        Schema::dropIfExists('gate_devices');
        Schema::dropIfExists('gates');
        Schema::dropIfExists('companies');
        Schema::dropIfExists('departments');
        Schema::dropIfExists('role_permission');
        Schema::dropIfExists('permissions');
        Schema::dropIfExists('roles');
    }
};
