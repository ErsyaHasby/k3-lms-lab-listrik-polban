<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class DownloadableFile extends Model
{
    protected $fillable = [
        'title',
        'category',
        'path',
        'filename',
        'order',
        'is_active',
    ];
}
