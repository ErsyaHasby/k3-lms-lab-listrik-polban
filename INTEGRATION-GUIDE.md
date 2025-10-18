# 🚀 React + Laravel Integration Guide - K3 Lab System

## ✅ Integrasi Selesai!

Semua file React dari `lab-safe-flow-main` telah berhasil diintegrasikan dengan Laravel backend.

---

## 📁 Struktur Proyek

```
instruksi-k3-lab/
├── app/
│   ├── Http/Controllers/Api/
│   │   ├── LabController.php          ✅ API untuk Labs
│   │   ├── CourseController.php       ✅ API untuk Courses
│   │   └── PracticumController.php    ✅ API untuk Practicums & Logbook
│   └── Models/
│       ├── Lab.php                    ✅ Updated dengan relationship
│       ├── Course.php
│       └── Practicum.php
├── routes/
│   ├── api.php                        ✅ API routes (/api/v1/*)
│   └── web.php                        ✅ React SPA routes
├── resources/
│   ├── js/
│   │   ├── spa/                       ✅ React SPA (NEW!)
│   │   │   ├── main.tsx
│   │   │   ├── App.tsx
│   │   │   ├── index.css
│   │   │   ├── components/
│   │   │   │   ├── QRScanner.tsx
│   │   │   │   ├── ui/              (shadcn/ui components)
│   │   │   │   └── practicum/
│   │   │   ├── pages/
│   │   │   │   ├── Labs.tsx         ✅ Modified (copyright, button, random practicums)
│   │   │   │   ├── PracticumsList.tsx ✅ NEW!
│   │   │   │   ├── Modules.tsx
│   │   │   │   ├── Practicum.tsx
│   │   │   │   └── NotFound.tsx
│   │   │   ├── hooks/
│   │   │   │   ├── use-toast.ts
│   │   │   │   └── use-mobile.tsx
│   │   │   └── lib/
│   │   │       ├── utils.ts
│   │   │       └── api.ts           ✅ API service layer
│   │   └── app.jsx                  (Inertia - untuk authenticated users)
│   └── views/
│       └── spa.blade.php             ✅ React SPA entry point
├── package.json                      ✅ Updated dengan React dependencies
├── vite.config.js                    ✅ Configured untuk React + TypeScript
├── tailwind.config.js                ✅ Merged theme dari lab-safe-flow-main
└── tsconfig.json                     ✅ TypeScript configuration
```

---

## 🎯 Fitur yang Telah Diimplementasikan

### 1. ✅ Backend API
- **Labs API**: GET `/api/v1/labs`, GET `/api/v1/labs/{id}`
- **Courses API**: GET `/api/v1/labs/{labId}/courses`, GET `/api/v1/courses/{id}`
- **Practicums API**: 
  - GET `/api/v1/practicums` - Semua praktikum
  - GET `/api/v1/practicums/random` - 3 praktikum acak
  - GET `/api/v1/practicums/{id}` - Detail praktikum
  - POST `/api/v1/practicums/{id}/logbook` - Submit logbook

### 2. ✅ Frontend React SPA (Public Pages)
- **Landing Page** (`/`) - Labs.tsx
  - ✅ Hero section dengan gradient background
  - ✅ Button "Lihat Laboratorium" dengan warna yang lebih kontras
  - ✅ QR Scanner button yang berfungsi
  - ✅ Features section
  - ✅ Labs grid (data dari API)
  - ✅ **Random 3 Practicums** section dengan button "Lihat Semua"
  - ✅ **Copyright footer dengan Jejak Creative**
  
- **Practicums List Page** (`/practicums`) - PracticumsList.tsx
  - ✅ Menampilkan semua praktikum
  - ✅ Grid layout dengan card design
  - ✅ Copyright footer

- **Lab Modules Page** (`/lab/{labId}`) - Modules.tsx
- **Practicum Detail** (`/practicum/{id}`) - Practicum.tsx
- **QR Scanner** - Integrated dengan camera permission

### 3. ✅ Routing Strategy
- **Public Routes** (React SPA): `/`, `/lab/*`, `/practicum/*`, `/practicums`
- **Authenticated Routes** (Inertia): `/dashboard`, `/profile`
- **Admin Panel** (Filament): `/admin`

---

## 🚀 Cara Menjalankan

### 1. Install Dependencies (Jika belum)
```bash
npm install
```

### 2. Build Assets
```bash
# Development (dengan hot reload)
npm run dev

# Production
npm run build
```

### 3. Jalankan Laravel Server
```bash
php artisan serve
```

### 4. Akses Aplikasi
- **Public Pages (React SPA)**: http://127.0.0.1:8000
- **Admin Panel (Filament)**: http://127.0.0.1:8000/admin
- **Dashboard (Inertia)**: http://127.0.0.1:8000/dashboard

---

## 🎨 Modifikasi yang Telah Dilakukan

