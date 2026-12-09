<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('logbooks', function (Blueprint $table) {
            if (!Schema::hasColumn('logbooks', 'status')) {
                $table->string('status')->default('draft')->after('keterangan_komponen');
            }
            if (!Schema::hasColumn('logbooks', 'score')) {
                $table->unsignedInteger('score')->nullable()->after('status');
            }
            if (!Schema::hasColumn('logbooks', 'lecturer_notes')) {
                $table->text('lecturer_notes')->nullable()->after('score');
            }
            if (!Schema::hasColumn('logbooks', 'submitted_at')) {
                $table->timestamp('submitted_at')->nullable()->after('lecturer_notes');
            }
            if (!Schema::hasColumn('logbooks', 'graded_at')) {
                $table->timestamp('graded_at')->nullable()->after('submitted_at');
            }
        });
    }

    public function down(): void
    {
        Schema::table('logbooks', function (Blueprint $table) {
            $table->dropColumn(['status', 'score', 'lecturer_notes', 'submitted_at', 'graded_at']);
        });
    }
};
