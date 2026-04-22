<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // First, remove duplicate logbooks, keeping only the most recent one
        DB::statement("
            DELETE l1 FROM logbooks l1
            INNER JOIN logbooks l2
            WHERE l1.practicum_id = l2.practicum_id
            AND l1.student_nim = l2.student_nim
            AND l1.id < l2.id
        ");

        // Now add the unique constraint
        Schema::table('logbooks', function (Blueprint $table) {
            // Add unique constraint untuk practicum_id dan student_nim
            // Satu student hanya bisa punya satu logbook per practicum
            $table->unique(['practicum_id', 'student_nim'], 'unique_practicum_student');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('logbooks', function (Blueprint $table) {
            $table->dropUnique('unique_practicum_student');
        });
    }
};
