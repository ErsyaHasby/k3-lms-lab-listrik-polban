<?php

namespace Database\Seeders;

use App\Models\AdminDocumentation;
use Illuminate\Database\Seeder;

class AdminDocumentationAdditionalSeeder extends Seeder
{
    public function run(): void
    {
        // We use firstOrCreate to avoid touching existing records edited by the user
        $additionalDocs = [
            [
                'title' => 'Tingkatan Akses & Peran Pengguna',
                'category' => 'Manajemen Pengguna',
                'order' => 1,
                'content' => '
                    <h2>Siapa Saja yang Bisa Menggunakan Sistem Ini?</h2>
                    <p>Sistem K3 Lab Listrik membagi pengguna ke dalam 3 peran utama dengan hak akses yang berbeda-beda untuk menjaga keamanan data.</p>
                    
                    <h3>1. Administrator (Pengelola Sistem)</h3>
                    <p>Adalah staf yang memiliki akses penuh ke panel kontrol (Backend). Admin bertanggung jawab menjaga "kesehatan" data dan memverifikasi pengguna lain.</p>
                    <ul>
                        <li><strong>Akses:</strong> Alamat website utama ditambahkan "/admin" di belakangnya.</li>
                        <li><strong>Tanggung Jawab:</strong> Mengelola data lab, memverifikasi akun baru, dan memperbarui konten website.</li>
                    </ul>

                    <h3>2. Dosen</h3>
                    <p>Dosen memiliki hak untuk memantau kegiatan praktikum tanpa bisa merubah pengaturan teknis sistem.</p>
                    <ul>
                        <li><strong>Akses:</strong> Login melalui halaman depan website.</li>
                        <li><strong>Fungsi:</strong> Melihat siapa saja mahasiswa yang sedang di lab dan mengunduh laporan nilai/kehadiran.</li>
                    </ul>

                    <h3>3. Mahasiswa</h3>
                    <p>Pengguna terbanyak yang melakukan pengisian data harian.</p>
                    <ul>
                        <li><strong>Akses:</strong> Login melalui halaman depan website atau langsung Scan QR di pintu lab.</li>
                        <li><strong>Fungsi:</strong> Mengisi logbook, mengerjakan ujian keselamatan (pre-test), dan melihat riwayat praktikum sendiri.</li>
                    </ul>

                    [Placeholder Gambar: Diagram Peran Pengguna]
                ',
            ],
            [
                'title' => 'Panduan Detail: Tugas Administrator',
                'category' => 'Manajemen Pengguna',
                'order' => 2,
                'content' => '
                    <h2>Apa yang Harus Dilakukan Admin?</h2>
                    <p>Sebagai Admin, tugas Anda adalah memastikan sistem berjalan tertib. Berikut detail tindakannya:</p>
                    
                    <h3>1. Verifikasi Pengguna Baru (Wajib)</h3>
                    <p>Setiap ada mahasiswa atau dosen yang mendaftar, mereka tidak bisa login secara otomatis. Anda harus:</p>
                    <ol>
                        <li>Buka menu <strong>Sistem > User Belum Verifikasi</strong>.</li>
                        <li>Cek apakah nama dan NIM/NIP tersebut benar anggota jurusan kita.</li>
                        <li>Klik tombol <strong>Verifikasi</strong>.</li>
                    </ol>

                    <h3>2. Manajemen Laboratorium</h3>
                    <p>Jika ada penambahan alat atau perubahan nama lab, lakukan di menu <strong>Laboratorium</strong>. Pastikan setiap lab memiliki QR Code yang tertempel di pintu fisik agar mahasiswa bisa men-scan-nya.</p>

                    <h3>3. Audit Log (Keamanan)</h3>
                    <p>Selalu pantau menu <strong>Admin Logs</strong> seminggu sekali untuk melihat apakah ada aktivitas mencurigakan dari akun admin lain (jika ada lebih dari satu admin).</p>

                    [Placeholder Gambar: Langkah Verifikasi User]
                ',
            ],
            [
                'title' => 'Panduan Detail: Hak Akses Dosen',
                'category' => 'Manajemen Pengguna',
                'order' => 3,
                'content' => '
                    <h2>Fungsi Khusus untuk Dosen</h2>
                    <p>Dosen tidak perlu masuk ke panel Admin yang rumit. Mereka cukup menggunakan halaman depan yang lebih sederhana.</p>
                    
                    <h3>1. Cara Login Dosen</h3>
                    <p>Dosen masuk menggunakan NIP dan password yang sudah terverifikasi. Jika belum bisa login, ingatkan mereka bahwa Admin perlu melakukan verifikasi terlebih dahulu.</p>

                    <h3>2. Memantau Praktikum Secara Real-Time</h3>
                    <p>Di dashboard dosen, akan muncul daftar mahasiswa yang sedang "Active" di laboratorium. Dosen dapat melihat aktivitas ini dari ruangan mereka tanpa harus ke lab secara fisik.</p>

                    <h3>3. Export Laporan per Mata Kuliah</h3>
                    <p>Dosen dapat memfilter data logbook berdasarkan mata kuliah yang mereka pegang, lalu mengunduhnya dalam format Excel untuk diolah menjadi nilai praktikum.</p>

                    [Placeholder Gambar: Tampilan Dashboard Dosen]
                ',
            ],
            [
                'title' => 'Panduan Detail: Hak Akses Mahasiswa',
                'category' => 'Manajemen Pengguna',
                'order' => 4,
                'content' => '
                    <h2>Fungsi Khusus untuk Mahasiswa</h2>
                    <p>Mahasiswa adalah pengguna yang paling sering berinteraksi dengan sistem.</p>
                    
                    <h3>1. Alur Masuk Lab</h3>
                    <p>Mahasiswa wajib memiliki akun. Jika belum, mereka harus mendaftar dan menunggu verifikasi admin. Setelah itu, mereka melakukan scan QR Code untuk membuka formulir logbook.</p>

                    <h3>2. Aturan Pre-Test</h3>
                    <p>Sistem akan memaksa mahasiswa mengerjakan kuis K3 jika mereka baru pertama kali masuk ke lab tersebut. Jika mereka gagal (skor rendah), mereka harus mengulang sampai lulus agar bisa mengisi logbook. Ini memastikan mereka paham keselamatan kerja.</p>

                    <h3>3. Riwayat Praktikum</h3>
                    <p>Mahasiswa memiliki halaman "Profil" yang berisi seluruh catatan kapan saja mereka masuk lab. Mereka bisa mendownload ini sebagai bukti kehadiran jika diminta oleh dosen.</p>

                    [Placeholder Gambar: Tampilan Pre-test Mahasiswa]
                ',
            ],
        ];

        foreach ($additionalDocs as $doc) {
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
