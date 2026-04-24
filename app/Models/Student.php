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
     */
    public function hasPassedPretest(): bool
    {
        return $this->pretestResults()->where('passed', true)->exists();
    }
}
