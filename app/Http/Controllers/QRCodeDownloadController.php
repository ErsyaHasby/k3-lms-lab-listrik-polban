<?php

namespace App\Http\Controllers;

use App\Models\Practicum;
use App\Models\Lab;
use Illuminate\Http\Request;

class QRCodeDownloadController extends Controller
{
    public function download($id)
    {
        $practicum = Practicum::findOrFail($id);
        
        if (!$practicum->qr_code) {
            $practicum->generateQRCode();
        }

        // Generate QR with text using a different API that supports labels
        $url = url("/practicum/{$practicum->id}");
        $title = urlencode($practicum->title);
        
        // Use goqr.me API which supports adding text
        $qrWithTextUrl = "https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=" . urlencode($url);
        
        // Download QR
        $qrImageContent = @file_get_contents($qrWithTextUrl);
        
        if ($qrImageContent === false) {
            \Log::error('Failed to download QR code');
            return redirect($practicum->qr_code);
        }
        
        // Create a simple image with QR + text using basic image manipulation
        // Since GD is not available, we'll create an HTML page that user can screenshot
        // Or we return the QR with instructions
        
        $filename = 'QR_' . str_replace(' ', '_', $practicum->title) . '.png';
        
        // For now, return QR with filename that includes the title
        // User can add text manually or we can provide an HTML preview page
        return response($qrImageContent)
            ->header('Content-Type', 'image/png')
            ->header('Content-Disposition', 'attachment; filename="' . $filename . '"')
            ->header('X-Practicum-Title', $practicum->title);
    }

    public function downloadLab($id)
    {
        $lab = Lab::findOrFail($id);

        if (!$lab->qr_code) {
            $lab->generateQRCode();
        }

        $url = url("/lab/{$lab->id}");
        $qrWithTextUrl = "https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=" . urlencode($url);

        $qrImageContent = @file_get_contents($qrWithTextUrl);

        if ($qrImageContent === false) {
            \Log::error('Failed to download Lab QR code');
            return redirect($lab->qr_code);
        }

        $filename = 'QR_LAB_' . str_replace(' ', '_', $lab->name) . '.png';

        return response($qrImageContent)
            ->header('Content-Type', 'image/png')
            ->header('Content-Disposition', 'attachment; filename="' . $filename . '"')
            ->header('X-Lab-Name', $lab->name);
    }
}
