<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            if (!Schema::hasColumn('users', 'role')) {
                $table->string('role')->default('student')->after('email'); // admin, student, lecturer
            }
            if (!Schema::hasColumn('users', 'nim_nip')) {
                $table->string('nim_nip')->nullable()->unique()->after('role');
            }
            if (!Schema::hasColumn('users', 'angkatan')) {
                $table->string('angkatan', 4)->nullable()->after('nim_nip');
            }
            if (!Schema::hasColumn('users', 'program_studi_id')) {
                $table->foreignId('program_studi_id')->nullable()->after('angkatan')->constrained('program_studis')->nullOnDelete();
            }
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            //
        });
    }
};
