<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <title>Work Permit K3 - {{ $practicum->title }}</title>
    <style>
        body { font-family: DejaVu Sans, sans-serif; color: #09090b; font-size: 11px; line-height: 1.5; }
        .header { border-bottom: 3px solid #dc2626; padding-bottom: 10px; margin-bottom: 16px; }
        .title { font-size: 16px; font-weight: bold; margin: 0; }
        .subtitle { font-size: 11px; color: #52525b; margin: 2px 0 0; }
        table { width: 100%; border-collapse: collapse; margin-bottom: 14px; }
        th, td { border: 1px solid #d4d4d8; padding: 6px 8px; text-align: left; }
        th { background: #09090b; color: #ffffff; font-size: 10px; }
        .section-title { font-size: 12px; font-weight: bold; color: #dc2626; margin: 14px 0 6px; text-transform: uppercase; }
        .sign-box { margin-top: 24px; width: 100%; }
        .sign-box td { border: none; width: 50%; text-align: center; padding-top: 36px; }
    </style>
</head>
<body>
    <div class="header">
        <p class="title">WORK PERMIT (IZIN KERJA LABORATORIUM)</p>
        <p class="subtitle">Laboratorium Jurusan Teknik Elektro · Politeknik Negeri Bandung</p>
    </div>

    <table>
        <tr><th style="width: 160px;">Nama Mahasiswa</th><td>{{ $user->name }} ({{ $user->nim_nip }})</td></tr>
        <tr><th>Kelas</th><td>{{ $user->full_kelas }}</td></tr>
        <tr><th>Praktikum</th><td>{{ $practicum->title }}</td></tr>
        <tr><th>Laboratorium</th><td>{{ $practicum->course->lab->name ?? '-' }}</td></tr>
        <tr><th>Status Izin</th><td><strong>{{ $workPermit ? 'Disetujui / Terdaftar (' . $workPermit->submitted_at?->format('d M Y H:i') . ')' : 'Belum Disimpan' }}</strong></td></tr>
    </table>

    <p class="section-title">Identifikasi Potensi Bahaya (JSA)</p>
    <table>
        <thead>
            <tr>
                <th>Potensi Bahaya</th>
                <th>Risiko</th>
                <th>Tindakan Pengendalian</th>
            </tr>
        </thead>
        <tbody>
            @forelse($practicum->masterHazardAnalyses as $hazard)
                <tr>
                    <td>{{ $hazard->hazard ?? $hazard->potensi_bahaya ?? '-' }}</td>
                    <td>{{ $hazard->risk ?? $hazard->risiko ?? '-' }}</td>
                    <td>{{ $hazard->control ?? $hazard->pengendalian ?? '-' }}</td>
                </tr>
            @empty
                <tr><td colspan="3">Mengikuti standar keselamatan umum laboratorium listrik Polban.</td></tr>
            @endforelse
        </tbody>
    </table>

    @if($workPermit && $workPermit->notes)
        <p class="section-title">Catatan Mahasiswa</p>
        <p style="border: 1px solid #d4d4d8; padding: 8px;">{{ $workPermit->notes }}</p>
    @endif

    <table class="sign-box">
        <tr>
            <td>Mahasiswa Praktikan<br><br><br><strong>{{ $user->name }}</strong></td>
            <td>Teknisi / Dosen Pengampu<br><br><br>_________________________</td>
        </tr>
    </table>
</body>
</html>
