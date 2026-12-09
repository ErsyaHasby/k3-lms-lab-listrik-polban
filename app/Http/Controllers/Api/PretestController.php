<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Student;
use App\Models\PretestQuestion;
use App\Models\PretestResult;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class PretestController extends Controller
{
    /**
     * Check if a student (by NIM) has already passed the pre-test.
     *
     * Logic:
     * - NIM is the PRIMARY identifier
     * - If NIM exists in DB:
     *   - Name matches (case-insensitive) → proceed normally
     *   - Name doesn't match → return name_mismatch with the actual name for confirmation
     * - If NIM doesn't exist → create new student
     */
    public function checkNim(Request $request): JsonResponse
    {
        $request->validate([
            'nim' => 'required|string|size:9',
            'name' => 'required|string|max:255',
            'confirm_name' => 'sometimes|boolean', // true if user confirmed the suggested name
        ]);

        $existingStudent = Student::where('nim', $request->nim)->first();

        // NIM already exists in database
        if ($existingStudent) {
            $namesMatch = mb_strtolower(trim($existingStudent->name)) === mb_strtolower(trim($request->name));

            // Names don't match and user hasn't confirmed yet
            if (!$namesMatch && !$request->input('confirm_name', false)) {
                return response()->json([
                    'name_mismatch' => true,
                    'actual_name' => $existingStudent->name,
                    'message' => 'Sepertinya Anda salah memasukkan nama. Apakah nama Anda ' . $existingStudent->name . '?',
                ]);
            }

            // Use the existing student (names match or user confirmed)
            $student = $existingStudent;
            $passed = $student->hasPassedPretest();
            $latestResult = $student->pretestResults()->latest()->first();

            return response()->json([
                'passed' => $passed,
                'name_mismatch' => false,
                'student' => [
                    'id' => $student->id,
                    'nim' => $student->nim,
                    'name' => $student->name,
                ],
                'latest_result' => $latestResult ? [
                    'score' => $latestResult->score,
                    'passed' => $latestResult->passed,
                    'taken_at' => $latestResult->created_at->toDateTimeString(),
                ] : null,
            ]);
        }

        // NIM doesn't exist → create new student
        $student = Student::create([
            'nim' => $request->nim,
            'name' => $request->name,
        ]);

        return response()->json([
            'passed' => false,
            'name_mismatch' => false,
            'student' => [
                'id' => $student->id,
                'nim' => $student->nim,
                'name' => $student->name,
            ],
            'latest_result' => null,
        ]);
    }

    /**
     * Get all pre-test questions (without correct answers).
     * If practicum_id is provided, get questions specific to that practicum + general questions.
     * Otherwise, get all general questions (practicum_id = null).
     */
    public function questions(Request $request): JsonResponse
    {
        $practicumId = $request->input('practicum_id');

        if ($practicumId) {
            // Get questions specific to this practicum OR general questions (practicum_id = null)
            $questions = PretestQuestion::where(function ($query) use ($practicumId) {
                $query->where('practicum_id', $practicumId)
                    ->orWhereNull('practicum_id');
            })
                ->orderBy('order')
                ->get();
        } else {
            // Get only general questions
            $questions = PretestQuestion::whereNull('practicum_id')
                ->orderBy('order')
                ->get();
        }

        return response()->json([
            'data' => $questions,
            'total' => $questions->count(),
        ]);
    }

    /**
     * Submit pre-test answers and calculate score.
     */
    public function submit(Request $request): JsonResponse
    {
        $request->validate([
            'nim' => 'required|string|size:9',
            'name' => 'required|string|max:255',
            'answers' => 'required|array',
            'practicum_id' => 'nullable|exists:practicums,id',
        ]);

        // Find or create student
        $student = Student::firstOrCreate(
            ['nim' => $request->nim],
            ['name' => $request->name]
        );

        // Check if already passed FOR THIS SPECIFIC PRACTICUM
        $practicumId = $request->input('practicum_id');
        if ($student->hasPassedPretest($practicumId)) {
            return response()->json([
                'message' => 'Anda sudah lulus pre-test untuk praktikum ini sebelumnya.',
                'passed' => true,
                'score' => 100,
            ]);
        }

        // Get questions with correct answers based on practicum
        $practicumId = $request->input('practicum_id');

        if ($practicumId) {
            // Get questions specific to this practicum OR general questions
            $questions = PretestQuestion::where(function ($query) use ($practicumId) {
                $query->where('practicum_id', $practicumId)
                    ->orWhereNull('practicum_id');
            })->get();
        } else {
            // Get only general questions
            $questions = PretestQuestion::whereNull('practicum_id')->get();
        }
        $totalQuestions = $questions->count();
        $correctCount = 0;
        $answers = $request->answers; // Get answers once

        \Log::debug('Pretest Submit Debug', [
            'received_answers' => $answers,
            'total_questions' => $totalQuestions,
        ]);

        foreach ($questions as $question) {
            // Try both string and integer keys since JSON keys come as strings
            $submittedAnswer = $answers[$question->id] ?? $answers[(string)$question->id] ?? '';
            $submittedAnswer = strtoupper(trim($submittedAnswer));
            $correctAnswer = strtoupper(trim($question->correct_answer));

            \Log::debug('Question Check', [
                'question_id' => $question->id,
                'submitted' => $submittedAnswer,
                'correct' => $correctAnswer,
                'match' => $submittedAnswer === $correctAnswer,
            ]);

            if ($submittedAnswer === $correctAnswer) {
                $correctCount++;
            }
        }

        // Calculate score (0-100)
        $score = $totalQuestions > 0
            ? round(($correctCount / $totalQuestions) * 100)
            : 0;

        $passed = $score > 90;

        // Save the result with practicum_id
        PretestResult::create([
            'student_id' => $student->id,
            'practicum_id' => $practicumId, // Store practicum_id
            'score' => $score,
            'passed' => $passed,
            'total_questions' => $totalQuestions,
            'correct_answers' => $correctCount,
        ]);

        if ($passed) {
            // Only update user.has_completed_pretest if NO practicum specified (general pretest)
            // For practicum-specific pretest, we don't update the user flag
            if (!$practicumId) {
                $user = \App\Models\User::where('nim_nip', $student->nim)->first();
                if ($user) {
                    $user->update(['has_completed_pretest' => true]);
                }
            }
        }

        return response()->json([
            'passed' => $passed,
            'score' => $score,
            'correct_answers' => $correctCount,
            'total_questions' => $totalQuestions,
            'message' => $passed
                ? 'Selamat! Skor Anda di atas 90. Access Card K3 Anda telah diterbitkan.'
                : 'Skor Anda belum mencukupi. Syarat kelulusan adalah di atas 90 (> 90). Silakan ulangi pre-test.',
        ]);
    }
}
