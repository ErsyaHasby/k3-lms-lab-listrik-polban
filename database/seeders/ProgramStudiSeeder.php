<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class ProgramStudiSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        \App\Models\ProgramStudi::updateOrCreate(
            ['identifier' => '21'],
            ['name' => 'D3 - Teknik Listrik']
        );

        \App\Models\ProgramStudi::updateOrCreate(
            ['identifier' => '64'],
            ['name' => 'D4 - Teknik Otomasi Industri']
        );
    }
}
