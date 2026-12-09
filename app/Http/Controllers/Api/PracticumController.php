<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Practicum;
use App\Models\Logbook;
use App\Models\LogbookEntry;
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
            'masterComponents',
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
                'keterangan_komponen' => 'nullable|string',
                'status' => 'nullable|in:draft,submitted',
                'logbook_data' => 'nullable|array',
                'logbook_data.*.tanggal' => 'nullable|date',
                'logbook_data.*.pertemuan' => 'nullable|string',
                'logbook_data.*.kegiatan' => 'nullable|string',
                'logbook_data.*.evaluasi' => 'nullable|string',
                'logbook_data.*.keterangan' => 'nullable|string',
                'logbook_data.*.solusi' => 'nullable|string',
                'logbook_data.*.validasi' => 'nullable|string',
            ]);

            // Check if practicum exists
            $practicum = Practicum::find($id);

            if (!$practicum) {
                return response()->json([
                    'success' => false,
                    'message' => 'Practicum not found with ID: ' . $id
                ], 404);
            }

            \Log::info('Checking existing logbook', [
                'practicum_id' => $practicum->id,
                'student_nim' => $validated['student_nim']
            ]);

            // Check if student_nim already has a logbook for this practicum
            $logbook = Logbook::where('practicum_id', $practicum->id)
                ->where('student_nim', $validated['student_nim'])
                ->first();

            \Log::info('Logbook check result', [
                'found' => $logbook ? true : false,
                'logbook_id' => $logbook?->id
            ]);

            $targetStatus = $validated['status'] ?? 'submitted';

            // If logbook doesn't exist, create new one
            if (!$logbook) {
                $logbook = Logbook::create([
                    'practicum_id' => $practicum->id,
                    'student_name' => $validated['student_name'],
                    'student_nim' => $validated['student_nim'],
                    'keterangan_komponen' => $validated['keterangan_komponen'] ?? null,
                    'status' => $targetStatus,
                    'submitted_at' => $targetStatus === 'submitted' ? now() : null,
                ]);
                $isNewLogbook = true;
                \Log::info('Created new logbook', ['logbook_id' => $logbook->id]);
            } else {
                // Update student name, component notes, or status
                $updates = [
                    'status' => $targetStatus,
                ];
                if ($targetStatus === 'submitted' && !$logbook->submitted_at) {
                    $updates['submitted_at'] = now();
                }
                if ($logbook->student_name !== $validated['student_name']) {
                    $updates['student_name'] = $validated['student_name'];
                }
                if (isset($validated['keterangan_komponen']) && $logbook->keterangan_komponen !== $validated['keterangan_komponen']) {
                    $updates['keterangan_komponen'] = $validated['keterangan_komponen'];
                }

                $logbook->update($updates);
                $isNewLogbook = false;
                \Log::info('Using existing logbook', ['logbook_id' => $logbook->id]);
            }

            // Create logbook entries if provided
            if (!empty($validated['logbook_data'])) {
                foreach ($validated['logbook_data'] as $entry) {
                    $logbook->entries()->create([
                        'tanggal' => $entry['tanggal'] ?? null,
                        'pertemuan' => $entry['pertemuan'] ?? null,
                        'kegiatan' => $entry['kegiatan'] ?? null,
                        'evaluasi' => $entry['evaluasi'] ?? null,
                        'keterangan' => $entry['keterangan'] ?? null,
                        'solusi' => $entry['solusi'] ?? null,
                        'validasi' => $entry['validasi'] ?? null,
                    ]);
                }
            }

            // Load entries for response
            $logbook->load('entries');

            $message = $isNewLogbook
                ? 'Logbook berhasil dibuat dan entry tersimpan'
                : 'Entry logbook berhasil ditambahkan';

            return response()->json([
                'success' => true,
                'message' => $message,
                'is_new_logbook' => $isNewLogbook,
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
            \Log::error('Database error storing logbook', [
                'error' => $e->getMessage(),
                'code' => $e->getCode(),
                'practicum_id' => $id,
                'student_nim' => $validated['student_nim'] ?? null,
            ]);

            // Check if it's a foreign key constraint error
            if (str_contains($e->getMessage(), 'foreign key constraint')) {
                return response()->json([
                    'success' => false,
                    'message' => 'Practicum tidak ditemukan di database'
                ], 400);
            }

            // Check if it's a duplicate entry error
            if (str_contains($e->getMessage(), 'Duplicate entry')) {
                return response()->json([
                    'success' => false,
                    'message' => 'Logbook untuk mahasiswa ini sudah ada. Terjadi kesalahan duplikasi.'
                ], 400);
            }

            return response()->json([
                'success' => false,
                'message' => 'Terjadi kesalahan database: ' . $e->getMessage()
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
