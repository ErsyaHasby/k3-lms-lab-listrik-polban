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
                'code' => 'LAB001',
                'description' => 'Lab untuk praktikum analisis kimia',
                'capacity' => 30,
                'location' => 'Gedung A Lantai 1'
            ],
            [
                'name' => 'Laboratorium Kimia Organik',
                'code' => 'LAB002',
                'description' => 'Lab untuk praktikum kimia organik',
                'capacity' => 25,
                'location' => 'Gedung A Lantai 2'
            ],
            [
                'name' => 'Laboratorium Kimia Fisik',
                'code' => 'LAB003',
                'description' => 'Lab untuk praktikum kimia fisik',
                'capacity' => 20,
                'location' => 'Gedung B Lantai 1'
            ],
            [
                'name' => 'Laboratorium Biokimia',
                'code' => 'LAB004',
                'description' => 'Lab untuk praktikum biokimia',
                'capacity' => 15,
                'location' => 'Gedung B Lantai 2'
            ],
            [
                'name' => 'Laboratorium Kimia Anorganik',
                'code' => 'LAB005',
                'description' => 'Lab untuk praktikum kimia anorganik',
                'capacity' => 20,
                'location' => 'Gedung C Lantai 1'
            ],
            [
                'name' => 'Laboratorium Instrumentasi',
                'code' => 'LAB006',
                'description' => 'Lab untuk praktikum instrumentasi kimia',
                'capacity' => 10,
                'location' => 'Gedung C Lantai 2'
            ],
        ];

        foreach ($labs as $lab) {
            \App\Models\Lab::create($lab);
        }
    }
}
