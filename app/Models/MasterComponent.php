<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class MasterComponent extends Model
{
    use HasFactory;

    protected $fillable = ['name', 'description'];

    public function practicums(): BelongsToMany
    {
        return $this->belongsToMany(Practicum::class, 'practicum_component')
            ->withPivot('quantity', 'unit', 'required');
    }
}
