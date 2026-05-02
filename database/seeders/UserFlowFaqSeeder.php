<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class UserFlowFaqSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $faqs = [
            [
                'question' => 'Kenapa saya tidak bisa mulai praktikum dan malah diarahkan ke halaman login?',
                'answer' => 'Sistem mewajibkan pengguna untuk masuk (login) terlebih dahulu agar seluruh progres praktikum, pengisian logbook, dan hasil pre-test dapat tercatat atas nama Anda secara resmi sebagai bukti kehadiran dan kepatuhan K3.',
                'order' => 5,
                'is_active' => true,
            ],
            [
                'question' => 'Kenapa saya tidak bisa login menggunakan akun saya?',
                'answer' => 'Pastikan Anda menggunakan email institusi dan password yang benar. Jika Anda mahasiswa baru dan belum memiliki akun, atau jika Anda lupa password, silakan hubungi teknisi laboratorium atau admin jurusan untuk aktivasi atau reset akun.',
                'order' => 6,
                'is_active' => true,
            ],
            [
                'question' => 'Bagaimana cara memulai praktikum dengan cepat di meja lab?',
                'answer' => 'Anda dapat memindai Kode QR yang tersedia di setiap meja praktikum menggunakan kamera smartphone Anda. Kode tersebut akan langsung mengarahkan Anda ke modul praktikum yang relevan di laboratorium tersebut.',
                'order' => 7,
                'is_active' => true,
            ],
            [
                'question' => 'Apakah progres logbook saya tersimpan otomatis?',
                'answer' => 'Sistem menyimpan draf progres Anda setiap kali Anda menyelesaikan satu tahapan instruksi. Namun, pastikan Anda menekan tombol "Selesai Praktikum" di akhir sesi untuk memastikan seluruh data tersinkronisasi sempurna ke database dosen.',
                'order' => 8,
                'is_active' => true,
            ],
        ];

        foreach ($faqs as $faq) {
            \App\Models\Faq::create($faq);
        }
    }
}
