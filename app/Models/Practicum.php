<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class Practicum extends Model
{
    use HasFactory;

    protected $fillable = ['title', 'course_id', 'qr_code', 'qr_url'];

    public function course(): BelongsTo
    {
        return $this->belongsTo(Course::class);
    }

    public function logbooks()
    {
        return $this->hasMany(Logbook::class);
    }

    public function masterInstructions(): BelongsToMany
    {
        return $this->belongsToMany(MasterInstruction::class, 'practicum_instruction')
            ->withPivot('step_number')
            ->orderByPivot('step_number');
    }

    public function practicumInstructions(): BelongsToMany
    {
        return $this->masterInstructions();
    }

    public function masterHazards(): BelongsToMany
    {
        return $this->belongsToMany(MasterHazard::class, 'practicum_hazard');
    }

    public function masterItems(): BelongsToMany
    {
        return $this->belongsToMany(MasterItem::class, 'practicum_item')
            ->withPivot('quantity', 'specifications', 'required');
    }

    public function pretestQuestions()
    {
        return $this->hasMany(PretestQuestion::class);
    }

    public function masterHazardAnalyses(): BelongsToMany
    {
        return $this->belongsToMany(MasterHazardAnalysis::class, 'practicum_hazard_analysis');
    }

    public function masterComponents(): BelongsToMany
    {
        return $this->belongsToMany(MasterComponent::class, 'practicum_component', 'practicum_id', 'component_id')
            ->withPivot('quantity', 'unit', 'required');
    }

    public function generateQRCode(): string
    {
        $url = url("/practicum/{$this->id}");
        $qrCodeDataUrl = "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=" . urlencode($url);

        $this->update([
            'qr_code' => $qrCodeDataUrl,
            'qr_url' => $url,
        ]);

        return $qrCodeDataUrl;
    }

    public function getQRCodeAttribute(): string
    {
        if (!$this->attributes['qr_code']) {
            return $this->generateQRCode();
        }

        return $this->attributes['qr_code'];
    }
}
