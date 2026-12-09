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
Route::get('/pusat-bantuan', [DocumentationController::class, 'helpCenter'])->name('pusat-bantuan');
Route::get('/video-safety', function () {
    return view('spa');
})->name('video-safety');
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

    // K3 Document PDF downloads (Access Card, Work Permit, Ceklis Peralatan)
    Route::get('/k3/access-card/{practicum}/pdf', [\App\Http\Controllers\K3DocumentController::class, 'downloadAccessCard'])->name('k3.access-card.pdf');
    Route::get('/k3/work-permit/{practicum}/pdf', [\App\Http\Controllers\K3DocumentController::class, 'downloadWorkPermit'])->name('k3.work-permit.pdf');
    Route::get('/k3/equipment-checklist/{practicum}/pdf', [\App\Http\Controllers\K3DocumentController::class, 'downloadEquipmentChecklist'])->name('k3.equipment-checklist.pdf');

    // Kelas Pembelajaran (Mahasiswa, Dosen, Admin)
    Route::get('/kelas-pembelajaran', [\App\Http\Controllers\LearningMaterialController::class, 'index'])->name('kelas-pembelajaran.index');
    Route::post('/kelas-pembelajaran', [\App\Http\Controllers\LearningMaterialController::class, 'store'])->name('kelas-pembelajaran.store');
    Route::delete('/kelas-pembelajaran/{material}', [\App\Http\Controllers\LearningMaterialController::class, 'destroy'])->name('kelas-pembelajaran.destroy');

    // Penilaian Logbook Dosen
    Route::post('/lecturer/logbook/{logbook}/grade', [\App\Http\Controllers\LecturerController::class, 'gradeLogbook'])->name('lecturer.logbook.grade');
});

// API routes for SPA (with session access)
Route::middleware('auth')->prefix('api/v1')->group(function () {
    Route::get('/user', function (Illuminate\Http\Request $request) {
        return $request->user()->append(['profile_photo_url', 'full_kelas']);
    });

    Route::get('/practicums/{practicum}/k3-status', [\App\Http\Controllers\K3DocumentController::class, 'status']);
    Route::post('/practicums/{practicum}/work-permit', [\App\Http\Controllers\K3DocumentController::class, 'storeWorkPermit']);

    // Logbook Export
    Route::post('/logbook/practicums', [\App\Http\Controllers\Api\LogbookExportController::class, 'practicums']);
    Route::post('/logbook/export', [\App\Http\Controllers\Api\LogbookExportController::class, 'export']);

    // Lecturer export route
    Route::get('/lecturer/export', [\App\Http\Controllers\Api\LogbookExportController::class, 'lecturerExport'])
        ->name('lecturer.export');
});

Route::get('/logout', [App\Http\Controllers\Auth\AuthenticatedSessionController::class, 'destroy'])->middleware('auth');
