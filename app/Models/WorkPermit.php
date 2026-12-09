<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class WorkPermit extends Model
{
    protected $fillable = [
        'user_id',
        'practicum_id',
        'checked_items',
        'checked_components',
        'notes',
        'status',
        'submitted_at',
    ];

    protected $casts = [
        'checked_items' => 'array',
        'checked_components' => 'array',
        'submitted_at' => 'datetime',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function practicum(): BelongsTo
    {
        return $this->belongsTo(Practicum::class);
    }
}
