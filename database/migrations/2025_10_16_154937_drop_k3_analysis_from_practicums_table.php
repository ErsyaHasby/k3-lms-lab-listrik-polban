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
        Schema::table('practicums', function (Blueprint $table) {
            if (Schema::hasColumn('practicums', 'k3_analysis')) {
                $table->dropColumn('k3_analysis');
            }
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('practicums', function (Blueprint $table) {
            if (! Schema::hasColumn('practicums', 'k3_analysis')) {
                $table->text('k3_analysis')->nullable()->after('course_id');
            }
        });
    }
};
