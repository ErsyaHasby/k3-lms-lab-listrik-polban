<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Logbook extends Model
{
    protected $fillable = [
        'practicum_id',
        'student_name',
        'student_nim',
        'keterangan_komponen',
        'status',
        'score',
        'lecturer_notes',
        'submitted_at',
        'graded_at',
    ];

    protected $casts = [
        'submitted_at' => 'datetime',
        'graded_at' => 'datetime',
    ];

    public function practicum(): BelongsTo
    {
        return $this->belongsTo(Practicum::class);
    }

    public function entries(): HasMany
    {
        return $this->hasMany(LogbookEntry::class);
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class, 'student_nim', 'nim_nip');
    }
}
