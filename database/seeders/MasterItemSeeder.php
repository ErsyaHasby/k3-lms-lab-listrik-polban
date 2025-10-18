<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class MasterItemSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $items = [
            // Alat Laboratorium Kimia
            ['name' => 'Gelas Beaker 250ml', 'description' => 'Gelas beaker untuk mencampur dan memanaskan larutan'],
            ['name' => 'Gelas Beaker 500ml', 'description' => 'Gelas beaker ukuran besar untuk volume larutan yang lebih banyak'],
            ['name' => 'Erlenmeyer 250ml', 'description' => 'Labu erlenmeyer untuk titrasi dan fermentasi'],
            ['name' => 'Labu Ukur 100ml', 'description' => 'Labu ukur untuk membuat larutan dengan konsentrasi tepat'],
            ['name' => 'Pipet Volume 10ml', 'description' => 'Pipet volume untuk mengambil larutan dengan volume akurat'],
            ['name' => 'Pipet Tetes', 'description' => 'Pipet tetes untuk menambahkan larutan sedikit demi sedikit'],
            ['name' => 'Buret 50ml', 'description' => 'Buret untuk titrasi dengan presisi tinggi'],
            ['name' => 'Gelas Ukur 100ml', 'description' => 'Gelas ukur untuk mengukur volume larutan'],
            ['name' => 'Corong Kaca', 'description' => 'Corong untuk menyaring dan menuang larutan'],
            ['name' => 'Kaca Arloji', 'description' => 'Kaca arloji untuk menimbang dan menutup wadah'],
            
            // Alat Pemanas
            ['name' => 'Bunsen Burner', 'description' => 'Pembakar bunsen untuk memanaskan larutan'],
            ['name' => 'Hot Plate', 'description' => 'Hot plate listrik untuk pemanasan yang terkontrol'],
            ['name' => 'Water Bath', 'description' => 'Water bath untuk pemanasan pada suhu konstan'],
            ['name' => 'Oven Laboratorium', 'description' => 'Oven untuk pengeringan dan sterilisasi'],
            
            // Alat Ukur
            ['name' => 'Neraca Analitik', 'description' => 'Neraca analitik untuk menimbang dengan presisi tinggi'],
            ['name' => 'pH Meter', 'description' => 'pH meter digital untuk mengukur keasaman larutan'],
            ['name' => 'Termometer', 'description' => 'Termometer untuk mengukur suhu'],
            ['name' => 'Refraktometer', 'description' => 'Refraktometer untuk mengukur indeks bias'],
            
            // Bahan Kimia
            ['name' => 'Asam Klorida (HCl)', 'description' => 'Asam kuat untuk analisis kimia'],
            ['name' => 'Natrium Hidroksida (NaOH)', 'description' => 'Basa kuat untuk titrasi dan analisis'],
        ];

        foreach ($items as $item) {
            \App\Models\MasterItem::create($item);
        }
    }
}
