<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SafetyVideo extends Model
{
    protected $fillable = [
        'title',
        'description',
        'url',
        'order',
        'is_active',
    ];
}
