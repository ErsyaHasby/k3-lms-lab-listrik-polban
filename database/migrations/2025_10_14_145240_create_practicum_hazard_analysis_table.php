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
        Schema::create('practicum_hazard_analysis', function (Blueprint $table) {
            $table->foreignId('practicum_id')->constrained()->cascadeOnDelete();
            $table->foreignId('master_hazard_analysis_id')->constrained()->cascadeOnDelete();
            $table->primary(['practicum_id', 'master_hazard_analysis_id']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('practicum_hazard_analysis');
    }
};
