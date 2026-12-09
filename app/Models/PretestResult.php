<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class PretestResult extends Model
{
    protected $fillable = [
        'student_id',
        'practicum_id',
        'score',
        'passed',
        'total_questions',
        'correct_answers',
    ];

    protected $casts = [
        'passed' => 'boolean',
    ];

    public function student(): BelongsTo
    {
        return $this->belongsTo(Student::class);
    }

    public function practicum(): BelongsTo
    {
        return $this->belongsTo(Practicum::class);
    }
}
