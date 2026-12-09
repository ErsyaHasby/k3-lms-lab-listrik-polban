<?php

namespace App\Http\Controllers;

use App\Models\Practicum;
use App\Models\PretestResult;
use App\Models\Student;
use App\Models\WorkPermit;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class K3DocumentController extends Controller
{
    public function status(Request $request, int $practicumId): JsonResponse
    {
        $user = $request->user();
        $student = Student::where('nim', $user->nim_nip)->first();

        $passedResult = null;
        if ($student) {
            $passedResult = PretestResult::where('student_id', $student->id)
                ->where('passed', true)
                ->where(function ($q) use ($practicumId) {
                    $q->where('practicum_id', $practicumId)->orWhereNull('practicum_id');
                })
                ->latest()
                ->first();
        }

        $workPermit = WorkPermit::where('user_id', $user->id)
            ->where('practicum_id', $practicumId)
            ->first();

        return response()->json([
            'has_access_card' => (bool) $passedResult,
            'pretest_score' => $passedResult?->score,
            'pretest_passed_at' => $passedResult?->created_at?->toIso8601String(),
            'work_permit' => $workPermit,
        ]);
    }

    public function storeWorkPermit(Request $request, int $practicumId): JsonResponse
    {
        $user = $request->user();
        $practicum = Practicum::findOrFail($practicumId);

        $validated = $request->validate([
            'checked_items' => 'nullable|array',
            'checked_components' => 'nullable|array',
            'notes' => 'nullable|string|max:1000',
        ]);

        $workPermit = WorkPermit::updateOrCreate(
            [
                'user_id' => $user->id,
                'practicum_id' => $practicum->id,
            ],
            [
                'checked_items' => $validated['checked_items'] ?? [],
                'checked_components' => $validated['checked_components'] ?? [],
                'notes' => $validated['notes'] ?? null,
                'status' => 'submitted',
                'submitted_at' => now(),
            ]
        );

        return response()->json([
            'success' => true,
            'message' => 'Work Permit & Ceklis Peralatan berhasil disimpan.',
            'data' => $workPermit,
        ]);
    }

    public function downloadAccessCard(Request $request, int $practicumId)
    {
        $user = $request->user();
        $practicum = Practicum::with(['course.lab'])->findOrFail($practicumId);
        $student = Student::where('nim', $user->nim_nip)->first();

        $passedResult = $student
            ? PretestResult::where('student_id', $student->id)
                ->where('passed', true)
                ->where(function ($q) use ($practicumId) {
                    $q->where('practicum_id', $practicumId)->orWhereNull('practicum_id');
                })
                ->latest()
                ->first()
            : null;

        if (!$passedResult) {
            abort(403, 'Access Card hanya tersedia bagi mahasiswa yang lulus Pre-Test K3 (> 90).');
        }

        $pdf = Pdf::loadView('exports.access-card-pdf', [
            'user' => $user,
            'practicum' => $practicum,
            'result' => $passedResult,
            'cardCode' => sprintf('K3-%s-%04d', $user->nim_nip ?: $user->id, $practicum->id),
        ])->setPaper('a5', 'landscape');

        return $pdf->download("Access-Card-K3-{$user->nim_nip}-P{$practicum->id}.pdf");
    }

    public function downloadWorkPermit(Request $request, int $practicumId)
    {
        $user = $request->user();
        $practicum = Practicum::with(['course.lab', 'masterHazardAnalyses', 'masterHazards'])->findOrFail($practicumId);
        $workPermit = WorkPermit::where('user_id', $user->id)
            ->where('practicum_id', $practicum->id)
            ->first();

        $pdf = Pdf::loadView('exports.work-permit-pdf', [
            'user' => $user,
            'practicum' => $practicum,
            'workPermit' => $workPermit,
        ])->setPaper('a4', 'portrait');

        return $pdf->download("Work-Permit-K3-{$user->nim_nip}-P{$practicum->id}.pdf");
    }

    public function downloadEquipmentChecklist(Request $request, int $practicumId)
    {
        $user = $request->user();
        $practicum = Practicum::with(['course.lab', 'masterItems', 'masterComponents'])->findOrFail($practicumId);
        $workPermit = WorkPermit::where('user_id', $user->id)
            ->where('practicum_id', $practicum->id)
            ->first();

        $pdf = Pdf::loadView('exports.equipment-checklist-pdf', [
            'user' => $user,
            'practicum' => $practicum,
            'workPermit' => $workPermit,
        ])->setPaper('a4', 'portrait');

        return $pdf->download("Ceklis-Peralatan-{$user->nim_nip}-P{$practicum->id}.pdf");
    }
}
