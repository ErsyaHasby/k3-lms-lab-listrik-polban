<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\LogbookExportController;
use App\Http\Controllers\QRCodeDownloadController;
use App\Http\Controllers\DocumentationController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

require __DIR__.'/auth.php';

// React SPA routes (public)
Route::get('/', function () {
    return view('spa');
});

Route::get('/dokumentasi', [DocumentationController::class, 'index'])->name('dokumentasi.index');
Route::post('/dokumentasi', [DocumentationController::class, 'store'])->name('dokumentasi.store');
Route::get('/about', function () {
    return Inertia::render('About');
})->name('about');

Route::get('/lab/{labId}', function () {
    return view('spa');
});

Route::get('/lab/{labId}/module/{moduleId}/practicum', function () {
    return view('spa');
});

Route::get('/practicum/{id}', function () {
    return view('spa');
})->middleware('auth');

Route::get('/practicums', function () {
    return view('spa');
})->middleware('auth');

Route::get('/labs', function () {
    return view('spa');
});

Route::get('/pretest', function () {
    return view('spa');
});

// Authenticated routes (Inertia)
Route::get('/dashboard', [\App\Http\Controllers\DashboardController::class, 'index'])
    ->middleware(['auth', 'verified'])
    ->name('dashboard');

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

// API routes for SPA (with session access)
Route::middleware('auth')->prefix('api/v1')->group(function () {
    Route::get('/user', function (Illuminate\Http\Request $request) {
        return $request->user()->append(['profile_photo_url', 'full_kelas']);
    });

    // Logbook Export
    Route::post('/logbook/practicums', [\App\Http\Controllers\Api\LogbookExportController::class, 'practicums']);
    Route::post('/logbook/export', [\App\Http\Controllers\Api\LogbookExportController::class, 'export']);

    // Lecturer export route
    Route::get('/lecturer/export', [\App\Http\Controllers\Api\LogbookExportController::class, 'lecturerExport'])
        ->name('lecturer.export');
});

Route::get('/logout', [App\Http\Controllers\Auth\AuthenticatedSessionController::class, 'destroy'])->middleware('auth');
