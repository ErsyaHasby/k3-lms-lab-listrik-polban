<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\SafetyVideo;
use App\Models\LandingFeature;
use App\Models\LandingStep;
use App\Models\DownloadableFile;
use App\Models\SystemSetting;
use Illuminate\Http\Request;

class ContentController extends Controller
{
    public function index()
    {
        $videos = SafetyVideo::where('is_active', true)->orderBy('order')->get();
        $features = LandingFeature::where('is_active', true)->orderBy('order')->get();
        $steps = LandingStep::where('is_active', true)->orderBy('order')->get();
        $files = DownloadableFile::where('is_active', true)->orderBy('order')->get();
        
        $settings = SystemSetting::pluck('value', 'key');

        return response()->json([
            'videos' => $videos,
            'features' => $features,
            'steps' => $steps,
            'files' => $files,
            'settings' => $settings,
        ]);
    }
}
