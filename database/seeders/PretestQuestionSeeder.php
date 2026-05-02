<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\PretestQuestion;

class PretestQuestionSeeder extends Seeder
{
    public function run(): void
    {
        $questions = [
            [
                'question' => 'Tujuan utama rambu-rambu keselamatan di laboratorium adalah…',
                'option_a' => 'Hiasan ruangan',
                'option_b' => 'Petunjuk praktikum',
                'option_c' => 'Melindungi keselamatan pengguna',
                'option_d' => 'Penilaian mahasiswa',
                'correct_answer' => 'C',
                'order' => 1,
            ],
            [
                'question' => 'Kegiatan awal sebelum praktikum dimulai adalah…',
                'option_a' => 'Ujian',
                'option_b' => 'Safety meeting',
                'option_c' => 'Istirahat',
                'option_d' => 'Presentasi',
                'correct_answer' => 'B',
                'order' => 2,
            ],
            [
                'question' => 'Salah satu potensi bahaya di laboratorium adalah…',
                'option_a' => 'Udara panas',
                'option_b' => 'Kejut listrik',
                'option_c' => 'Suara bising',
                'option_d' => 'Cahaya redup',
                'correct_answer' => 'B',
                'order' => 3,
            ],
            [
                'question' => 'APD yang wajib digunakan saat praktikum adalah…',
                'option_a' => 'Sandal',
                'option_b' => 'Sepatu safety',
                'option_c' => 'Topi',
                'option_d' => 'Jaket',
                'correct_answer' => 'B',
                'order' => 4,
            ],
            [
                'question' => 'Sebelum merakit rangkaian, yang harus dilakukan adalah…',
                'option_a' => 'Menyalakan listrik',
                'option_b' => 'Mematikan sumber listrik',
                'option_c' => 'Mengganti alat',
                'option_d' => 'Membersihkan meja',
                'correct_answer' => 'B',
                'order' => 5,
            ],
            [
                'question' => 'Jika alat rusak, tindakan yang benar adalah…',
                'option_a' => 'Diperbaiki sendiri',
                'option_b' => 'Dibiarkan',
                'option_c' => 'Dilaporkan ke dosen/teknisi',
                'option_d' => 'Digunakan terus',
                'correct_answer' => 'C',
                'order' => 6,
            ],
            [
                'question' => 'Metode penggunaan APAR yang benar adalah…',
                'option_a' => 'Pull, Aim, Squeeze, Sweep',
                'option_b' => 'Push, Aim, Spray, Stop',
                'option_c' => 'Pull, Spray, Stop, Aim',
                'option_d' => 'Aim, Pull, Stop, Sweep',
                'correct_answer' => 'A',
                'order' => 7,
            ],
            [
                'question' => 'Hubung singkat dapat terjadi karena…',
                'option_a' => 'Penggunaan alat sesuai standar',
                'option_b' => 'Kesalahan perakitan rangkaian',
                'option_c' => 'Ruangan terlalu terang',
                'option_d' => 'Alat baru',
                'correct_answer' => 'B',
                'order' => 8,
            ],
            [
                'question' => 'Kabel yang tidak rapi dapat menyebabkan…',
                'option_a' => 'Kebakaran hutan',
                'option_b' => 'Tersandung',
                'option_c' => 'Gempa bumi',
                'option_d' => 'Banjir',
                'correct_answer' => 'B',
                'order' => 9,
            ],
            [
                'question' => 'Saat terjadi gempa, tindakan yang benar adalah…',
                'option_a' => 'Lari keluar langsung',
                'option_b' => 'Diam saja',
                'option_c' => 'Drop, Cover, Hold On',
                'option_d' => 'Berteriak',
                'correct_answer' => 'C',
                'order' => 10,
            ],
            [
                'question' => 'Luka ringan ditangani dengan cara…',
                'option_a' => 'Dibiarkan',
                'option_b' => 'Dibersihkan dan diberi antiseptik',
                'option_c' => 'Ditutup tanpa dibersihkan',
                'option_d' => 'Langsung dibawa pulang',
                'correct_answer' => 'B',
                'order' => 11,
            ],
            [
                'question' => 'Setelah praktikum selesai, yang harus dilakukan adalah…',
                'option_a' => 'Langsung pulang',
                'option_b' => 'Membiarkan alat',
                'option_c' => 'Mematikan alat dan mengembalikan peralatan',
                'option_d' => 'Menyalakan listrik',
                'correct_answer' => 'C',
                'order' => 12,
            ],
            [
                'question' => 'Tegangan tinggi pada laboratorium ditandai dengan…',
                'option_a' => 'Rambu peringatan',
                'option_b' => 'Warna dinding',
                'option_c' => 'Suara alat',
                'option_d' => 'Bau udara',
                'correct_answer' => 'A',
                'order' => 13,
            ],
            [
                'question' => 'Saat terjadi sengatan listrik, langkah pertama adalah…',
                'option_a' => 'Menyentuh korban',
                'option_b' => 'Mematikan sumber listrik',
                'option_c' => 'Memberi minum',
                'option_d' => 'Membiarkan',
                'correct_answer' => 'B',
                'order' => 14,
            ],
            [
                'question' => 'Penggunaan alat listrik yang tidak sesuai standar dapat menyebabkan…',
                'option_a' => 'Aman digunakan',
                'option_b' => 'Risiko kecelakaan',
                'option_c' => 'Lebih cepat selesai',
                'option_d' => 'Hemat biaya',
                'correct_answer' => 'B',
                'order' => 15,
            ],
        ];

        foreach ($questions as $q) {
            PretestQuestion::updateOrCreate(
                ['question' => $q['question']],
                $q
            );
        }
    }
}
