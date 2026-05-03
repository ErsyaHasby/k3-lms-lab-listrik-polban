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
        Schema::create('practicum_component', function (Blueprint $table) {
            $table->id();
            $table->foreignId('practicum_id')->constrained()->onDelete('cascade');
            $table->foreignId('component_id')->references('id')->on('master_components')->onDelete('cascade');
            $table->integer('quantity')->default(1);
            $table->string('unit')->default('pcs');
            $table->boolean('required')->default(true);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('practicum_component');
    }
};
