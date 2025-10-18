<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Course;
use Illuminate\Http\JsonResponse;

class CourseController extends Controller
{
    public function index($labId): JsonResponse
    {
        $courses = Course::where('lab_id', $labId)
            ->with(['practicums' => function($query) {
                $query->select('id', 'title', 'course_id', 'qr_code', 'qr_url');
            }])
            ->select('id', 'name', 'code', 'description', 'lab_id')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $courses
        ]);
    }

    public function show($id): JsonResponse
    {
        $course = Course::with(['practicums' => function($query) {
            $query->select('id', 'title', 'course_id', 'qr_code', 'qr_url');
        }])->findOrFail($id);

        return response()->json([
            'success' => true,
            'data' => $course
        ]);
    }
}
