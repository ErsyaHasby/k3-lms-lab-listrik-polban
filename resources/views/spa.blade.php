<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <link rel="icon" type="image/x-icon" href="{{ asset('favicon.ico') }}">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    
    <title>K3 Lab System - Sistem Instruksi Keselamatan Kerja Laboratorium</title>
    
    <!-- Fonts -->
    <link rel="preconnect" href="https://fonts.bunny.net">
    <link href="https://fonts.bunny.net/css?family=figtree:400,500,600&display=swap" rel="stylesheet" />
    
    <!-- Open Graph / Social Media -->
    <meta property="og:type" content="website">
    <meta property="og:url" content="{{ url('/') }}">
    <meta property="og:title" content="K3 Lab System - Sistem Instruksi Keselamatan Kerja">
    <meta property="og:description" content="Platform digital untuk memastikan setiap prosedur praktikum di laboratorium dilakukan dengan aman, terstandarisasi, dan tercatat.">
    <meta property="og:image" content="{{ asset('og.png') }}">

    @viteReactRefresh
    @vite(['resources/js/spa/main.tsx'])
</head>
<body>
    <div id="root"></div>
</body>
</html>
