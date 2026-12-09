<?php

namespace App\Http\Controllers;

use App\Models\Course;
use App\Models\LearningMaterial;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class LearningMaterialController extends Controller
{
    public function index(Request $request): Response
    {
        $user = $request->user();

        $materials = LearningMaterial::with(['course.lab', 'author:id,name,role'])
            ->when($user->role === 'student', fn ($q) => $q->where('is_published', true))
            ->latest()
            ->get();

        $courses = Course::with('lab:id,name')->select('id', 'name', 'lab_id')->get();

        return Inertia::render('LearningClass', [
            'materials' => $materials,
            'courses' => $courses,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $user = $request->user();
        if (!in_array($user->role, ['lecturer', 'admin'], true)) {
            abort(403, 'Hanya dosen atau admin yang dapat menambahkan materi pembelajaran.');
        }

        $validated = $request->validate([
            'course_id' => 'nullable|exists:courses,id',
            'title' => 'required|string|max:255',
            'description' => 'nullable|string|max:2000',
            'type' => 'required|in:document,video,link',
            'file' => 'nullable|file|mimes:pdf,ppt,pptx,doc,docx|max:10240',
            'video_url' => 'nullable|url|max:500',
            'external_url' => 'nullable|url|max:500',
        ]);

        $filePath = null;
        if ($request->hasFile('file')) {
            $filePath = $request->file('file')->store('learning-materials', 'public');
        }

        LearningMaterial::create([
            'course_id' => $validated['course_id'] ?? null,
            'user_id' => $user->id,
            'title' => $validated['title'],
            'description' => $validated['description'] ?? null,
            'type' => $validated['type'],
            'file_path' => $filePath,
            'video_url' => $validated['video_url'] ?? null,
            'external_url' => $validated['external_url'] ?? null,
            'is_published' => true,
        ]);

        return back()->with('status', 'Materi pembelajaran berhasil ditambahkan.');
    }

    public function destroy(Request $request, LearningMaterial $material): RedirectResponse
    {
        $user = $request->user();
        if ($user->role !== 'admin' && $material->user_id !== $user->id) {
            abort(403, 'Anda tidak memiliki izin untuk menghapus materi ini.');
        }

        if ($material->file_path) {
            Storage::disk('public')->delete($material->file_path);
        }

        $material->delete();

        return back()->with('status', 'Materi pembelajaran dihapus.');
    }
}
