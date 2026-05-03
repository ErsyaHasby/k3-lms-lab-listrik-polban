<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Guideline extends Model
{
    protected $fillable = [
        'title',
        'content',
        'icon',
        'order',
        'is_active',
    ];
}
