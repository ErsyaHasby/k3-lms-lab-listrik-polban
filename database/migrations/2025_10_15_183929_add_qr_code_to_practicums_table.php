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
            // after title if k3_analysis no longer exists
            if (Schema::hasColumn('practicums', 'k3_analysis')) {
                $table->string('qr_code')->nullable()->after('k3_analysis');
            } else {
                $table->string('qr_code')->nullable()->after('course_id');
            }
            $table->string('qr_url')->nullable()->after('qr_code');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('practicums', function (Blueprint $table) {
            $table->dropColumn(['qr_code', 'qr_url']);
        });
    }
};
