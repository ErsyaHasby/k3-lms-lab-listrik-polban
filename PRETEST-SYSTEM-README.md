# Sistem Pretest Per Praktikum

## 📋 Deskripsi
Sistem pretest telah diupgrade untuk mendukung soal yang berbeda untuk setiap praktikum. Setiap praktikum dapat memiliki soal pretest spesifik, atau menggunakan soal umum jika tidak ada soal khusus.

## 🔧 Perubahan yang Dilakukan

### 1. Database Schema
- **Kolom baru**: `practicum_id` (nullable) ditambahkan ke tabel `pretest_questions`
- **Foreign Key**: Relasi ke tabel `practicums`
- **Logic**: 
  - Jika `practicum_id` = NULL → soal umum untuk semua praktikum
  - Jika `practicum_id` = [id] → soal khusus untuk praktikum tertentu

### 2. Backend (Laravel)
- **Model PretestQuestion**: Ditambahkan relasi `belongsTo(Practicum::class)`
- **Model Practicum**: Ditambahkan relasi `hasMany(PretestQuestion::class)`
- **Controller**:
  - Method `questions()` menerima parameter `practicum_id`
  - Method `submit()` memvalidasi jawaban berdasarkan `practicum_id`
  - Jika practicum_id diberikan → load soal khusus + soal umum
  - Jika tidak ada practicum_id → load hanya soal umum

### 3. Frontend (React/TypeScript)
- **Pretest.tsx**: 
  - Extract `practicum_id` dari URL parameter `redirect`
  - Pass `practicum_id` ke API saat load questions
  - Pass `practicum_id` saat submit jawaban
- **api.ts**: Update endpoint `getQuestions()` untuk accept parameter

### 4. Migration Files
- `2026_04_23_170001_create_pretest_questions_table.php` (existing)
- `2026_06_06_112102_add_practicum_id_to_pretest_questions_table.php` (new)

## 📝 Cara Kerja

### Flow User:
1. User masuk ke halaman praktikum tertentu (misal: `/practicum/9`)
2. Jika belum lulus pretest, redirect ke `/pretest?nim=...&name=...&redirect=/practicum/9`
3. Frontend extract practicum_id dari redirect URL (misal: `9`)
4. Load soal pretest khusus untuk practicum_id=9 + soal umum
5. Submit jawaban dengan practicum_id
6. Backend validasi berdasarkan soal yang sesuai

### API Endpoints:

**GET** `/api/v1/pretest/questions?practicum_id={id}`
- Response: Soal khusus praktikum + soal umum

**POST** `/api/v1/pretest/submit`
```json
{
  "nim": "123456789",
  "name": "Nama Mahasiswa",
  "answers": {"1": "A", "2": "B", ...},
  "practicum_id": 9
}
```

## 📚 Data Pretest

### Soal Umum (practicum_id = NULL)
15 soal K3 umum yang berlaku untuk semua praktikum:
- Rambu keselamatan
- Safety meeting
- APD dasar
- APAR
- Prosedur keselamatan umum
- dll.

File: `instruksi-k3-sja.sql`

### Soal Khusus: Pengendalian Daya Mesin Listrik (practicum_id = 9)
15 soal khusus tentang:
- Sistem pengendalian motor
- Kontaktor & TOR
- DOL Starter
- Star-Delta Starter
- Forward-Reverse Control
- Interlock & Safety
- dll.

File: `pretest-pengendalian-daya-mesin-listrik.sql`

## 🚀 Cara Menambah Soal untuk Praktikum Baru

### 1. Via Seeder (Recommended)
```php
// database/seeders/PretestQuestion{NamaPraktikum}Seeder.php
$questions = [
    [
        'practicum_id' => 9, // ID praktikum
        'question' => 'Pertanyaan...',
        'option_a' => 'Pilihan A',
        'option_b' => 'Pilihan B',
        'option_c' => 'Pilihan C',
        'option_d' => 'Pilihan D',
        'correct_answer' => 'B', // A/B/C/D
        'order' => 1,
    ],
    // ... soal lainnya
];
```

Run: `php artisan db:seed --class=PretestQuestion{NamaPraktikum}Seeder`

### 2. Via SQL Direct
```sql
INSERT INTO `pretest_questions` 
(`practicum_id`, `question`, `option_a`, `option_b`, `option_c`, `option_d`, `correct_answer`, `order`, `created_at`, `updated_at`) 
VALUES
(9, 'Pertanyaan...', 'A', 'B', 'C', 'D', 'B', 1, NOW(), NOW());
```

### 3. Via Filament Admin Panel
Login → Pretest Questions → Create New → Pilih Practicum

## ✅ Testing

### Test Soal Umum
```
URL: http://localhost/pretest?nim=123456789&name=Test&redirect=/
Result: Load soal umum (practicum_id = NULL)
```

### Test Soal Khusus Practicum 9
```
URL: http://localhost/pretest?nim=123456789&name=Test&redirect=/practicum/9
Result: Load soal practicum 9 + soal umum
```

## 🔍 Troubleshooting

### Masalah: Semua jawaban benar tapi skor 0
**Solusi**: Debug sudah ditambahkan di controller dengan `\Log::debug()`. Check file:
```
storage/logs/laravel.log
```

### Masalah: Soal tidak muncul
1. Check apakah migration sudah run: `php artisan migrate:status`
2. Check data di database: `SELECT * FROM pretest_questions WHERE practicum_id = 9`
3. Check frontend console untuk error API

### Masalah: Jawaban tidak match
1. Pastikan `correct_answer` di database hanya 1 huruf kapital (A/B/C/D)
2. Check tidak ada whitespace/karakter tersembunyi
3. Backend sudah handle trim() dan uppercase conversion

## 📊 Database Structure

```
pretest_questions
├── id (PK)
├── practicum_id (FK, nullable)
├── question (text)
├── option_a (string)
├── option_b (string)
├── option_c (string)
├── option_d (string)
├── correct_answer (char, 1)
├── order (integer)
├── created_at
└── updated_at
```

## 🎯 Fitur Mendatang
- [ ] Timer per praktikum (beda waktu untuk tiap praktikum)
- [ ] Randomize soal
- [ ] Bank soal dengan pilihan random
- [ ] Difficulty level (easy/medium/hard)
- [ ] Analytics per praktikum

---

**Author**: Muhammad Zaidan  
**Last Updated**: June 6, 2026
