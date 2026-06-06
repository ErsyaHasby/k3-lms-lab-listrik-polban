<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class PretestQuestion extends Model
{
    protected $fillable = [
        'practicum_id',
        'question',
        'option_a',
        'option_b',
        'option_c',
        'option_d',
        'correct_answer',
        'order',
    ];

    /**
     * Hide correct_answer from JSON serialization by default
     * to prevent leaking answers to the frontend.
     */
    protected $hidden = [
        'correct_answer',
    ];

    /**
     * Relationship to Practicum
     * If practicum_id is null, it's a general question for all practicums
     */
    public function practicum(): BelongsTo
    {
        return $this->belongsTo(Practicum::class);
    }
}
