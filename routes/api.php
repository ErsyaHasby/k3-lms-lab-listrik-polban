<?php

use App\Http\Controllers\Api\LabController;
use App\Http\Controllers\Api\CourseController;
use App\Http\Controllers\Api\PracticumController;
use App\Http\Controllers\Api\SafetyChecklistController;
use Illuminate\Support\Facades\Route;

// Public API routes
Route::prefix('v1')->group(function () {
    // Labs
    Route::get('/labs', [LabController::class, 'index']);
    Route::get('/labs/{id}', [LabController::class, 'show']);

    // Courses
    Route::get('/labs/{labId}/courses', [CourseController::class, 'index']);
    Route::get('/courses/{id}', [CourseController::class, 'show']);

    // Practicums
    Route::get('/practicums', [PracticumController::class, 'index']);
    Route::get('/practicums/random', [PracticumController::class, 'random']);
    Route::get('/practicums/{id}', [PracticumController::class, 'show']);

    // Logbook
    Route::post('/practicums/{id}/logbook', [PracticumController::class, 'storeLogbook']);

    // Safety Checklist
    Route::get('/safety-checklist', [SafetyChecklistController::class, 'index']);
});
