<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class PracticumSchedule extends Model
{
    protected $fillable = [
        'practicum_id',
        'lab_id',
        'title',
        'schedule_date',
        'start_time',
        'end_time',
        'kelas',
        'description',
        'is_active',
    ];

    protected $casts = [
        'schedule_date' => 'date',
        'is_active' => 'boolean',
    ];

    public function practicum(): BelongsTo
    {
        return $this->belongsTo(Practicum::class);
    }

    public function lab(): BelongsTo
    {
        return $this->belongsTo(Lab::class);
    }
}
