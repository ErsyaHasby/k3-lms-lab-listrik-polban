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
        Schema::create('master_hazard_analyses', function (Blueprint $table) {
            $table->id();
            $table->string('potensi_bahaya');
            $table->string('severity', 50)->default('');
            $table->string('frequensi', 50)->default('');
            $table->text('mitigasi');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('master_hazard_analyses');
    }
};
