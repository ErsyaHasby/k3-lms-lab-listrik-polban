<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class MasterHazardAnalysisSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $hazardAnalyses = [
            // High Risk (Risk Rating > 8)
            [
                'potensi_bahaya' => 'Bahan Korosif (Asam/Basa Kuat)',
                'frequensi' => 3, // Kadang-kadang
                'severity' => 4, // Berat
                'mitigasi' => 'Gunakan APD lengkap (sarung tangan, kacamata, jas lab), bekerja di fume hood, siapkan larutan penetral di dekat tempat kerja'
            ],
            [
                'potensi_bahaya' => 'Bahan Mudah Terbakar',
                'frequensi' => 2, // Jarang
                'severity' => 5, // Sangat Berat
                'mitigasi' => 'Jauhkan dari sumber api, simpan di lemari khusus, gunakan wadah tertutup, siapkan alat pemadam api'
            ],
            [
                'potensi_bahaya' => 'Bahan Beracun',
                'frequensi' => 3, // Kadang-kadang
                'severity' => 4, // Berat
                'mitigasi' => 'Hindari kontak langsung, gunakan sarung tangan nitrile, bekerja di fume hood, cuci tangan setelah bekerja'
            ],
            [
                'potensi_bahaya' => 'Radiasi',
                'frequensi' => 1, // Sangat Jarang
                'severity' => 5, // Sangat Berat
                'mitigasi' => 'Gunakan dosimeter, batasi waktu paparan, gunakan perisai radiasi, ikuti protokol keselamatan radiasi'
            ],
            
            // Medium Risk (Risk Rating 5-8)
            [
                'potensi_bahaya' => 'Bahaya Listrik',
                'frequensi' => 2, // Jarang
                'severity' => 3, // Sedang
                'mitigasi' => 'Pastikan grounding baik, jauhkan dari air, periksa kabel secara berkala, gunakan ELCB'
            ],
            [
                'potensi_bahaya' => 'Kontaminasi Biologis',
                'frequensi' => 3, // Kadang-kadang
                'severity' => 3, // Sedang
                'mitigasi' => 'Sterilisasi peralatan, gunakan teknik aseptik, cuci tangan dengan antiseptik, gunakan APD yang sesuai'
            ],
            [
                'potensi_bahaya' => 'Peralatan Tajam/Pecah Belah',
                'frequensi' => 4, // Sering
                'severity' => 2, // Ringan
                'mitigasi' => 'Hati-hati saat menangani, buang di sharps container, gunakan sarung tangan tebal, bersihkan pecahan dengan hati-hati'
            ],
            [
                'potensi_bahaya' => 'Tekanan Tinggi',
                'frequensi' => 2, // Jarang
                'severity' => 4, // Berat
                'mitigasi' => 'Periksa tekanan secara berkala, gunakan relief valve, hindari pemanasan berlebihan, gunakan wadah yang sesuai'
            ],
            [
                'potensi_bahaya' => 'Suhu Ekstrem',
                'frequensi' => 3, // Kadang-kadang
                'severity' => 3, // Sedang
                'mitigasi' => 'Gunakan sarung tangan tahan panas, monitor suhu, gunakan penjepit untuk benda panas, siapkan air dingin'
            ],
            
            // Low Risk (Risk Rating <= 4)
            [
                'potensi_bahaya' => 'Debu dan Aerosol',
                'frequensi' => 2, // Jarang
                'severity' => 2, // Ringan
                'mitigasi' => 'Gunakan masker, ventilasi yang baik, basahi debu sebelum dibersihkan, gunakan vacuum cleaner'
            ],
            [
                'potensi_bahaya' => 'Kebisingan',
                'frequensi' => 2, // Jarang
                'severity' => 2, // Ringan
                'mitigasi' => 'Gunakan earplug, batasi waktu paparan, isolasi sumber suara, gunakan peralatan yang lebih tenang'
            ],
            [
                'potensi_bahaya' => 'Cahaya Intens',
                'frequensi' => 1, // Sangat Jarang
                'severity' => 3, // Sedang
                'mitigasi' => 'Gunakan kacamata pelindung, kurangi intensitas cahaya, batasi waktu paparan, gunakan filter UV'
            ],
            [
                'potensi_bahaya' => 'Slip dan Jatuh',
                'frequensi' => 3, // Kadang-kadang
                'severity' => 1, // Sangat Ringan
                'mitigasi' => 'Bersihkan tumpahan segera, gunakan alas anti slip, atur kabel dengan rapi, gunakan sepatu safety'
            ],
            [
                'potensi_bahaya' => 'Stres Ergonomis',
                'frequensi' => 4, // Sering
                'severity' => 1, // Sangat Ringan
                'mitigasi' => 'Atur posisi kerja yang ergonomis, istirahat berkala, gunakan kursi yang sesuai, lakukan peregangan'
            ],
            [
                'potensi_bahaya' => 'Kontaminasi Silang',
                'frequensi' => 3, // Kadang-kadang
                'severity' => 2, // Ringan
                'mitigasi' => 'Gunakan peralatan terpisah, cuci tangan sebelum dan sesudah, gunakan wadah yang berbeda, label dengan jelas'
            ],
        ];

        foreach ($hazardAnalyses as $analysis) {
            \App\Models\MasterHazardAnalysis::create($analysis);
        }
    }
}
