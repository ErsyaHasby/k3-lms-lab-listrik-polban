<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Rekapitulasi Logbook Mahasiswa</title>
    <style>
        @page {
            size: A4 landscape;
            margin: 20mm 15mm 15mm 15mm;
        }
        body {
            font-family: 'Helvetica', 'Arial', sans-serif;
            font-size: 10px;
            color: #222;
            margin: 0;
            padding: 0;
        }

        /* ===== HEADER SECTION ===== */
        .header-wrapper {
            background-color: #2C3E6B;
            border-radius: 8px;
            padding: 18px 24px;
            margin-bottom: 18px;
            position: relative;
        }
        .header-wrapper .logo-left {
            position: absolute;
            top: 12px;
            left: 24px;
            background-color: #ffffff;
            border-radius: 6px;
            padding: 5px 8px;
        }
        .header-wrapper .logo-left img {
            height: 35px;
            width: auto;
            display: block;
        }
        .header-wrapper .logo-right {
            position: absolute;
            top: 10px;
            right: 24px;
            background-color: #ffffff;
            border-radius: 6px;
            padding: 4px 8px;
        }
        .header-wrapper .logo-right img {
            height: 40px;
            width: auto;
            display: block;
        }
        .header-title {
            text-align: center;
            color: #fff;
            margin: 0;
            padding: 0;
        }
        .header-title h1 {
            font-size: 20px;
            font-weight: 900;
            margin: 0 0 6px 0;
            letter-spacing: 1px;
        }
        .header-title p {
            font-size: 10px;
            margin: 2px 0;
            color: #ccd1dd;
            font-weight: 600;
        }
        .header-title .sub-line {
            font-size: 9px;
            color: #a0a8c0;
        }

        /* ===== EXPORT INFO ===== */
        .export-info {
            margin-bottom: 14px;
            padding: 0 4px;
        }
        .export-info table {
            width: 100%;
            border: none;
        }
        .export-info td {
            padding: 2px 0;
            font-size: 10px;
            border: none;
        }
        .export-info .label {
            font-weight: bold;
            width: 120px;
            color: #2C3E6B;
        }

        /* ===== DATA TABLE ===== */
        .logbook-table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 4px;
        }
        .logbook-table thead th {
            background-color: #2C3E6B;
            color: #ffffff;
            font-weight: 700;
            font-size: 10px;
            text-align: center;
            padding: 10px 6px;
            border: 1px solid #1a2744;
        }
        .logbook-table tbody td {
            padding: 8px 6px;
            border: 1px solid #ced4da;
            font-size: 9px;
            vertical-align: top;
        }
        .logbook-table tbody tr:nth-child(even) {
            background-color: #f4f6fa;
        }
        .logbook-table tbody tr:hover {
            background-color: #e8ecf4;
        }
        .col-no { width: 30px; text-align: center; }
        .col-nim { width: 60px; text-align: center; font-weight: bold; }
        .col-name { width: 100px; }
        .col-tanggal { width: 60px; text-align: center; }
        .col-pertemuan { width: 60px; text-align: center; }
        .col-kegiatan { width: 140px; }
        .col-evaluasi { width: 100px; }
        .col-solusi { width: 100px; }
        .col-validasi { width: 50px; text-align: center; }

        /* ===== FOOTER ===== */
        .footer {
            margin-top: 20px;
            text-align: center;
            font-size: 8px;
            color: #888;
        }
    </style>
</head>
<body>
    {{-- HEADER --}}
    <div class="header-wrapper">
        <div class="logo-left">
            <img src="{{ public_path('images/LOGO_JTE.png') }}" alt="Logo JTE">
        </div>
        <div class="logo-right">
            <img src="{{ public_path('images/MASTER-LOGO-POLBAN.png') }}" alt="Logo Polban">
        </div>
        <div class="header-title">
            <h1>REKAPITULASI LOGBOOK MAHASISWA</h1>
            <p>Laboratorium Teknik Listrik — Program Studi Teknik Listrik Jurusan</p>
            <p class="sub-line">Teknik Elektro, Politeknik Negeri Bandung</p>
        </div>
    </div>

    {{-- EXPORT INFO --}}
    <div class="export-info">
        <table>
            <tr>
                <td class="label">Praktikum</td>
                <td>: {{ $practicum_title }}</td>
                <td class="label" style="padding-left: 30px;">Jumlah Data</td>
                <td>: {{ count($entries) }} Sesi</td>
            </tr>
            @if($date_from || $date_to)
            <tr>
                <td class="label">Periode</td>
                <td colspan="3">: {{ $date_from ?? '...' }} s/d {{ $date_to ?? '...' }}</td>
            </tr>
            @endif
        </table>
    </div>

    {{-- LOGBOOK TABLE --}}
    <table class="logbook-table">
        <thead>
            <tr>
                <th class="col-no">No</th>
                <th class="col-nim">NIM</th>
                <th class="col-name">Nama Mahasiswa</th>
                <th class="col-tanggal">Tanggal</th>
                <th class="col-pertemuan">Prtm</th>
                <th class="col-kegiatan">Kegiatan</th>
                <th class="col-evaluasi">Evaluasi</th>
                <th class="col-solusi">Solusi</th>
                <th class="col-validasi">Validasi</th>
            </tr>
        </thead>
        <tbody>
            @forelse ($entries as $idx => $entry)
            <tr>
                <td class="col-no">{{ $idx + 1 }}</td>
                <td class="col-nim">{{ $entry->logbook->student_nim ?? '-' }}</td>
                <td class="col-name">{{ $entry->logbook->student_name ?? '-' }}</td>
                <td class="col-tanggal">{{ $entry->tanggal ? $entry->tanggal->format('d/m/Y') : '-' }}</td>
                <td class="col-pertemuan">{{ $entry->pertemuan ?? '-' }}</td>
                <td class="col-kegiatan">{{ $entry->kegiatan ?? '-' }}</td>
                <td class="col-evaluasi">{{ $entry->evaluasi ?? '-' }}</td>
                <td class="col-solusi">{{ $entry->solusi ?? '-' }}</td>
                <td class="col-validasi">{{ $entry->validasi ?? '-' }}</td>
            </tr>
            @empty
            <tr>
                <td colspan="9" style="text-align: center; padding: 20px; color: #999;">Tidak ada data logbook yang ditemukan pada periode/praktikum ini.</td>
            </tr>
            @endforelse
        </tbody>
    </table>

    {{-- FOOTER --}}
    <div class="footer">
        Diekspor oleh Dosen pada {{ now()->format('d F Y, H:i') }} — Sistem K3 Lab Teknik Listrik POLBAN
    </div>
</body>
</html>
