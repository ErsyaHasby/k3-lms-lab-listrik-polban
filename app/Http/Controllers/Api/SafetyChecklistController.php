<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\SafetyChecklistItem;
use Illuminate\Http\JsonResponse;

class SafetyChecklistController extends Controller
{
    public function index(): JsonResponse
    {
        $items = SafetyChecklistItem::active()
            ->orderBy('order')
            ->get(['id', 'name', 'order']);

        return response()->json([
            'success' => true,
            'data' => $items,
        ]);
    }
}
