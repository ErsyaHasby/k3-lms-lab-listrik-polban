<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Lab;
use Illuminate\Http\JsonResponse;

class LabController extends Controller
{
    public function index(): JsonResponse
    {
        $labs = Lab::select('id', 'name', 'code', 'description', 'capacity', 'image_path')
            ->get()
            ->map(function ($lab) {
                $lab->image_url = $lab->image_path ? asset('storage/' . $lab->image_path) : null;
                return $lab;
            });

        return response()->json([
            'success' => true,
            'data' => $labs
        ]);
    }

    public function show($id): JsonResponse
    {
        $lab = Lab::with(['courses' => function($query) {
            $query->select('id', 'name', 'code', 'description', 'lab_id');
        }])->findOrFail($id);

        $lab->image_url = $lab->image_path ? asset('storage/' . $lab->image_path) : null;

        return response()->json([
            'success' => true,
            'data' => $lab
        ]);
    }
}
