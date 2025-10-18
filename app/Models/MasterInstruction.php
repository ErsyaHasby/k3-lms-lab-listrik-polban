<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class MasterInstruction extends Model
{
    protected $fillable = [
        'title',
        'description',
        'icon',
    ];
}
