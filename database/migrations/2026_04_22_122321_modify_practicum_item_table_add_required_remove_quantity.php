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
        Schema::table('practicum_item', function (Blueprint $table) {
            $table->dropColumn('quantity');
            $table->boolean('required')->default(false)->after('master_item_id');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('practicum_item', function (Blueprint $table) {
            $table->dropColumn('required');
            $table->integer('quantity')->after('master_item_id');
        });
    }
};
