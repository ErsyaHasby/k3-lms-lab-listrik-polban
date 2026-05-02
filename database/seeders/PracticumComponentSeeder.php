<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use App\Models\Practicum;
use App\Models\MasterComponent;

class PracticumComponentSeeder extends Seeder
{
    public function run(): void
    {
        // Check if practicums and components exist
        if (Practicum::count() == 0 || MasterComponent::count() == 0) {
            return;
        }

        // Wipe existing pivot data to avoid duplicates
        DB::table('practicum_component')->truncate();

        // 1: Instalasi Listrik Tenaga, 2: Instalasi Listrik Industri, 3: Proteksi Tegangan Rendah
        // 4: Teknik Perawatan Dan Perbaikan, 5: Instalasi Listrik Penerangan
        // 6: Instalasi Tegangan Menengah, 7: Pengukuran Sistem Tenaga

        // Assuming IDs from 1 to 20 for MasterComponent (MCB, TOR, Timer, Relays, dll)
        // Let's create a realistic mapping based on practicum type

        $componentMap = [
            1 => [1, 2, 4, 5, 8], // Tenaga: MCB, TOR, Kontaktor, Timer, Motor 3 Fasa
            2 => [1, 2, 4, 5, 8, 12], // Industri: MCB, TOR, Kontaktor, Timer, Motor 3 Fasa, Inverter
            3 => [1, 2, 4, 15, 16], // Proteksi: MCB, TOR, Kontaktor, ELCB
            4 => [1, 4, 8, 10, 11], // Perawatan
            5 => [1, 14, 17, 18], // Penerangan: MCB, Saklar, Lampu
            6 => [1, 4, 13, 19], // Tegangan Menengah: Transformer dll
            7 => [1, 4, 20], // Pengukuran
        ];

        foreach ($componentMap as $practicumId => $componentIds) {
            // Only insert if practicum exists
            if (Practicum::find($practicumId)) {
                foreach ($componentIds as $compId) {
                    if (MasterComponent::find($compId)) {
                        DB::table('practicum_component')->insert([
                            'practicum_id' => $practicumId,
                            'component_id' => $compId,
                            'quantity' => 1,
                            'unit' => 'Pcs',
                            'required' => true,
                        ]);
                    }
                }
            }
        }
    }
}
