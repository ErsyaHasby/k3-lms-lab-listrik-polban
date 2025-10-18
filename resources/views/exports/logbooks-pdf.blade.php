<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Laporan Logbook - Politeknik Negeri Bandung</title>
    <style>
        @page {
            margin: 2cm;
        }
        
        body {
            font-family: 'Times New Roman', Times, serif;
            font-size: 12pt;
            line-height: 1.5;
            color: #000;
        }
        
        .header {
            text-align: center;
            border-bottom: 3px solid #000;
            padding-bottom: 10px;
            margin-bottom: 20px;
        }
        
        .header-logo {
            display: flex;
            align-items: center;
            justify-content: center;
            margin-bottom: 10px;
        }
        
        .header h1 {
            font-size: 18pt;
            font-weight: bold;
            margin: 5px 0;
            text-transform: uppercase;
        }
        
        .header h2 {
            font-size: 16pt;
            font-weight: bold;
            margin: 5px 0;
        }
        
        .header p {
            font-size: 11pt;
            margin: 2px 0;
        }
        
        .document-title {
            text-align: center;
            margin: 30px 0 20px 0;
        }
        
        .document-title h3 {
            font-size: 14pt;
            font-weight: bold;
            text-decoration: underline;
            margin: 0;
        }
        
        .info-section {
            margin: 20px 0;
        }
        
        .info-section table {
            width: 100%;
            margin-bottom: 20px;
        }
        
        .info-section td {
            padding: 3px 0;
        }
        
        .info-section td:first-child {
            width: 150px;
            font-weight: bold;
        }
        
        .data-table {
            width: 100%;
            border-collapse: collapse;
            margin: 20px 0;
        }
        
        .data-table th,
        .data-table td {
            border: 1px solid #000;
            padding: 8px;
            text-align: left;
        }
        
        .data-table th {
            background-color: #f0f0f0;
            font-weight: bold;
            text-align: center;
        }
        
        .data-table td:first-child {
            text-align: center;
            width: 40px;
        }
        
        .footer {
            margin-top: 40px;
        }
        
        .signature-section {
            display: flex;
            justify-content: space-between;
            margin-top: 30px;
        }
        
        .signature-box {
            width: 45%;
            text-align: center;
        }
        
        .signature-box p {
            margin: 5px 0;
        }
        
        .signature-space {
            height: 60px;
        }
        
        .page-break {
            page-break-after: always;
        }
        
        @media print {
            body {
                print-color-adjust: exact;
                -webkit-print-color-adjust: exact;
            }
        }
    </style>
</head>
<body>
    <!-- Header -->
    <div class="header">
        <div class="header-logo">
            <div>
                <h1>POLITEKNIK NEGERI BANDUNG</h1>
                <h2>LABORATORIUM TEKNIK LISTRIK</h2>
                <p>Jl. Gegerkalong Hilir, Ds. Ciwaruga, Bandung 40559</p>
                <p>Telp. (022) 2013789, 2013789 Fax. (022) 2013889</p>
                <p>Website: www.polban.ac.id | Email: info@polban.ac.id</p>
            </div>
        </div>
    </div>

    <!-- Document Title -->
    <div class="document-title">
        <h3>LAPORAN DATA LOGBOOK PRAKTIKUM</h3>
    </div>

    <!-- Info Section -->
    <div class="info-section">
        <table>
            <tr>
                <td>Tanggal Cetak</td>
                <td>: {{ $export_date }}</td>
            </tr>
            @if($student_name)
            <tr>
                <td>Filter Nama</td>
                <td>: {{ $student_name }}</td>
            </tr>
            @endif
            @if($student_nim)
            <tr>
                <td>Filter NIM</td>
                <td>: {{ $student_nim }}</td>
            </tr>
            @endif
            <tr>
                <td>Total Data</td>
                <td>: {{ $logbooks->count() }} record</td>
            </tr>
        </table>
    </div>

    <!-- Data Table -->
    <table class="data-table">
        <thead>
            <tr>
                <th>No</th>
                <th>Nama Praktikum</th>
                <th>Nama Mahasiswa</th>
                <th>NIM</th>
                <th>Tanggal</th>
            </tr>
        </thead>
        <tbody>
            @foreach($logbooks as $index => $logbook)
            @php
                $logbook = is_array($logbook) ? (object) $logbook : $logbook;
                $practicum = isset($logbook->practicum) ? (is_array($logbook->practicum) ? (object) $logbook->practicum : $logbook->practicum) : null;
            @endphp
            <tr>
                <td>{{ $index + 1 }}</td>
                <td>{{ $practicum->title ?? '-' }}</td>
                <td>{{ $logbook->student_name ?? '-' }}</td>
                <td>{{ $logbook->student_nim ?? '-' }}</td>
                <td>{{ isset($logbook->created_at) ? date('d/m/Y H:i', strtotime($logbook->created_at)) : '-' }}</td>
            </tr>
            @endforeach
        </tbody>
    </table>

    <!-- Footer -->
    <div class="footer">
        <div class="signature-section">
            <div class="signature-box">
                <p>Mengetahui,</p>
                <p><strong>Kepala Laboratorium</strong></p>
                <div class="signature-space"></div>
                <p>_______________________</p>
                <p>NIP. </p>
            </div>
            <div class="signature-box">
                <p>Bandung, {{ now()->format('d F Y') }}</p>
                <p><strong>Penanggung Jawab</strong></p>
                <div class="signature-space"></div>
                <p>_______________________</p>
                <p>NIP. </p>
            </div>
        </div>
    </div>

    <!-- Footer Note -->
    <div style="margin-top: 30px; font-size: 10pt; font-style: italic; text-align: center;">
        <p>Dokumen ini dicetak secara otomatis dari Sistem Informasi Laboratorium Teknik Listrik</p>
        <p>Politeknik Negeri Bandung</p>
    </div>
</body>
</html>
