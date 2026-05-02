<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class AdminDocumentation extends Model
{
    protected $fillable = [
        'title',
        'content',
        'category',
        'order',
        'is_active',
    ];
}
