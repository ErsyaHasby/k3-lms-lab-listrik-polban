<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class LabSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $labs = [
            [
                'name' => 'Laboratorium Kimia Analitik',
                'code' => 'LAB-001',
                'description' => 'Laboratorium untuk praktikum kimia analitik dengan peralatan titrasi dan spektrofotometri',
                'capacity' => 24,
                'location' => 'Gedung A Lantai 2'
            ],
            [
                'name' => 'Laboratorium Kimia Organik',
                'code' => 'LAB-002',
                'description' => 'Laboratorium untuk sintesis dan analisis senyawa organik dengan fume hood',
                'capacity' => 20,
                'location' => 'Gedung A Lantai 2'
            ],
            [
                'name' => 'Laboratorium Kimia Fisik',
                'code' => 'LAB-003',
                'description' => 'Laboratorium untuk eksperimen kimia fisik dengan peralatan pengukuran suhu dan tekanan',
                'capacity' => 16,
                'location' => 'Gedung B Lantai 1'
            ],
            [
                'name' => 'Laboratorium Biokimia',
                'code' => 'LAB-004',
                'description' => 'Laboratorium untuk analisis biokimia dengan peralatan spektrofotometri UV-Vis',
                'capacity' => 18,
                'location' => 'Gedung B Lantai 2'
            ],
            [
                'name' => 'Laboratorium Instrumentasi',
                'code' => 'LAB-005',
                'description' => 'Laboratorium untuk analisis menggunakan instrumen canggih seperti HPLC dan GC-MS',
                'capacity' => 12,
                'location' => 'Gedung C Lantai 1'
            ],
        ];

        foreach ($labs as $lab) {
            \App\Models\Lab::create($lab);
        }
    }
}
