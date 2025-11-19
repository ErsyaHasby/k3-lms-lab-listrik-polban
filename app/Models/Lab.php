<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Lab extends Model
{
    protected $fillable = [
        'name',
        'code',
        'description',
        'capacity',
        'location',
        'introduction_content',
        'qr_code',
        'qr_url',
    ];

    public function courses(): HasMany
    {
        return $this->hasMany(Course::class);
    }

    public function generateQRCode(): string
    {
        $url = url("/lab/{$this->id}");
        $qrCodeDataUrl = "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=" . urlencode($url);

        $this->update([
            'qr_code' => $qrCodeDataUrl,
            'qr_url' => $url,
        ]);

        return $qrCodeDataUrl;
    }

    public function getQRCodeAttribute(): string
    {
        if (!($this->attributes['qr_code'] ?? null)) {
            return $this->generateQRCode();
        }

        return $this->attributes['qr_code'];
    }
}
