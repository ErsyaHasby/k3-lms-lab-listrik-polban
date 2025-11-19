<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Practicum;
use App\Models\Logbook;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PracticumController extends Controller
{
    public function index(): JsonResponse
    {
        $practicums = Practicum::with(['course.lab'])
            ->select('id', 'title', 'course_id', 'qr_code', 'qr_url')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $practicums
        ]);
    }

    public function random(): JsonResponse
    {
        $practicums = Practicum::with(['course.lab'])
            ->select('id', 'title', 'course_id', 'qr_code', 'qr_url')
            ->inRandomOrder()
            ->limit(10)
            ->get();

        return response()->json([
            'success' => true,
            'data' => $practicums
        ]);
    }

    public function show($id): JsonResponse
    {
        $practicum = Practicum::with([
            'course.lab',
            'masterInstructions',
            'masterHazards',
            'masterItems',
            'masterHazardAnalyses'
        ])->findOrFail($id);

        return response()->json([
            'success' => true,
            'data' => $practicum
        ]);
    }

    public function storeLogbook(Request $request, $id): JsonResponse
    {
        try {
            $validated = $request->validate([
                'student_name' => 'required|string|max:255',
                'student_nim' => 'required|string|max:50',
                'progress' => 'nullable|string',
            ]);

            // Check if practicum exists
            $practicum = Practicum::find($id);
            
            if (!$practicum) {
                return response()->json([
                    'success' => false,
                    'message' => 'Practicum not found with ID: ' . $id
                ], 404);
            }

            // Use raw DB insert to bypass constraints
            $logbookId = \DB::table('logbooks')->insertGetId([
                'practicum_id' => $practicum->id,
                'student_name' => $validated['student_name'],
                'student_nim' => $validated['student_nim'],
                'progress' => $validated['progress'] ?? null,
                'created_at' => now(),
                'updated_at' => now(),
            ]);
            
            $logbook = Logbook::find($logbookId);

            return response()->json([
                'success' => true,
                'message' => 'Logbook berhasil disimpan',
                'data' => $logbook
            ], 201);
            
        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $e->errors()
            ], 422);
            
        } catch (\Illuminate\Database\Eloquent\ModelNotFoundException $e) {
            return response()->json([
                'success' => false,
                'message' => 'Practicum not found'
            ], 404);
            
        } catch (\Illuminate\Database\QueryException $e) {
            \Log::error('Database error storing logbook: ' . $e->getMessage());
            
            // Check if it's a foreign key constraint error
            if ($e->getCode() == '23000') {
                return response()->json([
                    'success' => false,
                    'message' => 'Invalid practicum ID or database constraint error'
                ], 400);
            }
            
            return response()->json([
                'success' => false,
                'message' => 'Database error'
            ], 500);
            
        } catch (\Exception $e) {
            \Log::error('Error storing logbook: ' . $e->getMessage());
            
            return response()->json([
                'success' => false,
                'message' => 'Failed to store logbook'
            ], 500);
        }
    }
}
