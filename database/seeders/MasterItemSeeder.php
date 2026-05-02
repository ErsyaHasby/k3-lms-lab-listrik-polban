<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class MasterItemSeeder extends Seeder
{
    public function run(): void
    {
        $items = [
            ['name' => 'Clamp Ammeter', 'description' => 'Arus hingga 1000 A AC/DC, tegangan hingga 600 V, fitur True RMS'],
            ['name' => 'Multi Tester Digital', 'description' => 'Tegangan AC/DC hingga 1000 V, arus hingga 10 A, resistansi hingga MΩ, auto range'],
            ['name' => 'Test Pen', 'description' => 'Deteksi tegangan 100–500 V AC'],
            ['name' => 'Obeng (+/-)', 'description' => 'Bahan baja, isolasi hingga 1000 V'],
            ['name' => 'Tang Kombinasi', 'description' => 'Panjang 6–8 inci, bahan baja'],
            ['name' => 'Crimping Tool', 'description' => 'Untuk kabel 1.5–10 mm², bahan baja'],
            ['name' => 'Insulation Tester (Megger)', 'description' => 'Tegangan AC/DC hingga 1000 V, arus hingga 10 A, resistansi hingga MΩ, auto range'],
            ['name' => 'Ground Tester', 'description' => 'Arus hingga 1000 A'],
            ['name' => 'Tang Kupas', 'description' => 'Kapasitas 0.5–6 mm²'],
            ['name' => 'Tang Potong', 'description' => 'Bahan baja, panjang ±6 inci'],
            ['name' => 'Wattmeter / Power Meter', 'description' => 'Pengukuran daya hingga kW'],
            ['name' => 'Power Analyzer', 'description' => 'Analisis harmonik, faktor daya, dan kualitas daya listrik'],
            ['name' => 'Insulation Tester (HV Megger)', 'description' => 'Tegangan uji hingga 5 kV, resistansi isolasi hingga GΩ'],
            ['name' => 'Hot Stick', 'description' => 'Tongkat isolasi untuk tegangan hingga ≥20 kV'],
            ['name' => 'Multi Tester Analog', 'description' => 'Pengukuran tegangan AC/DC hingga 1000 V, arus hingga 10 A, resistansi hingga MΩ, display jarum analog (skala)'],
            ['name' => 'Metrel', 'description' => 'Alat uji instalasi listrik multifungsi (tegangan, resistansi isolasi, grounding, impedansi loop), standar IEC 61557, display digital'],
            ['name' => 'Tang Lancip', 'description' => 'Panjang 6–8 inci, ujung runcing panjang, bahan baja'],
        ];

        foreach ($items as $item) {
            \App\Models\MasterItem::create($item);
        }
    }
}
