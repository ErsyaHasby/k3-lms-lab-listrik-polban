<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PretestQuestion extends Model
{
    protected $fillable = [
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
}
