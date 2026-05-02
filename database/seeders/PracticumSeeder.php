<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Practicum;
use Illuminate\Support\Facades\DB;

class PracticumSeeder extends Seeder
{
    public function run(): void
    {
        // Practicums mapped to courses (course_id matches CourseSeeder insertion order)
        $practicums = [
            ['title' => 'Praktikum Instalasi Listrik Tenaga', 'course_id' => 1],
            ['title' => 'Praktikum Instalasi Listrik Industri', 'course_id' => 3],
            ['title' => 'Praktikum Proteksi Tegangan Rendah', 'course_id' => 4],
            ['title' => 'Praktikum Teknik Perawatan Dan Perbaikan', 'course_id' => 5],
            ['title' => 'Praktikum Instalasi Listrik Penerangan', 'course_id' => 2],
            ['title' => 'Praktikum Instalasi Tegangan Menengah', 'course_id' => 7],
            ['title' => 'Praktikum Pengukuran Sistem Tenaga', 'course_id' => 6],
        ];

        foreach ($practicums as $data) {
            $practicum = Practicum::create($data);
            $practicum->generateQRCode();
        }

        // --- Pivot: practicum_hazard ---
        // practicum_id => [master_hazard_ids]
        $hazardMap = [
            1 => [1, 2, 3, 4],      // Instalasi Listrik Tenaga
            2 => [7, 8, 9],          // Instalasi Listrik Industri
            3 => [10, 11, 12, 13],   // Proteksi Tegangan Rendah
            4 => [14, 15, 16, 17, 18], // Teknik Perawatan Dan Perbaikan
            5 => [4, 5, 6],          // Instalasi Listrik Penerangan
            6 => [22, 23, 24, 25, 26], // Instalasi Tegangan Menengah
            7 => [19, 20, 21],       // Pengukuran Sistem Tenaga
        ];

        foreach ($hazardMap as $practicumId => $hazardIds) {
            foreach ($hazardIds as $hazardId) {
                DB::table('practicum_hazard')->insert([
                    'practicum_id' => $practicumId,
                    'master_hazard_id' => $hazardId,
                ]);
            }
        }

        // --- Pivot: practicum_instruction ---
        // All practicums get instruction 17 (step 1) and 18 (step 2)
        for ($i = 1; $i <= 7; $i++) {
            DB::table('practicum_instruction')->insert([
                ['practicum_id' => $i, 'master_instruction_id' => 17, 'step_number' => 1],
                ['practicum_id' => $i, 'master_instruction_id' => 18, 'step_number' => 2],
            ]);
        }

        // --- Pivot: practicum_hazard_analysis ---
        $analysisMap = [
            1 => [1,2,3,4,5,6,7,8,9,10,11,12,13],
            2 => [18,19,20,21,22,23,24],
            3 => [12,25,26,27,28,29,30,31,32],
            4 => [33,34,35,36,37,38,39,40,41],
            5 => [2,5,10,12,13,14,15,16,17],
            6 => [46,47,48,49,50,51,52,53,54,55,56,57,58],
            7 => [27,31,42,43,44,45],
        ];

        foreach ($analysisMap as $practicumId => $analysisIds) {
            foreach ($analysisIds as $analysisId) {
                DB::table('practicum_hazard_analysis')->insert([
                    'practicum_id' => $practicumId,
                    'master_hazard_analysis_id' => $analysisId,
                ]);
            }
        }

        // --- Pivot: practicum_item ---
        // All practicums get all 17 items, with different 'required' flags
        $itemRequired = [
            1 => [1,2,3,4,5,6],        // Clamp, MultiDig, TestPen, Obeng, Tang, Crimping
            2 => [1,2,7],              // Clamp, MultiDig, Megger
            3 => [1,2,8],              // Clamp, MultiDig, Ground Tester
            4 => [1,2,7,8],            // Clamp, MultiDig, Megger, Ground Tester
            5 => [2,3,4,6,9,10],       // MultiDig, TestPen, Obeng, Crimping, TangKupas, TangPotong
            6 => [1,7,8,13,14],        // Clamp, Megger, GroundTester, HVMegger, HotStick
            7 => [1,2,11,12],          // Clamp, MultiDig, Wattmeter, PowerAnalyzer
        ];

        for ($practicumId = 1; $practicumId <= 7; $practicumId++) {
            $requiredItems = $itemRequired[$practicumId] ?? [];
            for ($itemId = 1; $itemId <= 17; $itemId++) {
                DB::table('practicum_item')->insert([
                    'practicum_id' => $practicumId,
                    'master_item_id' => $itemId,
                    'quantity' => 1,
                    'required' => in_array($itemId, $requiredItems) ? 1 : 0,
                    'specifications' => null,
                ]);
            }
        }
    }
}
