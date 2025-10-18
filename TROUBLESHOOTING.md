# 🔧 Troubleshooting - Labs Kosong

## Masalah: Bagian "Pilih Laboratorium" Kosong

Padahal data di table `labs` sudah ada. Berikut langkah-langkah debugging:

---

## ✅ Langkah 1: Pastikan Vite Dev Server Running

Buka terminal baru dan jalankan:
```bash
npm run dev
```

**Output yang benar:**
```
VITE v7.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
➜  Laravel: http://127.0.0.1:8000
```

**PENTING**: Jangan close terminal ini! Biarkan tetap running.

---

## ✅ Langkah 2: Test API Endpoint Langsung

Buka browser dan akses:
```
http://127.0.0.1:8000/api/v1/labs
```

**Response yang benar:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Laboratorium Kimia Dasar",
      "code": "Beaker",
      "description": "...",
      "location": "..."
    }
  ]
}
```

**Jika error 404**: Routes belum terdaftar
**Jika error 500**: Ada masalah di controller/database

---

## ✅ Langkah 3: Check Browser Console

1. Buka http://127.0.0.1:8000
2. Tekan **F12** (Developer Tools)
3. Buka tab **Console**

**Cari error seperti:**
- ❌ `Failed to fetch` → API tidak bisa diakses
- ❌ `404 Not Found` → Route tidak ada
- ❌ `CORS error` → CORS belum disetup
- ❌ `Module not found` → Build error

**Cari network request:**
4. Buka tab **Network**
5. Refresh halaman (Ctrl+R)
6. Cari request ke `/api/v1/labs`
7. Check status code:
   - ✅ **200 OK** → API berhasil
   - ❌ **404** → Route tidak ada
   - ❌ **500** → Server error

---

## ✅ Langkah 4: Clear Cache & Rebuild

```bash
# Stop npm run dev (Ctrl+C)

# Clear Laravel cache
php artisan route:clear
php artisan config:clear
php artisan cache:clear

# Rebuild assets
npm run build

# Start dev server lagi
npm run dev
```

---

## ✅ Langkah 5: Check Database

Pastikan data labs ada:
```bash
php artisan tinker
```

Lalu jalankan:
```php
\App\Models\Lab::all();
```

**Output yang benar:**
```
Illuminate\Database\Eloquent\Collection {#xxx
  all: [
    App\Models\Lab {#xxx
      id: 1,
      name: "Laboratorium Kimia Dasar",
      ...
    },
  ],
}
```

**Jika kosong**: Data belum ada, insert via Filament admin

---

## 🔍 Debugging Code

Tambahkan console.log di `Labs.tsx` untuk debugging:

```tsx
const Labs = () => {
  const { data: labsData, isLoading, error } = useQuery({
    queryKey: ['labs'],
    queryFn: labsApi.getAll,
  });

  // ADD THIS
  console.log('Labs Data:', labsData);
  console.log('Is Loading:', isLoading);
  console.log('Error:', error);

  const labs = labsData?.data || [];
  
  // ADD THIS
  console.log('Parsed Labs:', labs);
  
  // ... rest of code
```

Lalu check browser console untuk melihat output.

---

## 🛠️ Solusi Berdasarkan Error

### Error: "Failed to fetch"
**Penyebab**: API tidak bisa diakses
**Solusi**:
```bash
# Pastikan Laravel server running
php artisan serve

# Pastikan Vite dev server running
npm run dev
```

### Error: "404 Not Found /api/v1/labs"
**Penyebab**: Route belum terdaftar
**Solusi**:
```bash
# Check routes
php artisan route:list --path=api

# Jika tidak ada, clear cache
php artisan route:clear
```

### Error: "CORS policy"
**Penyebab**: CORS belum disetup (jarang terjadi karena same-origin)
**Solusi**: Tidak perlu, karena API dan frontend di domain yang sama

### Labs array kosong tapi API return data
**Penyebab**: Parsing error
**Solusi**: Check struktur response di browser Network tab

---

## 📝 Quick Checklist

Sebelum test, pastikan:
- [ ] `php artisan serve` running di terminal 1
- [ ] `npm run dev` running di terminal 2
- [ ] Browser sudah refresh (Ctrl+R atau F5)
- [ ] Data labs ada di database
- [ ] No error di browser console
- [ ] API endpoint `/api/v1/labs` return data

---

## 🚀 Cara Test yang Benar

### Terminal 1:
```bash
cd "C:\Users\MUHAMMAD ZAIDAN\Desktop\Workspace\Jejak\Project Archive\WEBSITE - Instruksi K3 untuk tugas akhir bhara hadi nugraha\instruksi-k3-lab"
php artisan serve
```

### Terminal 2:
```bash
cd "C:\Users\MUHAMMAD ZAIDAN\Desktop\Workspace\Jejak\Project Archive\WEBSITE - Instruksi K3 untuk tugas akhir bhara hadi nugraha\instruksi-k3-lab"
npm run dev
```

### Browser:
1. Buka http://127.0.0.1:8000
2. Tekan F12 (Developer Tools)
3. Refresh halaman (Ctrl+R)
4. Check Console & Network tab

---

## 💡 Tips

1. **Selalu check browser console** untuk error
2. **Test API endpoint langsung** di browser
3. **Pastikan kedua server running** (Laravel + Vite)
4. **Hard refresh** browser (Ctrl+Shift+R)

---

Jika masih kosong setelah semua langkah di atas, screenshot:
1. Browser console (tab Console)
2. Network tab (request ke /api/v1/labs)
3. Output terminal `php artisan serve`
4. Output terminal `npm run dev`

Lalu share screenshot tersebut untuk debugging lebih lanjut.
