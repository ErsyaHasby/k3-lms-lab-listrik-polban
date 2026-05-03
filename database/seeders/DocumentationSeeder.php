<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Faq;
use App\Models\Guideline;

class DocumentationSeeder extends Seeder
{
    public function run(): void
    {
        $faqs = [
            [
                'question' => 'Apa itu Pre-Test K3 dan mengapa saya harus mengisinya?',
                'answer' => 'Pre-Test K3 adalah tes singkat yang wajib diisi oleh setiap mahasiswa sebelum memulai praktikum di Laboratorium Listrik. Tujuannya adalah untuk memastikan Anda memahami prosedur keselamatan dasar demi mencegah kecelakaan.',
                'order' => 1,
            ],
            [
                'question' => 'Bagaimana jika saya tidak lulus Pre-Test K3?',
                'answer' => 'Anda dapat mengulang Pre-Test K3 tanpa batas percobaan. Syarat minimal kelulusan adalah 70%. Pastikan untuk membaca ulang panduan keselamatan sebelum mencoba lagi.',
                'order' => 2,
            ],
            [
                'question' => 'Siapa yang harus saya hubungi jika terjadi kecelakaan di lab?',
                'answer' => 'Segera laporkan kepada dosen pembimbing praktikum atau teknisi laboratorium yang bertugas. Jangan mencoba menangani masalah listrik bertegangan tinggi sendirian.',
                'order' => 3,
            ],
            [
                'question' => 'Apakah saya harus membuat logbook setiap kali praktikum?',
                'answer' => 'Ya, pengisian logbook diwajibkan sebagai bukti penyelesaian langkah-langkah keselamatan dan pencatatan komponen yang Anda gunakan selama praktikum.',
                'order' => 4,
            ],
        ];

        foreach ($faqs as $faq) {
            Faq::updateOrCreate(
                ['question' => $faq['question']],
                $faq
            );
        }

        $guidelines = [
            [
                'title' => 'Panduan Penggunaan Website',
                'content' => "Alur penggunaan sistem K3 Lab:\n1. Masuk/Daftar menggunakan akun POLBAN.\n2. Pilih Laboratorium pada halaman utama.\n3. Pilih Modul Praktikum yang akan dikerjakan.\n4. Kerjakan Pre-Test K3 jika belum pernah mengerjakan.\n5. Ikuti instruksi keselamatan, identifikasi bahaya, dan checklist alat.\n6. Isi Logbook digital setelah selesai praktikum.",
                'order' => 1,
            ],
            [
                'title' => 'Panduan Penggunaan APD (Alat Pelindung Diri)',
                'content' => "Semua mahasiswa wajib memakai:\n\n1. Sepatu safety berisolasi baik.\n\n2. Jas laboratorium lengan panjang yang dikancingkan rapi.\n\n3. Sarung tangan pelindung (jika diinstruksikan).\n\nJangan gunakan perhiasan logam atau pakaian longgar saat merakit rangkaian listrik.",
                'order' => 2,
            ],
            [
                'title' => 'Prosedur Menghidupkan dan Mematikan Rangkaian',
                'content' => "1. **Sebelum Menghidupkan**: Pastikan seluruh rangkaian telah dicek oleh diri sendiri dan disetujui oleh dosen/teknisi.\n\n2. **Menghidupkan**: Nyalakan sumber listrik dengan posisi tubuh di samping panel (tidak menghadap langsung).\n\n3. **Setelah Selesai**: Matikan seluruh sakelar dan putuskan hubungan dari sumber utama sebelum membongkar rangkaian.",
                'order' => 3,
            ],
            [
                'title' => 'Tindakan Saat Terjadi Keadaan Darurat',
                'content' => "1. Tekan tombol **Emergency Stop** jika terjadi percikan api atau hubung singkat.\n\n2. Jika ada korban tersetrum, **JANGAN SENTUH KORBAN**. Segera matikan sumber listrik utama terlebih dahulu.\n\n3. Jika terjadi kebakaran kecil pada panel, gunakan APAR jenis CO2 atau Dry Chemical. Jangan gunakan air!",
                'order' => 4,
            ],
        ];

        foreach ($guidelines as $guideline) {
            Guideline::updateOrCreate(
                ['title' => $guideline['title']],
                $guideline
            );
        }
    }
}
