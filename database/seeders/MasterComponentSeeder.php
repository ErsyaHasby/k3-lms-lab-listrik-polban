<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class MasterComponentSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $components = [
            [
                'name' => 'MCB (Miniature Circuit Breaker)',
                'description' => "Tegangan kerja: 220V / 380V\nArus nominal: 2A – 32A (umum: 6A, 10A, 16A)\nTipe kurva: B / C (disarankan C untuk motor)\nJumlah pole: 1P / 2P / 3P",
            ],
            [
                'name' => 'TOR (Thermal Overload Relay)',
                'description' => "Range arus: sesuai motor (contoh: 1–1.6A, 2.5–4A)\nTegangan kerja: hingga 690V\nKontak bantu: NO + NC",
            ],
            [
                'name' => 'Kontaktor',
                'description' => "Tegangan coil: 220V AC / 24V DC\nArus nominal: 9A – 18A\nKontak utama: 3 pole\nKontak bantu: NO/NC\nFrekuensi: 50/60 Hz",
            ],
            [
                'name' => 'Push Button',
                'description' => "Tegangan kerja: 220V AC / 24V DC\nTipe: NO (START), NC (STOP)\nWarna: Hijau (start), Merah (stop)",
            ],
            [
                'name' => 'Selector Switch',
                'description' => "Tegangan kerja: 220V AC\nPosisi: 2 posisi / 3 posisi\nKontak: NO/NC",
            ],
            [
                'name' => 'Relay Proteksi',
                'description' => "Tegangan kerja: 220V / 380V\nFungsi: Over/under voltage, phase loss, phase sequence\nKontak: NO/NC",
            ],
            [
                'name' => 'Timer',
                'description' => "Tegangan kerja: 220V AC / 24V DC\nMode: ON delay / OFF delay\nRange waktu: 0.1 – 60 detik\nKontak: NO/NC",
            ],
            [
                'name' => 'Lampu Indikator',
                'description' => "Tegangan kerja: 220V AC / 24V DC\nWarna: Merah, Hijau, Kuning\nTipe: LED",
            ],
            [
                'name' => 'Motor Listrik 3 Fasa',
                'description' => "Tegangan: 380V AC\nDaya: 0.5 – 3 HP\nFrekuensi: 50 Hz\nKecepatan: ±1400 rpm",
            ],
            [
                'name' => 'Motor Listrik 1 Fasa',
                'description' => "Tegangan: 220V AC\nDaya: 0.25 – 1 HP\nFrekuensi: 50 Hz",
            ],
            [
                'name' => 'Kabel NYA',
                'description' => "Jenis: NYA (single core)\nTegangan isolasi: 450/750V\nUkuran umum: 1.5 mm², 2.5 mm²\nWarna: Merah/Hitam/Kuning (fasa), Biru (netral), Kuning-Hijau (ground)",
            ],
            [
                'name' => 'Kabel NYM',
                'description' => "Jenis: NYM (multi core)\nTegangan isolasi: 300/500V – 450/750V\nJumlah inti: 2, 3, atau 4 inti\nUkuran umum: 1.5 mm², 2.5 mm²",
            ],
        ];

        foreach ($components as $component) {
            \App\Models\MasterComponent::updateOrCreate(
                ['name' => $component['name']],
                ['description' => $component['description']]
            );
        }
    }
}
