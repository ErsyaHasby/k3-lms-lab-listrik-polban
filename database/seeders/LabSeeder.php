<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class LabSeeder extends Seeder
{
    public function run(): void
    {
        $labs = [
            [
                'name' => 'Laboratorium Instalasi Listrik',
                'code' => 'LAB-001',
                'description' => 'Laboratorium untuk praktikum instalasi listrik tenaga, penerangan, industri, proteksi tegangan rendah, dan teknik perawatan & perbaikan',
                'capacity' => 24,
                'location' => 'Gedung A Lantai 2',
            ],
            [
                'name' => 'Laboratorium Sistem Distribusi Tenaga Listrik',
                'code' => 'LAB-002',
                'description' => 'Laboratorium untuk praktikum pengukuran sistem tenaga, instalasi tegangan menengah, dan pemrograman web',
                'capacity' => 20,
                'location' => 'Gedung A Lantai 2',
            ],
        ];

        foreach ($labs as $lab) {
            \App\Models\Lab::create($lab);
        }
    }
}
