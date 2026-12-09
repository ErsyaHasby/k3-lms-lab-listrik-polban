<?php

namespace App\Http\Controllers;

use App\Models\Logbook;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class LecturerController extends Controller
{
    public function gradeLogbook(Request $request, Logbook $logbook): RedirectResponse
    {
        $user = $request->user();
        if (!in_array($user->role, ['lecturer', 'admin'], true)) {
            abort(403, 'Hanya dosen atau admin yang dapat menilai logbook.');
        }

        $validated = $request->validate([
            'score' => 'required|integer|min:0|max:100',
            'lecturer_notes' => 'nullable|string|max:1000',
        ]);

        $logbook->update([
            'score' => $validated['score'],
            'lecturer_notes' => $validated['lecturer_notes'] ?? null,
            'graded_at' => now(),
        ]);

        return back()->with('status', 'Nilai logbook berhasil disimpan.');
    }
}