### 1. **Copyright Footer - Jejak Creative**
Lokasi: `resources/js/spa/pages/Labs.tsx` (line 280-292)
```tsx
<div className="text-center text-xs text-primary-foreground/60">
  <p>
    Developed with ❤️ by{" "}
    <a 
      href="https://jejak-zaidan.vercel.app" 
      target="_blank" 
      rel="noopener noreferrer"
      className="font-semibold hover:text-primary-foreground transition-colors underline"
    >
      Jejak Creative
    </a>
    {" "}© 2025
  </p>
</div>
```

### 2. **Fixed Button "Lihat Laboratorium"**
Lokasi: `resources/js/spa/pages/Labs.tsx` (line 115-122)
```tsx
<Button 
  size="lg" 
  variant="outline"
  className="border-2 border-white bg-white/10 text-white hover:bg-white hover:text-primary font-semibold transition-all"
  asChild
>
  <a href="#labs">Lihat Laboratorium</a>
</Button>
```
**Perubahan**: Background semi-transparent, text putih, hover menjadi putih solid dengan text primary.

### 3. **Random 3 Practicums Section**
Lokasi: `resources/js/spa/pages/Labs.tsx` (line 189-238)
- Menggunakan API `/api/v1/practicums/random`
- Menampilkan 3 praktikum acak
- Button "Lihat Semua Praktikum" mengarah ke `/practicums`

### 4. **QR Scanner Integration**
Lokasi: `resources/js/spa/pages/Labs.tsx` (line 56-61)
```tsx
const handleQRScanSuccess = (decodedText: string) => {
  const match = decodedText.match(/\/practicum\/(\d+)/);
  if (match) {
    const practicumId = match[1];
    navigate(`/practicum/${practicumId}`);
  }
};
```
**Fungsi**: Scan QR code → Extract practicum ID → Navigate ke halaman practicum

---

## 🔧 Konfigurasi Penting

### Vite Config (`vite.config.js`)
```js
export default defineConfig({
    plugins: [
        laravel({
            input: [
                'resources/js/app.jsx',      // Inertia
                'resources/js/spa/main.tsx'  // React SPA
            ],
            refresh: true,
        }),
        react(),
    ],
    resolve: {
        alias: {
            '@': path.resolve(__dirname, './resources/js/spa'),
        },
    },
});
```

### Tailwind Config (`tailwind.config.js`)
- ✅ Dark mode support
- ✅ Custom gradients (gradient-hero, gradient-card, dll)
- ✅ Custom shadows (shadow-card, shadow-glow)
- ✅ Custom colors (primary, secondary, accent, dll)

---

## 📝 API Endpoints

### Labs
```
GET /api/v1/labs
Response: { success: true, data: [...] }

GET /api/v1/labs/{id}
Response: { success: true, data: {..., courses: [...]} }
```

### Courses
```
GET /api/v1/labs/{labId}/courses
Response: { success: true, data: [...] }

GET /api/v1/courses/{id}
Response: { success: true, data: {..., practicums: [...]} }
```

### Practicums
```
GET /api/v1/practicums
Response: { success: true, data: [...] }

GET /api/v1/practicums/random
Response: { success: true, data: [3 random practicums] }

GET /api/v1/practicums/{id}
Response: { 
  success: true, 
  data: {
    ...practicum,
    course: {...},
    masterInstructions: [...],
    masterHazards: [...],
    masterItems: [...],
    masterHazardAnalyses: [...]
  }
}

POST /api/v1/practicums/{id}/logbook
Body: { student_name: string, student_nim: string }
Response: { success: true, message: "Logbook berhasil disimpan", data: {...} }
```

---

## 🐛 Troubleshooting

### 1. Error: "Cannot find module '@/components/ui/...'"
**Solusi**: Pastikan semua file di `resources/js/spa/components/ui/` sudah tercopy dari `lab-safe-flow-main/src/components/ui/`

### 2. Error: "Vite manifest not found"
**Solusi**: Jalankan `npm run build` atau `npm run dev`

### 3. API returns 404
**Solusi**: Pastikan Laravel server berjalan dan route `/api/v1/*` sudah terdaftar

### 4. QR Scanner tidak berfungsi
**Solusi**: 
- Pastikan browser memiliki akses ke camera
- Gunakan HTTPS atau localhost
- Check console untuk error

---

## 📚 Next Steps

1. **Populate Database**: Isi database dengan data labs, courses, dan practicums
2. **Test QR Codes**: Generate QR codes untuk setiap practicum
3. **Test All Pages**: Pastikan semua halaman berfungsi dengan baik
4. **Deploy**: Deploy ke production server

---

## 👨‍💻 Developer

**Jejak Creative** © 2025
- Website: https://jejak-zaidan.vercel.app
- Project: K3 Lab System - Sistem Instruksi Keselamatan Kerja Laboratorium

---

## 📄 License

Politeknik Negeri Bandung - Tugas Akhir Bhara Hadi Nugraha
