<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <title>Access Card K3 - {{ $user->name }}</title>
    <style>
        body { font-family: DejaVu Sans, sans-serif; margin: 0; padding: 24px; color: #09090b; background: #ffffff; }
        .card { border: 2px solid #09090b; border-radius: 10px; overflow: hidden; }
        .header { background: #09090b; color: #ffffff; padding: 16px 20px; border-bottom: 4px solid #dc2626; }
        .header-title { font-size: 16px; font-weight: bold; margin: 0; }
        .header-sub { font-size: 11px; color: #d4d4d8; margin: 4px 0 0; }
        .body { padding: 20px; }
        .badge { display: inline-block; background: #f0fdf4; color: #15803d; border: 1px solid #bbf7d0; padding: 4px 10px; border-radius: 4px; font-size: 11px; font-weight: bold; margin-bottom: 14px; }
        table { width: 100%; border-collapse: collapse; font-size: 12px; }
        td { padding: 6px 0; vertical-align: top; }
        .label { width: 150px; color: #52525b; font-weight: bold; }
        .score-box { margin-top: 14px; padding: 12px; background: #fef2f2; border: 1px solid #fecaca; border-radius: 6px; }
        .score-val { font-size: 20px; font-weight: bold; color: #dc2626; }
        .footer { margin-top: 14px; font-size: 10px; color: #71717a; border-top: 1px solid #e4e4e7; padding-top: 10px; }
    </style>
</head>
<body>
    <div class="card">
        <div class="header">
            <p class="header-title">ACCESS CARD KESELAMATAN KERJA (K3)</p>
            <p class="header-sub">Laboratorium Jurusan Teknik Elektro · Politeknik Negeri Bandung</p>
        </div>
        <div class="body">
            <span class="badge">TERVERIFIKASI LULUS PRE-TEST K3</span>
            <table>
                <tr><td class="label">Kode Kartu</td><td>: <strong>{{ $cardCode }}</strong></td></tr>
                <tr><td class="label">Nama Mahasiswa</td><td>: {{ $user->name }}</td></tr>
                <tr><td class="label">NIM</td><td>: {{ $user->nim_nip }}</td></tr>
                <tr><td class="label">Kelas</td><td>: {{ $user->full_kelas }}</td></tr>
                <tr><td class="label">Praktikum</td><td>: {{ $practicum->title }}</td></tr>
                <tr><td class="label">Laboratorium</td><td>: {{ $practicum->course->lab->name ?? '-' }}</td></tr>
                <tr><td class="label">Tanggal Terbit</td><td>: {{ $result->created_at->format('d M Y, H:i') }} WIB</td></tr>
            </table>

            <div class="score-box">
                Nilai Pre-Test K3: <span class="score-val">{{ $result->score }} / 100</span>
                <span style="font-size: 11px; color: #52525b;">(Syarat minimum: &gt; 90)</span>
            </div>

            <div class="footer">
                Kartu ini merupakan bukti sah bahwa mahasiswa telah memahami prosedur K3 dan berhak mengikuti praktikum.
            </div>
        </div>
    </div>
</body>
</html>
