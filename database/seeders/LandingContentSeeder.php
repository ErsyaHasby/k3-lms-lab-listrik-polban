<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\LandingFeature;
use App\Models\LandingStep;
use App\Models\SafetyVideo;
use App\Models\SystemSetting;
use App\Models\AdminDocumentation;

class LandingContentSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Features
        LandingFeature::create([
            'title' => 'Keselamatan Terjamin',
            'description' => 'Fitur untuk panduan Keselamatan dan Kesehatan Kerja (K3) yang terintegrasi dalam setiap kegiatan praktikum.',
            'icon' => 'Shield',
            'order' => 1,
        ]);
        LandingFeature::create([
            'title' => 'Log Book',
            'description' => 'Fitur ini berfungsi sebagai media pencatatan seluruh aktivitas praktikum yang dilakukan oleh pengguna.',
            'icon' => 'BookOpen',
            'order' => 2,
        ]);
        LandingFeature::create([
            'title' => 'Checklist Lengkap',
            'description' => 'Fitur untuk memastikan bahwa seluruh kebutuhan praktikum telah siap sebelum kegiatan dimulai.',
            'icon' => 'CheckCircle2',
            'order' => 3,
        ]);

        // Steps
        LandingStep::create([
            'step_number' => '01',
            'title' => 'Pilih laboratorium',
            'description' => 'Pilih laboratorium tujuan Anda dari daftar yang tersedia di sistem.',
            'order' => 1,
        ]);
        LandingStep::create([
            'step_number' => '02',
            'title' => 'Ikuti instruksi K3 interaktif',
            'description' => 'Baca instruksi keselamatan, cek peralatan, dan pahami alur praktikum sebelum mulai.',
            'order' => 2,
        ]);
        LandingStep::create([
            'step_number' => '03',
            'title' => 'Catat progres di logbook digital',
            'description' => 'Isi logbook secara digital sebagai bukti kehadiran dan progres praktikum Anda.',
            'order' => 3,
        ]);

        // Videos
        SafetyVideo::create([
            'title' => 'Safety Induction Umum Laboratorium',
            'description' => 'Pengenalan aturan dasar keselamatan sebelum memasuki laboratorium.',
            'url' => 'https://www.youtube.com/embed/nroMrnEDtnc?si=MDtoautudyh28uJw',
            'order' => 1,
        ]);

        // Settings
        SystemSetting::create([
            'key' => 'hero_badge',
            'value' => 'Sistem K3 Terintegrasi',
            'description' => 'Badge kecil di bagian atas hero',
        ]);
        SystemSetting::create([
            'key' => 'hero_title_1',
            'value' => 'Keselamatan Anda',
            'description' => 'Baris pertama judul hero',
        ]);
        SystemSetting::create([
            'key' => 'hero_title_2',
            'value' => 'Prioritas Utama Kami',
            'description' => 'Baris kedua judul hero (gradasi)',
        ]);
        SystemSetting::create([
            'key' => 'hero_description',
            'value' => 'Platform digital untuk memastikan setiap prosedur praktikum di laboratorium dilakukan dengan aman, terstandarisasi, dan tercatat.',
            'description' => 'Deskripsi hero',
        ]);

        // Sample Admin Documentation
        AdminDocumentation::create([
            'title' => 'Panduan Mengelola Master Data',
            'category' => 'Operasional',
            'content' => '<h1>Cara Mengelola Master Data</h1><p>Untuk mengelola master data seperti alat, bahan, dan bahaya, Anda dapat mengikuti langkah-langkah berikut:</p><ul><li>Masuk ke menu <strong>Master K3</strong>.</li><li>Pilih kategori yang ingin diubah (misal: Alat & Bahan).</li><li>Klik tombol <strong>Tambah</strong> untuk data baru atau ikon edit untuk mengubah data lama.</li></ul>',
            'order' => 1,
        ]);
    }
}
