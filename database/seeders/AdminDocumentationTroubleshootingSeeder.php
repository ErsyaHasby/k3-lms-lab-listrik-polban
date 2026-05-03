<?php

namespace Database\Seeders;

use App\Models\AdminDocumentation;
use Illuminate\Database\Seeder;

class AdminDocumentationTroubleshootingSeeder extends Seeder
{
    public function run(): void
    {
        $troubleDocs = [
            [
                'title' => 'Penyelesaian Masalah (Troubleshooting)',
                'category' => 'Pemeliharaan & Bantuan',
                'order' => 1,
                'content' => '
                    <h2>Solusi untuk Kendala yang Sering Muncul</h2>
                    <p>Meskipun sistem sudah dirancang stabil, terkadang pengguna awam mengalami kebingungan. Berikut adalah solusi cepatnya:</p>
                    
                    <h3>1. Mahasiswa/Dosen Tidak Bisa Login</h3>
                    <p>Jika mereka mengeluh tidak bisa masuk, periksa hal berikut:</p>
                    <ul>
                        <li><strong>Status Verifikasi:</strong> Pastikan Anda sudah menyetujui akun mereka di menu <em>User Belum Verifikasi</em>.</li>
                        <li><strong>Lupa Password:</strong> Jika mereka lupa, Anda dapat meresetnya secara manual melalui menu <em>Mahasiswa</em> atau <em>Dosen</em> dengan mengedit data mereka.</li>
                    </ul>

                    <h3>2. Masalah Scan QR Code</h3>
                    <p>Jika kamera mahasiswa tidak bisa men-scan QR Code di pintu:</p>
                    <ul>
                        <li>Pastikan pencahayaan di sekitar pintu cukup terang.</li>
                        <li>Pastikan stiker QR Code tidak pudar atau kotor. Jika pudar, cetak ulang melalui menu <em>Laboratorium > View</em>.</li>
                        <li>Sarankan mahasiswa menggunakan browser Google Chrome atau Safari versi terbaru.</li>
                    </ul>

                    <h3>3. Gagal Mengerjakan Pre-test</h3>
                    <p>Mahasiswa tidak bisa mengisi logbook jika nilai ujian keselamatannya di bawah batas minimal. Sarankan mereka membaca kembali SOP di menu <em>Unduhan</em> sebelum mengulang kuis.</p>

                    [Placeholder Gambar: Contoh Pesan Error Login]
                ',
            ],
            [
                'title' => 'Pemeliharaan Berkala untuk Admin',
                'category' => 'Pemeliharaan & Bantuan',
                'order' => 2,
                'content' => '
                    <h2>Menjaga Sistem Tetap "Sehat"</h2>
                    <p>Sistem ini perlu dirawat agar data tidak menumpuk dan tetap akurat seiring pergantian tahun ajaran.</p>
                    
                    <h3>1. Pembersihan Data Mahasiswa Lulus</h3>
                    <p>Setiap tahun, lakukan peninjauan pada data Mahasiswa. Mahasiswa yang sudah lulus dapat Anda non-aktifkan atau dihapus agar tidak memenuhi daftar pencarian, namun pastikan Anda sudah meng-export riwayat logbook mereka jika masih dibutuhkan sebagai arsip.</p>

                    <h3>2. Backup Laporan Rutin</h3>
                    <p>Sangat disarankan bagi Admin untuk mengunduh (Export) seluruh data Logbook ke dalam format Excel setiap akhir semester. Ini adalah langkah antisipasi (backup) jika terjadi kegagalan server di masa depan.</p>

                    <h3>3. Update Informasi FAQ</h3>
                    <p>Tinjau menu FAQ setiap bulan. Jika ada prosedur baru di Lab, segera tambahkan agar mahasiswa tidak perlu terus-menerus bertanya langsung ke staf jurusan.</p>

                    [Placeholder Gambar: Tombol Export Seluruh Data]
                ',
            ],
            [
                'title' => 'Tips Penggunaan di Perangkat Mobile',
                'category' => 'Pemeliharaan & Bantuan',
                'order' => 3,
                'content' => '
                    <h2>Optimalisasi Penggunaan Smartphone</h2>
                    <p>Karena mahasiswa sebagian besar menggunakan HP untuk men-scan QR, berikut tips yang bisa Anda berikan kepada mereka:</p>
                    
                    <h3>1. Browser yang Direkomendasikan</h3>
                    <p>Gunakan **Google Chrome** (Android) atau **Safari** (iOS). Browser bawaan dari aplikasi seperti Facebook atau Instagram terkadang memiliki masalah saat mengakses kamera untuk scan QR.</p>

                    <h3>2. Izinkan Akses Kamera</h3>
                    <p>Saat pertama kali scan, HP akan meminta izin akses kamera. Pastikan mahasiswa memilih "Allow" atau "Izinkan". Jika tidak, fitur scan tidak akan berfungsi.</p>

                    <h3>3. Mode Gelap (Dark Mode)</h3>
                    <p>Aplikasi ini mendukung mode gelap. Mahasiswa bisa mengaktifkannya di pengaturan profil mereka jika ingin menghemat baterai saat sedang praktikum lama di lab.</p>

                    [Placeholder Gambar: Panduan Izinkan Kamera di HP]
                ',
            ],
        ];

        foreach ($troubleDocs as $doc) {
            AdminDocumentation::firstOrCreate(
                ['title' => $doc['title']],
                [
                    'category' => $doc['category'],
                    'order' => $doc['order'],
                    'content' => $doc['content'],
                    'is_active' => true,
                ]
            );
        }
    }
}
