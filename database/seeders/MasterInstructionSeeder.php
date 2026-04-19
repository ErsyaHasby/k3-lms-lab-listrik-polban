<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class MasterInstructionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $instructions = [
            [
                'title' => 'Persiapannnn Alat dan Bahan',
                'description' => 'Siapkan semua alat dan bahan yang diperlukan sesuai dengan prosedur praktikum. Pastikan alat dalam kondisi bersih dan siap digunakan.',
                'icon' => 'fas fa-tools'
            ],
            [
                'title' => 'Pemeriksaan Keselamatan',
                'description' => 'Periksa kondisi laboratorium, pastikan fume hood berfungsi dengan baik, dan siapkan APD yang diperlukan.',
                'icon' => 'fas fa-shield-alt'
            ],
            [
                'title' => 'Pembuatan Larutan',
                'description' => 'Buat larutan dengan konsentrasi yang tepat menggunakan labu ukur dan pipet volume. Pastikan akurasi pengukuran.',
                'icon' => 'fas fa-flask'
            ],
            [
                'title' => 'Pemanasan Larutan',
                'description' => 'Panaskan larutan menggunakan hot plate atau water bath pada suhu yang ditentukan. Monitor suhu secara berkala.',
                'icon' => 'fas fa-thermometer-half'
            ],
            [
                'title' => 'Pengukuran pH',
                'description' => 'Ukur pH larutan menggunakan pH meter yang telah dikalibrasi. Catat hasil pengukuran dengan teliti.',
                'icon' => 'fas fa-vial'
            ],
            [
                'title' => 'Titrasi',
                'description' => 'Lakukan titrasi menggunakan buret dan indikator yang sesuai. Titik akhir titrasi harus jelas terlihat.',
                'icon' => 'fas fa-tint'
            ],
            [
                'title' => 'Penyaringan',
                'description' => 'Saring larutan menggunakan corong dan kertas saring. Pastikan filtrat jernih dan bebas dari partikel.',
                'icon' => 'fas fa-filter'
            ],
            [
                'title' => 'Pengeringan',
                'description' => 'Keringkan endapan menggunakan oven pada suhu yang ditentukan. Timbang hingga berat konstan.',
                'icon' => 'fas fa-sun'
            ],
            [
                'title' => 'Pencatatan Data',
                'description' => 'Catat semua hasil pengamatan, pengukuran, dan perhitungan dengan rapi dan sistematis.',
                'icon' => 'fas fa-clipboard-list'
            ],
            [
                'title' => 'Pembersihan Alat',
                'description' => 'Bersihkan semua alat yang digunakan dengan air dan deterjen. Keringkan dan simpan pada tempatnya.',
                'icon' => 'fas fa-broom'
            ],
            [
                'title' => 'Pembuangan Limbah',
                'description' => 'Buang limbah kimia sesuai dengan prosedur yang aman. Jangan membuang ke saluran pembuangan biasa.',
                'icon' => 'fas fa-trash-alt'
            ],
            [
                'title' => 'Evaluasi Hasil',
                'description' => 'Evaluasi hasil praktikum, bandingkan dengan teori, dan buat kesimpulan berdasarkan data yang diperoleh.',
                'icon' => 'fas fa-chart-line'
            ],
        ];

        foreach ($instructions as $instruction) {
            \App\Models\MasterInstruction::create($instruction);
        }
    }
}
