<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class CourseSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $courses = [
            [
                'lab_id' => 1, // Laboratorium Kimia Analitik
                'name' => 'Kimia Analitik',
                'code' => 'KIM301',
                'description' => 'Mata kuliah yang mempelajari metode analisis kualitatif dan kuantitatif dalam kimia'
            ],
            [
                'lab_id' => 2, // Laboratorium Kimia Organik
                'name' => 'Kimia Organik',
                'code' => 'KIM302',
                'description' => 'Mata kuliah yang mempelajari senyawa organik dan reaksi-reaksinya'
            ],
            [
                'lab_id' => 3, // Laboratorium Kimia Fisik
                'name' => 'Kimia Fisik',
                'code' => 'KIM303',
                'description' => 'Mata kuliah yang mempelajari prinsip-prinsip fisika dalam kimia'
            ],
            [
                'lab_id' => 4, // Laboratorium Biokimia
                'name' => 'Biokimia',
                'code' => 'KIM304',
                'description' => 'Mata kuliah yang mempelajari proses kimia dalam organisme hidup'
            ],
            [
                'lab_id' => 5, // Laboratorium Kimia Analitik
                'name' => 'Kimia Anorganik',
                'code' => 'KIM305',
                'description' => 'Mata kuliah yang mempelajari senyawa anorganik dan sifat-sifatnya'
            ],
            [
                'lab_id' => 6, // Laboratorium Instrumentasi
                'name' => 'Instrumentasi Kimia',
                'code' => 'KIM306',
                'description' => 'Mata kuliah yang mempelajari penggunaan instrumen dalam analisis kimia'
            ],
        ];

        foreach ($courses as $course) {
            \App\Models\Course::create($course);
        }
    }
}
