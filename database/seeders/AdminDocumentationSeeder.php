<?php

namespace Database\Seeders;

use App\Models\AdminDocumentation;
use Illuminate\Database\Seeder;

class AdminDocumentationSeeder extends Seeder
{
    public function run(): void
    {
        // Clean existing data to avoid confusion
        AdminDocumentation::truncate();

        $docs = [
            // CATEGORY: Kenalan dengan Sistem
            [
                'title' => 'Cara Memulai & Navigasi Dasar',
                'category' => 'Kenalan dengan Sistem',
                'order' => 1,
                'content' => '
                    <h2>Selamat Datang di Panel Admin K3</h2>
                    <p>Panel ini adalah pusat kendali untuk seluruh sistem K3 Laboratorium. Di sini Anda bisa mengatur data laboratorium, melihat aktivitas mahasiswa, hingga merubah isi konten di halaman depan website.</p>
                    
                    <h3>1. Cara Masuk (Login)</h3>
                    <p>Gunakan alamat email dan password admin yang telah diberikan. Jaga kerahasiaan data ini agar tidak disalahgunakan oleh pihak lain.</p>
                    
                    <h3>2. Menu Navigasi (Sisi Kiri)</h3>
                    <p>Di sebelah kiri layar, Anda akan melihat daftar menu yang dikelompokkan berdasarkan fungsinya:</p>
                    <ul>
                        <li><strong>Laboratorium:</strong> Segala hal terkait operasional lab dan logbook.</li>
                        <li><strong>Akademik:</strong> Data mahasiswa, dosen, dan mata kuliah.</li>
                        <li><strong>Manajemen Konten:</strong> Isi website seperti FAQ, Video, dan File.</li>
                        <li><strong>Sistem:</strong> Pengaturan teknis dan keamanan.</li>
                    </ul>

                    [Placeholder Gambar: Tampilan Sidebar Navigasi]
                ',
            ],
            [
                'title' => 'Memahami Halaman Dashboard',
                'category' => 'Kenalan dengan Sistem',
                'order' => 2,
                'content' => '
                    <h2>Membaca Data di Dashboard</h2>
                    <p>Dashboard adalah halaman pertama yang Anda lihat. Ini adalah "Snapshot" dari kondisi sistem saat ini.</p>
                    
                    <h3>1. Kartu Statistik</h3>
                    <p>Di bagian atas terdapat angka-angka penting seperti jumlah total mahasiswa terdaftar, jumlah laboratorium, dan total logbook yang sudah masuk.</p>
                    
                    <h3>2. Grafik Aktivitas</h3>
                    <p>Grafik ini menunjukkan tren penggunaan laboratorium dari waktu ke waktu. Jika grafik naik, berarti lab sedang sering digunakan.</p>
                    
                    <h3>3. Widget Aktivitas Terbaru</h3>
                    <p>Di bagian bawah terdapat daftar logbook terbaru dan catatan admin terbaru. Ini memudahkan Anda memantau apa yang baru saja terjadi di sistem.</p>

                    [Placeholder Gambar: Penjelasan Bagian-Bagian Dashboard]
                ',
            ],

            // CATEGORY: Alur Pengguna (Front-end)
            [
                'title' => 'Alur Mahasiswa: Pendaftaran hingga Praktikum',
                'category' => 'Alur Pengguna (Front-end)',
                'order' => 1,
                'content' => '
                    <h2>Bagaimana Mahasiswa Menggunakan Aplikasi?</h2>
                    <p>Penting bagi Admin untuk memahami pengalaman mahasiswa agar bisa membantu jika mereka mengalami kesulitan.</p>
                    
                    <h3>1. Pendaftaran Akun</h3>
                    <p>Mahasiswa mendaftar melalui halaman depan dengan mengisi NIM, Nama, dan Kelas. Setelah mendaftar, mereka <strong>BELUM BISA LOGIN</strong> sampai Anda memverifikasinya di panel admin (Menu Sistem > User Belum Verifikasi).</p>
                    
                    <h3>2. Persiapan Praktikum (Scan QR)</h3>
                    <p>Saat akan masuk lab, mahasiswa membuka aplikasi dan men-scan stiker QR Code yang tertempel di pintu lab. Ini akan langsung membuka halaman Logbook untuk lab tersebut.</p>
                    
                    <h3>3. Safety Pre-test (Ujian Keselamatan)</h3>
                    <p>Jika mahasiswa baru pertama kali masuk ke lab tersebut, sistem akan menampilkan 5-10 pertanyaan singkat tentang keselamatan kerja di lab tersebut. Mereka harus menjawab dengan benar sebelum bisa lanjut mengisi logbook.</p>
                    
                    <h3>4. Mengisi Logbook Digital</h3>
                    <p>Mahasiswa mengisi jam masuk, alat yang digunakan, dan rencana aktivitas. Saat selesai, mereka akan mengisi jam keluar.</p>

                    [Placeholder Gambar: Tampilan HP Mahasiswa Scan QR & Pre-test]
                ',
            ],
            [
                'title' => 'Alur Dosen: Pemantauan & Laporan',
                'category' => 'Alur Pengguna (Front-end)',
                'order' => 2,
                'content' => '
                    <h2>Peran Dosen dalam Sistem</h2>
                    <p>Dosen memiliki akses khusus di halaman depan untuk memantau kegiatan mahasiswa di laboratorium.</p>
                    
                    <h3>1. Login Dosen</h3>
                    <p>Dosen login menggunakan NIP mereka. Sama seperti mahasiswa, akun dosen juga perlu diverifikasi oleh Admin terlebih dahulu.</p>
                    
                    <h3>2. Memantau Logbook</h3>
                    <p>Dosen dapat melihat daftar mahasiswa yang sedang aktif di laboratorium secara real-time. Ini membantu dosen memastikan tidak ada mahasiswa yang praktikum tanpa pengawasan atau melebihi kapasitas lab.</p>
                    
                    <h3>3. Mengambil Laporan (Export)</h3>
                    <p>Dosen dapat mendownload riwayat logbook mahasiswa dalam format Excel/PDF untuk kebutuhan administrasi nilai atau pelaporan jurusan.</p>

                    [Placeholder Gambar: Tampilan Dashboard Dosen di Halaman Depan]
                ',
            ],

            // CATEGORY: Buku Harian Lab (Operasional)
            [
                'title' => 'Mengelola Data Laboratorium',
                'category' => 'Buku Harian Lab (Operasional)',
                'order' => 1,
                'content' => '
                    <h2>Menambah atau Merubah Data Lab</h2>
                    <p>Setiap laboratorium di gedung ini harus terdaftar di sistem agar mahasiswa bisa mengisi logbook.</p>
                    
                    <h3>Langkah-langkah:</h3>
                    <ol>
                        <li>Buka menu <strong>Laboratorium > Laboratorium</strong>.</li>
                        <li>Klik tombol <strong>Tambah</strong> untuk memasukkan lab baru.</li>
                        <li>Isi Nama Lab, Kode Lab (unik), dan Kapasitas.</li>
                        <li><strong>Penting:</strong> Upload foto lab yang bagus agar mahasiswa tidak salah mengenali ruangan.</li>
                    </ol>

                    <h3>Mencetak QR Code</h3>
                    <p>Setiap lab memiliki QR Code unik. Mahasiswa akan men-scan kode ini untuk masuk ke halaman logbook.</p>
                    <p>Klik tombol <strong>View</strong> pada salah satu lab, lalu cari bagian QR Code untuk mendownload atau mencetaknya.</p>

                    [Placeholder Gambar: Tombol Tambah Lab & Area QR Code]
                ',
            ],
            [
                'title' => 'Validasi & Export Logbook',
                'category' => 'Buku Harian Lab (Operasional)',
                'order' => 2,
                'content' => '
                    <h2>Memantau Logbook Mahasiswa</h2>
                    <p>Setiap kali mahasiswa praktikum, mereka wajib mengisi logbook digital ini.</p>
                    
                    <h3>1. Melihat Daftar Logbook</h3>
                    <p>Buka menu <strong>Laboratorium > Logbook</strong>. Anda bisa melihat siapa yang masuk ke lab mana, pada jam berapa, dan menggunakan alat apa saja.</p>
                    
                    <h3>2. Export Data (Laporan)</h3>
                    <p>Jika Anda butuh laporan bulanan untuk jurusan:</p>
                    <ol>
                        <li>Klik tombol <strong>Export</strong> di halaman daftar logbook.</li>
                        <li>Pilih format (Excel atau PDF).</li>
                        <li>File akan otomatis terdownload ke komputer Anda.</li>
                    </ol>

                    [Placeholder Gambar: Daftar Logbook & Tombol Export]
                ',
            ],

            // CATEGORY: Mengatur Isi Website (Konten)
            [
                'title' => 'Update Video Safety & FAQ',
                'category' => 'Mengatur Isi Website (Konten)',
                'order' => 1,
                'content' => '
                    <h2>Merubah Konten Edukasi</h2>
                    <p>Website bagian depan perlu selalu diupdate agar informasi K3 tetap relevan.</p>
                    
                    <h3>1. Mengganti Video Safety</h3>
                    <p>Buka <strong>Manajemen Konten > Video Safety</strong>. Masukkan judul dan link video (dari YouTube atau server lokal). Video ini yang akan muncul di halaman utama untuk dipelajari mahasiswa.</p>
                    
                    <h3>2. Mengelola FAQ (Tanya Jawab)</h3>
                    <p>Jika banyak mahasiswa menanyakan hal yang sama, masukkan ke menu <strong>Faqs</strong>. Tambahkan pertanyaan dan jawaban yang jelas.</p>

                    [Placeholder Gambar: Form Input Video & FAQ]
                ',
            ],
            [
                'title' => 'Manajemen File Unduhan',
                'category' => 'Mengatur Isi Website (Konten)',
                'order' => 2,
                'content' => '
                    <h2>Menyediakan SOP & Formulir</h2>
                    <p>Di halaman depan terdapat tombol "Unduhan". Di sini tempat Anda menaruh file-file penting.</p>
                    
                    <h3>Langkah-langkah:</h3>
                    <ol>
                        <li>Buka <strong>Manajemen Konten > File Unduhan</strong>.</li>
                        <li>Klik <strong>Tambah</strong>.</li>
                        <li>Isi judul file (misal: "SOP Penggunaan Osiloskop").</li>
                        <li>Pilih kategori (SOP, Modul, atau Formulir).</li>
                        <li>Upload file-nya (PDF/Word).</li>
                    </ol>

                    [Placeholder Gambar: Cara Upload File Unduhan]
                ',
            ],

            // CATEGORY: Data Sekolah (Akademik)
            [
                'title' => 'Manajemen Mahasiswa & Dosen',
                'category' => 'Data Sekolah (Akademik)',
                'order' => 1,
                'content' => '
                    <h2>Mengelola Akun Pengguna</h2>
                    <p>Hanya mahasiswa dan dosen yang terdaftar yang bisa menggunakan fitur penuh di sistem ini.</p>
                    
                    <h3>1. Mendaftarkan Mahasiswa Baru</h3>
                    <p>Biasanya mahasiswa mendaftar sendiri dari halaman depan. Namun jika perlu input manual, gunakan menu <strong>Akademik > Mahasiswa</strong>.</p>
                    
                    <h3>2. Reset Password</h3>
                    <p>Jika mahasiswa lupa password, Anda bisa mengedit data mereka dan memasukkan password baru di bagian kolom password.</p>

                    [Placeholder Gambar: Menu Data Mahasiswa]
                ',
            ],

            // CATEGORY: Kunci & Gembok (Sistem)
            [
                'title' => 'Verifikasi Pengguna Baru',
                'category' => 'Kunci & Gembok (Sistem)',
                'order' => 1,
                'content' => '
                    <h2>Menyetujui Pendaftaran Akun</h2>
                    <p>Demi keamanan, setiap orang yang baru mendaftar tidak bisa langsung login. Anda harus memeriksanya terlebih dahulu.</p>
                    
                    <h3>Cara Verifikasi:</h3>
                    <ol>
                        <li>Cek menu <strong>Sistem > User Belum Verifikasi</strong>.</li>
                        <li>Lihat nama dan NIM/NIP yang mendaftar. Jika datanya valid (benar mahasiswa kita), klik tombol <strong>Verifikasi</strong>.</li>
                        <li>Setelah diklik, barulah mereka bisa login ke aplikasi.</li>
                    </ol>

                    [Placeholder Gambar: Daftar User Menunggu Verifikasi]
                ',
            ],
            [
                'title' => 'Keamanan & Log Aktivitas',
                'category' => 'Kunci & Gembok (Sistem)',
                'order' => 2,
                'content' => '
                    <h2>Melacak Jejak Digital</h2>
                    <p>Sistem ini mencatat setiap perubahan penting untuk menghindari penyalahgunaan akses.</p>
                    
                    <h3>1. Admin Logs</h3>
                    <p>Di menu <strong>Sistem > Admin Logs</strong>, Anda bisa melihat siapa yang menghapus data lab, siapa yang mengubah password, dsb. Data ini tidak bisa dihapus dan menjadi bukti kuat jika terjadi masalah.</p>
                    
                    <h3>2. System Settings</h3>
                    <p>Digunakan untuk merubah nama sistem atau pengaturan dasar lainnya. Disarankan tidak merubah ini tanpa koordinasi dengan tim teknis.</p>

                    [Placeholder Gambar: Tampilan Log Aktivitas Admin]
                ',
            ],
        ];

        foreach ($docs as $doc) {
            AdminDocumentation::updateOrCreate(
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
