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
            $table->string('potensi_bahaya'); // Potensi bahaya (sebagai title)
            $table->integer('frequensi'); // 1-5 (1:sangat jarang, 2:jarang, 3:kadang-kadang, 4:sering, 5:sangat sering)
            $table->integer('severity'); // 1-5 (1:Sangat ringan, 2: Ringan, 3: sedang, 4: berat, 5: sangat berat)
            $table->text('mitigasi'); // Langkah mitigasi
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
