<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Logbook extends Model
{
    protected $fillable = [
        'practicum_id',
        'student_name',
        'student_nim',
        'progress',
    ];

    public function practicum(): BelongsTo
    {
        return $this->belongsTo(Practicum::class);
    }
}
