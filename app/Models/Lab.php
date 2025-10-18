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
    ];

    public function courses(): HasMany
    {
        return $this->hasMany(Course::class);
    }
}
