-- Pretest Questions untuk Praktikum: Pengendalian Daya Mesin Listrik (practicum_id = 9)
-- Total: 15 Soal

-- Soal-soal ini khusus untuk praktikum Pengendalian Daya Mesin Listrik
-- Soal pretest umum (practicum_id = NULL) tetap berlaku untuk praktikum lainnya

INSERT INTO `pretest_questions` (`practicum_id`, `question`, `option_a`, `option_b`, `option_c`, `option_d`, `correct_answer`, `order`, `created_at`, `updated_at`) VALUES
(9, 'Sebelum melakukan instalasi sistem pengendalian motor, langkah pertama yang harus dilakukan adalah', 'Menyalakan motor terlebih dahulu', 'Memastikan sumber daya listrik dalam keadaan mati (OFF)', 'Menghubungkan kabel kontrol', 'Memasang kontaktor', 'B', 1, NOW(), NOW()),
(9, 'Alat pelindung diri (APD) yang wajib digunakan saat praktikum pengendalian motor adalah', 'Sarung tangan karet dan sepatu safety', 'Hanya sarung tangan', 'Hanya sepatu safety', 'Tidak perlu APD', 'A', 2, NOW(), NOW()),
(9, 'Fungsi utama kontaktor dalam sistem pengendalian motor adalah', 'Mengatur kecepatan motor', 'Menghubungkan dan memutuskan arus utama motor', 'Melindungi motor dari overload', 'Mengubah arah putaran motor', 'B', 3, NOW(), NOW()),
(9, 'Thermal overload relay (TOR) berfungsi untuk', 'Mempercepat putaran motor', 'Melindungi motor dari beban lebih', 'Mengatur tegangan motor', 'Menghubungkan sumber daya', 'B', 4, NOW(), NOW()),
(9, 'Rangkaian DOL (Direct On Line) starter digunakan untuk', 'Menjalankan motor secara langsung dengan tegangan penuh', 'Mengurangi tegangan starting', 'Membalikkan arah putaran motor', 'Mengatur kecepatan motor', 'A', 5, NOW(), NOW()),
(9, 'Saat terjadi trip pada thermal overload relay, tindakan yang benar adalah', 'Langsung mereset dan menyalakan kembali', 'Memeriksa penyebab overload sebelum mereset', 'Melepas thermal overload relay', 'Mengganti dengan yang baru', 'B', 6, NOW(), NOW()),
(9, 'Pushbutton NC (Normally Closed) dalam rangkaian kontrol berfungsi sebagai', 'Tombol start', 'Tombol stop atau emergency stop', 'Lampu indikator', 'Sensor gerak', 'B', 7, NOW(), NOW()),
(9, 'Interlock dalam sistem pengendalian motor digunakan untuk', 'Mempercepat motor', 'Mencegah operasi yang saling bertentangan', 'Menghemat energi', 'Meningkatkan torsi motor', 'B', 8, NOW(), NOW()),
(9, 'Sebelum melakukan troubleshooting pada rangkaian kontrol motor, hal yang harus dilakukan adalah', 'Memeriksa dengan tangan langsung', 'Memastikan sistem sudah de-energized dan menggunakan multimeter', 'Langsung mengganti komponen yang rusak', 'Menyalakan motor untuk testing', 'B', 9, NOW(), NOW()),
(9, 'Star-delta starter digunakan untuk mengurangi', 'Suhu motor', 'Kecepatan motor', 'Arus starting motor', 'Frekuensi motor', 'C', 10, NOW(), NOW()),
(9, 'MCB (Miniature Circuit Breaker) dalam rangkaian kontrol berfungsi sebagai', 'Pengatur kecepatan', 'Proteksi terhadap arus hubung singkat', 'Sensor suhu', 'Indikator tegangan', 'B', 11, NOW(), NOW()),
(9, 'Forward-Reverse motor control memerlukan', '1 kontaktor', '2 kontaktor dengan interlock', '3 kontaktor', 'Tidak perlu kontaktor', 'B', 12, NOW(), NOW()),
(9, 'Holding contact (self-holding) dalam rangkaian kontrol berfungsi untuk', 'Memutus rangkaian', 'Mempertahankan kondisi ON setelah pushbutton start dilepas', 'Mengatur waktu delay', 'Melindungi motor', 'B', 13, NOW(), NOW()),
(9, 'Jika motor 3 fasa berputar terbalik, yang harus dilakukan adalah', 'Mengganti motor', 'Menukar 2 fasa dari 3 fasa supply', 'Menambah resistor', 'Mengurangi tegangan', 'B', 14, NOW(), NOW()),
(9, 'Setelah selesai praktikum, langkah terakhir yang harus dilakukan adalah', 'Langsung meninggalkan lab', 'Mematikan semua sumber daya dan merapikan komponen', 'Membiarkan rangkaian tetap tersambung', 'Hanya mematikan motor saja', 'B', 15, NOW(), NOW());
