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
    Schema::create('practicum_instruction', function (Blueprint $table) {
        $table->foreignId('practicum_id')->constrained()->cascadeOnDelete();
        $table->foreignId('master_instruction_id')->constrained()->cascadeOnDelete();
        $table->integer('step_number'); // Kolom tambahan untuk urutan
        $table->primary(['practicum_id', 'master_instruction_id']);
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('practicum_instruction');
    }
};
