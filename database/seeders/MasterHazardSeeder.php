<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class MasterHazardSeeder extends Seeder
{
    public function run(): void
    {
        $hazards = [
            ['title' => 'Tracing Kabel', 'description' => 'Proses identifikasi jalur kabel untuk memastikan sambungan antar komponen sudah benar dan jalur listrik terhubung sesuai diagram instalasi listrik.', 'icon' => 'fas fa-code-branch'],
            ['title' => 'Pemasangan Instalasi Pada Panel', 'description' => 'Proses penyusunan komponen, perakitan kabel (wiring), dan terminasi pada panel listrik untuk memastikan sistem distribusi tenaga bekerja dengan aman dan sesuai diagram.', 'icon' => 'fas fa-microchip'],
            ['title' => 'Pemasangan Instalasi Pada Motor Listrik', 'description' => 'Proses penyambungan kabel daya dan sistem kontrol ke terminal motor untuk memastikan putaran, arah, serta perlindungan motor berjalan dengan aman dan sesuai spesifikasi.', 'icon' => 'fas fa-industry'],
            ['title' => 'Perakitan instalasi penerangan', 'description' => 'Proses pemasangan titik lampu, saklar, dan komponen pendukung untuk membentuk sistem pencahayaan yang aman, fungsional, dan sesuai dengan standar instalasi kelistrikan.', 'icon' => 'fas fa-lightbulb'],
            ['title' => 'Perakitan instalasi panel', 'description' => 'Proses penyusunan komponen kendali dan proteksi, pengabelan (wiring), serta terminasi pada panel listrik untuk memastikan sistem distribusi tenaga bekerja dengan aman sesuai spesifikasi teknis.', 'icon' => 'fas fa-tachometer-alt'],
            ['title' => 'Pengujian instalasi', 'description' => 'Proses pemeriksaan dan pengetesan sistem kelistrikan untuk memastikan setiap komponen berfungsi dengan benar serta aman dioperasikan sesuai dengan diagram pengawatan.', 'icon' => 'fas fa-check-circle'],
            ['title' => 'Pemasangan rangkaian kontrol/daya', 'description' => 'Proses menghubungkan kabel daya (untuk tenaga) dan kabel kontrol (untuk perintah) agar sistem bisa bekerja sesuai perencanaan', 'icon' => 'fas fa-project-diagram'],
            ['title' => 'Pengujian MCB 1 Fasa (Kontrol)', 'description' => 'Proses mencoba menguji kinerja MCB untuk memastikan perangkat proteksi ini dapat memutus aliran listrik secara otomatis saat terjadi gangguan, demi menjaga keamanan rangkaian kontrol.', 'icon' => 'fas fa-shield-alt'],
            ['title' => 'Pengamatan data dan pengujian', 'description' => 'Proses mencatat hasil pengukuran dan kinerja sistem selama pengujian untuk memastikan data yang diperoleh akurat dan sesuai dengan kondisi kerja sebenarnya.', 'icon' => 'fas fa-chart-line'],
            ['title' => 'Perakitan rangkaian proteksi', 'description' => 'Proses merakit komponen pengaman agar sistem kelistrikan terlindungi dari kerusakan jika terjadi gangguan seperti beban lebih atau hubung singkat.', 'icon' => 'fas fa-shield-virus'],
            ['title' => 'Penyambungan ke sumber', 'description' => 'Proses menghubungkan rangkaian yang sudah dirakit ke sumber listrik agar sistem siap untuk diuji dan dijalankan.', 'icon' => 'fas fa-plug'],
            ['title' => 'Pengujian MCB & dummy load', 'description' => 'Proses menguji kinerja MCB dengan memberikan beban (dummy load) untuk memastikan sistem proteksi bekerja tepat waktu saat terjadi gangguan.', 'icon' => 'fas fa-tasks'],
            ['title' => 'Pengamatan sistem proteksi', 'description' => 'Proses memantau dan mencatat cara kerja sistem pengaman saat kondisi normal maupun saat terjadi gangguan untuk memastikan proteksi bekerja dengan handal.', 'icon' => 'fas fa-eye'],
            ['title' => 'Pemeriksaan kondisi fisik motor listrik', 'description' => 'Proses mengecek kondisi fisik motor secara visual untuk memastikan tidak ada bagian yang rusak, berkarat, atau longgar sebelum motor dioperasikan.', 'icon' => 'fas fa-search'],
            ['title' => 'Pengukuran resistansi isolasi menggunakan insulation tester', 'description' => 'Proses mengecek kualitas lapisan isolasi pada belitan motor menggunakan insulation tester untuk memastikan tidak ada kebocoran arus yang berbahaya.', 'icon' => 'fas fa-charging-station'],
            ['title' => 'Pemeriksaan kontinuitas belitan motor dengan multimeter', 'description' => 'Proses mengecek kondisi belitan di dalam motor menggunakan multimeter untuk memastikan kumparan dalam keadaan baik dan tidak ada yang putus.', 'icon' => 'fas fa-ruler-combined'],
            ['title' => 'Penyambungan motor ke sumber listrik', 'description' => 'Proses menghubungkan kabel daya motor ke sumber listrik dengan benar dan aman agar motor siap untuk dijalankan.', 'icon' => 'fas fa-power-off'],
            ['title' => 'Pengujian motor tanpa beban', 'description' => 'Proses mencoba menjalankan motor dalam kondisi tanpa beban untuk memastikan putaran, suara, dan arus motor sudah berjalan normal sesuai spesifikasinya.', 'icon' => 'fas fa-cogs'],
            ['title' => 'Pemasangan rangkaian', 'description' => 'Proses menyusun dan menghubungkan komponen-komponen listrik sesuai dengan diagram agar menjadi satu kesatuan sistem yang siap bekerja.', 'icon' => 'fas fa-cube'],
            ['title' => 'Pengujian rangkaian', 'description' => 'Proses mencoba menjalankan sistem yang sudah dirakit untuk memastikan semua fungsi berjalan dengan normal dan aman.', 'icon' => 'fas fa-vial'],
            ['title' => 'Pengamatan dan pencatatan data', 'description' => 'Proses memantau kinerja sistem selama pengujian serta mencatat hasil pengukuran sebagai bukti bahwa rangkaian bekerja sesuai spesifikasi.', 'icon' => 'fas fa-table'],
            ['title' => 'Persiapan dan Pengecekan Alat', 'description' => 'Proses memastikan semua peralatan yang akan digunakan dalam kondisi baik, lengkap, dan aman sebelum memulai pekerjaan.', 'icon' => 'fas fa-tools'],
            ['title' => 'Operasi Kubikel (LBS/CB/DS)', 'description' => 'Proses mengoperasikan komponen utama pada kubikel, seperti memutus atau menyambungkan aliran listrik menggunakan Load Break Switch (LBS), Circuit Breaker (CB), atau Disconnecting Switch (DS).', 'icon' => 'fas fa-bolt'],
            ['title' => 'Melepas/Memasang Earthing Switch (ES)', 'description' => 'Proses mengamankan rangkaian dengan menghubungkan sistem ke tanah (grounding) untuk memastikan tidak ada sisa tegangan saat dilakukan pemeliharaan.', 'icon' => 'fas fa-ground'],
            ['title' => 'Pengujian Tahanan Isolasi (Megger)', 'description' => 'Proses menguji kualitas isolasi kabel atau komponen listrik menggunakan Megger untuk memastikan tidak ada kebocoran arus yang bisa menyebabkan hubung singkat.', 'icon' => 'fas fa-waveform'],
            ['title' => 'Pengukuran Bushing & Lilitan Trafo', 'description' => 'Proses mengecek kondisi bushing (terminal isolator) dan kumparan (lilitan) pada trafo untuk memastikan komponen utama trafo dalam keadaan baik dan siap bekerja.', 'icon' => 'fas fa-transformer'],
        ];

        foreach ($hazards as $hazard) {
            \App\Models\MasterHazard::create($hazard);
        }
    }
}
