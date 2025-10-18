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
    Schema::create('practicum_item', function (Blueprint $table) {
        $table->foreignId('practicum_id')->constrained()->cascadeOnDelete();
        $table->foreignId('master_item_id')->constrained()->cascadeOnDelete();
        $table->integer('quantity');
        $table->text('specifications')->nullable();
        $table->primary(['practicum_id', 'master_item_id']);
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('practicum_item');
    }
};
