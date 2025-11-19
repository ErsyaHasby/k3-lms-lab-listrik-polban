<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\LogbookExportController;
use App\Http\Controllers\QRCodeDownloadController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// React SPA routes (public)
Route::get('/', function () {
    return view('spa');
});

Route::get('/lab/{labId}', function () {
    return view('spa');
});

Route::get('/lab/{labId}/module/{moduleId}/practicum', function () {
    return view('spa');
});

Route::get('/practicum/{id}', function () {
    return view('spa');
});

Route::get('/practicums', function () {
    return view('spa');
});

// Authenticated routes (Inertia)
Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
    
    // Logbook export route
    Route::get('/logbook/export/download', [LogbookExportController::class, 'download'])->name('logbook.export.download');
    
    // QR Code download route
    Route::get('/practicum/{id}/qr/download', [QRCodeDownloadController::class, 'download'])->name('practicum.qr.download');
    Route::get('/lab/{id}/qr/download', [QRCodeDownloadController::class, 'downloadLab'])->name('lab.qr.download');
});

require __DIR__.'/auth.php';
