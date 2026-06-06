<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Student extends Model
{
    protected $fillable = [
        'nim',
        'name',
    ];

    public function pretestResults(): HasMany
    {
        return $this->hasMany(PretestResult::class);
    }

    public function logbooks(): HasMany
    {
        return $this->hasMany(Logbook::class, 'student_nim', 'nim');
    }

    /**
     * Check if the student has passed the pre-test.
     * If practicum_id is provided, check specific practicum
     * If practicum_id is null, check general pretest
     */
    public function hasPassedPretest(?int $practicumId = null): bool
    {
        $query = $this->pretestResults()->where('passed', true);

        if ($practicumId !== null) {
            // Check specific practicum pretest
            $query->where('practicum_id', $practicumId);
        } else {
            // Check general pretest (practicum_id = NULL)
            $query->whereNull('practicum_id');
        }

        return $query->exists();
    }
}
