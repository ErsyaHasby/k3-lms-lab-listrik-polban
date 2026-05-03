<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class CourseSeeder extends Seeder
{
    public function run(): void
    {
        $courses = [
            // Lab 1 - Laboratorium Instalasi Listrik
            ['lab_id' => 1, 'name' => 'Praktikum Instalasi Listrik Tenaga', 'code' => 'ILT-301', 'description' => 'Praktikum yang mempelajari pemasangan instalasi listrik tenaga termasuk tracing kabel, pemasangan panel, dan motor listrik'],
            ['lab_id' => 1, 'name' => 'Praktikum Instalasi Listrik Penerangan', 'code' => 'ILP-302', 'description' => 'Praktikum perakitan instalasi penerangan dan pengujian sistem pencahayaan'],
            ['lab_id' => 1, 'name' => 'Praktikum Instalasi Listrik Industri', 'code' => 'ILI-303', 'description' => 'Praktikum pemasangan rangkaian kontrol/daya dan pengujian MCB untuk sistem industri'],
            ['lab_id' => 1, 'name' => 'Praktikum Proteksi Tegangan Rendah', 'code' => 'PTR-304', 'description' => 'Praktikum perakitan dan pengujian rangkaian proteksi tegangan rendah'],
            ['lab_id' => 1, 'name' => 'Praktikum Teknik Perawatan Dan Perbaikan', 'code' => 'TPP-305', 'description' => 'Praktikum pemeriksaan, pengukuran, dan pengujian motor listrik untuk perawatan preventif'],

            // Lab 2 - Laboratorium Sistem Distribusi Tenaga Listrik
            ['lab_id' => 2, 'name' => 'Praktikum Pengukuran Sistem Tenaga', 'code' => 'PST-306', 'description' => 'Praktikum pemasangan rangkaian, pengujian, dan pengamatan data sistem tenaga'],
            ['lab_id' => 2, 'name' => 'Praktikum Instalasi Tegangan Menengah', 'code' => 'ITM-307', 'description' => 'Praktikum operasi kubikel, earthing switch, pengujian tahanan isolasi, dan pengukuran trafo'],
            ['lab_id' => 2, 'name' => 'Pemrograman Web', 'code' => 'PWB-201', 'description' => 'Praktikum pemrograman web dasar'],
        ];

        foreach ($courses as $course) {
            \App\Models\Course::create($course);
        }
    }
}
