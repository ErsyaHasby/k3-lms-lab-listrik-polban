<html>
<head>
    <meta charset="utf-8">
    <style>
        table { border-collapse: collapse; width: 100%; }
        th, td { border: 1px solid #ddd; padding: 8px; }
        th { background: #f3f4f6; text-align: left; }
    </style>
    <title>Logbook Report</title>
</head>
<body>
    <h2>Logbook Report</h2>
    <p>Student Name: {{ $student_name ?: '-' }}</p>
    <p>Student NIM: {{ $student_nim ?: '-' }}</p>

    <table>
        <thead>
            <tr>
                <th>#</th>
                <th>Practicum</th>
                <th>Name</th>
                <th>NIM</th>
                <th>Created At</th>
            </tr>
        </thead>
        <tbody>
            @foreach($logbooks as $index => $logbook)
                <tr>
                    <td>{{ $index + 1 }}</td>
                    <td>{{ optional($logbook->practicum)->title }}</td>
                    <td>{{ $logbook->student_name }}</td>
                    <td>{{ $logbook->student_nim }}</td>
                    <td>{{ $logbook->created_at }}</td>
                </tr>
            @endforeach
        </tbody>
    </table>
</body>
</html>


