<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class PretestQuestionPengendalianDayaSeeder extends Seeder
{
    /**
     * Run the database seeds.
     * Soal khusus untuk Praktikum: Pengendalian Daya Mesin Listrik (practicum_id = 9)
     */
    public function run(): void
    {
        $questions = [
            [
                'practicum_id' => 9,
                'question' => 'Sebelum melakukan instalasi sistem pengendalian motor, langkah pertama yang harus dilakukan adalah',
                'option_a' => 'Menyalakan motor terlebih dahulu',
                'option_b' => 'Memastikan sumber daya listrik dalam keadaan mati (OFF)',
                'option_c' => 'Menghubungkan kabel kontrol',
                'option_d' => 'Memasang kontaktor',
                'correct_answer' => 'B',
                'order' => 1,
            ],
            [
                'practicum_id' => 9,
                'question' => 'Alat pelindung diri (APD) yang wajib digunakan saat praktikum pengendalian motor adalah',
                'option_a' => 'Sarung tangan karet dan sepatu safety',
                'option_b' => 'Hanya sarung tangan',
                'option_c' => 'Hanya sepatu safety',
                'option_d' => 'Tidak perlu APD',
                'correct_answer' => 'A',
                'order' => 2,
            ],
            [
                'practicum_id' => 9,
                'question' => 'Fungsi utama kontaktor dalam sistem pengendalian motor adalah',
                'option_a' => 'Mengatur kecepatan motor',
                'option_b' => 'Menghubungkan dan memutuskan arus utama motor',
                'option_c' => 'Melindungi motor dari overload',
                'option_d' => 'Mengubah arah putaran motor',
                'correct_answer' => 'B',
                'order' => 3,
            ],
            [
                'practicum_id' => 9,
                'question' => 'Thermal overload relay (TOR) berfungsi untuk',
                'option_a' => 'Mempercepat putaran motor',
                'option_b' => 'Melindungi motor dari beban lebih',
                'option_c' => 'Mengatur tegangan motor',
                'option_d' => 'Menghubungkan sumber daya',
                'correct_answer' => 'B',
                'order' => 4,
            ],
            [
                'practicum_id' => 9,
                'question' => 'Rangkaian DOL (Direct On Line) starter digunakan untuk',
                'option_a' => 'Menjalankan motor secara langsung dengan tegangan penuh',
                'option_b' => 'Mengurangi tegangan starting',
                'option_c' => 'Membalikkan arah putaran motor',
                'option_d' => 'Mengatur kecepatan motor',
                'correct_answer' => 'A',
                'order' => 5,
            ],
            [
                'practicum_id' => 9,
                'question' => 'Saat terjadi trip pada thermal overload relay, tindakan yang benar adalah',
                'option_a' => 'Langsung mereset dan menyalakan kembali',
                'option_b' => 'Memeriksa penyebab overload sebelum mereset',
                'option_c' => 'Melepas thermal overload relay',
                'option_d' => 'Mengganti dengan yang baru',
                'correct_answer' => 'B',
                'order' => 6,
            ],
            [
                'practicum_id' => 9,
                'question' => 'Pushbutton NC (Normally Closed) dalam rangkaian kontrol berfungsi sebagai',
                'option_a' => 'Tombol start',
                'option_b' => 'Tombol stop atau emergency stop',
                'option_c' => 'Lampu indikator',
                'option_d' => 'Sensor gerak',
                'correct_answer' => 'B',
                'order' => 7,
            ],
            [
                'practicum_id' => 9,
                'question' => 'Interlock dalam sistem pengendalian motor digunakan untuk',
                'option_a' => 'Mempercepat motor',
                'option_b' => 'Mencegah operasi yang saling bertentangan',
                'option_c' => 'Menghemat energi',
                'option_d' => 'Meningkatkan torsi motor',
                'correct_answer' => 'B',
                'order' => 8,
            ],
            [
                'practicum_id' => 9,
                'question' => 'Sebelum melakukan troubleshooting pada rangkaian kontrol motor, hal yang harus dilakukan adalah',
                'option_a' => 'Memeriksa dengan tangan langsung',
                'option_b' => 'Memastikan sistem sudah de-energized dan menggunakan multimeter',
                'option_c' => 'Langsung mengganti komponen yang rusak',
                'option_d' => 'Menyalakan motor untuk testing',
                'correct_answer' => 'B',
                'order' => 9,
            ],
            [
                'practicum_id' => 9,
                'question' => 'Star-delta starter digunakan untuk mengurangi',
                'option_a' => 'Suhu motor',
                'option_b' => 'Kecepatan motor',
                'option_c' => 'Arus starting motor',
                'option_d' => 'Frekuensi motor',
                'correct_answer' => 'C',
                'order' => 10,
            ],
            [
                'practicum_id' => 9,
                'question' => 'MCB (Miniature Circuit Breaker) dalam rangkaian kontrol berfungsi sebagai',
                'option_a' => 'Pengatur kecepatan',
                'option_b' => 'Proteksi terhadap arus hubung singkat',
                'option_c' => 'Sensor suhu',
                'option_d' => 'Indikator tegangan',
                'correct_answer' => 'B',
                'order' => 11,
            ],
            [
                'practicum_id' => 9,
                'question' => 'Forward-Reverse motor control memerlukan',
                'option_a' => '1 kontaktor',
                'option_b' => '2 kontaktor dengan interlock',
                'option_c' => '3 kontaktor',
                'option_d' => 'Tidak perlu kontaktor',
                'correct_answer' => 'B',
                'order' => 12,
            ],
            [
                'practicum_id' => 9,
                'question' => 'Holding contact (self-holding) dalam rangkaian kontrol berfungsi untuk',
                'option_a' => 'Memutus rangkaian',
                'option_b' => 'Mempertahankan kondisi ON setelah pushbutton start dilepas',
                'option_c' => 'Mengatur waktu delay',
                'option_d' => 'Melindungi motor',
                'correct_answer' => 'B',
                'order' => 13,
            ],
            [
                'practicum_id' => 9,
                'question' => 'Jika motor 3 fasa berputar terbalik, yang harus dilakukan adalah',
                'option_a' => 'Mengganti motor',
                'option_b' => 'Menukar 2 fasa dari 3 fasa supply',
                'option_c' => 'Menambah resistor',
                'option_d' => 'Mengurangi tegangan',
                'correct_answer' => 'B',
                'order' => 14,
            ],
            [
                'practicum_id' => 9,
                'question' => 'Setelah selesai praktikum, langkah terakhir yang harus dilakukan adalah',
                'option_a' => 'Langsung meninggalkan lab',
                'option_b' => 'Mematikan semua sumber daya dan merapikan komponen',
                'option_c' => 'Membiarkan rangkaian tetap tersambung',
                'option_d' => 'Hanya mematikan motor saja',
                'correct_answer' => 'B',
                'order' => 15,
            ],
        ];

        foreach ($questions as $question) {
            DB::table('pretest_questions')->insert(array_merge($question, [
                'created_at' => now(),
                'updated_at' => now(),
            ]));
        }
    }
}
