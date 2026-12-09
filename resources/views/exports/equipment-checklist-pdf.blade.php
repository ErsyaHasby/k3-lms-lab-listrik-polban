<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <title>Ceklis Peralatan - {{ $practicum->title }}</title>
    <style>
        body { font-family: DejaVu Sans, sans-serif; color: #09090b; font-size: 11px; line-height: 1.5; }
        .header { border-bottom: 3px solid #dc2626; padding-bottom: 10px; margin-bottom: 16px; }
        .title { font-size: 16px; font-weight: bold; margin: 0; }
        .subtitle { font-size: 11px; color: #52525b; margin: 2px 0 0; }
        table { width: 100%; border-collapse: collapse; margin-bottom: 14px; }
        th, td { border: 1px solid #d4d4d8; padding: 6px 8px; text-align: left; }
        th { background: #09090b; color: #ffffff; font-size: 10px; }
        .section-title { font-size: 12px; font-weight: bold; color: #dc2626; margin: 14px 0 6px; }
    </style>
</head>
<body>
    <div class="header">
        <p class="title">CEKLIS PEMINJAMAN ALAT & KOMPONEN PRAKTIKUM</p>
        <p class="subtitle">Laboratorium Jurusan Teknik Elektro · Politeknik Negeri Bandung</p>
    </div>

    <table>
        <tr><th style="width: 150px;">Peminjam</th><td>{{ $user->name }} ({{ $user->nim_nip }})</td></tr>
        <tr><th>Praktikum</th><td>{{ $practicum->title }}</td></tr>
        <tr><th>Laboratorium</th><td>{{ $practicum->course->lab->name ?? '-' }}</td></tr>
        <tr><th>Tanggal Cetak</th><td>{{ now()->format('d M Y, H:i') }} WIB</td></tr>
    </table>

    @php
        $checkedItems = $workPermit?->checked_items ?? [];
        $checkedComponents = $workPermit?->checked_components ?? [];
    @endphp

    <p class="section-title">Daftar Peralatan</p>
    <table>
        <thead>
            <tr>
                <th style="width: 35px;">No</th>
                <th>Nama Alat</th>
                <th style="width: 70px;">Jumlah</th>
                <th style="width: 90px;">Status Ceklis</th>
            </tr>
        </thead>
        <tbody>
            @forelse($practicum->masterItems as $i => $item)
                <tr>
                    <td>{{ $i + 1 }}</td>
                    <td>{{ $item->name }}</td>
                    <td>{{ $item->pivot->quantity ?? 1 }}</td>
                    <td>{{ in_array($item->id, $checkedItems) ? '[YA] Dipinjam' : '[ ] Belum' }}</td>
                </tr>
            @empty
                <tr><td colspan="4">Tidak ada daftar alat khusus.</td></tr>
            @endforelse
        </tbody>
    </table>

    <p class="section-title">Daftar Komponen</p>
    <table>
        <thead>
            <tr>
                <th style="width: 35px;">No</th>
                <th>Nama Komponen</th>
                <th style="width: 70px;">Jumlah</th>
                <th style="width: 90px;">Status Ceklis</th>
            </tr>
        </thead>
        <tbody>
            @forelse($practicum->masterComponents as $i => $comp)
                <tr>
                    <td>{{ $i + 1 }}</td>
                    <td>{{ $comp->name }}</td>
                    <td>{{ $comp->pivot->quantity ?? 1 }} {{ $comp->pivot->unit ?? '' }}</td>
                    <td>{{ in_array($comp->id, $checkedComponents) ? '[YA] Dipinjam' : '[ ] Belum' }}</td>
                </tr>
            @empty
                <tr><td colspan="4">Tidak ada daftar komponen khusus.</td></tr>
            @endforelse
        </tbody>
    </table>
</body>
</html>
