<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class LogbookEntry extends Model
{
    use HasFactory;

    protected $fillable = [
        'logbook_id',
        'tanggal',
        'pertemuan',
        'kegiatan',
        'evaluasi',
        'keterangan',
        'solusi',
        'validasi',
    ];

    protected $casts = [
        'tanggal' => 'date',
    ];

    /**
     * Get the logbook that owns the entry.
     */
    public function logbook()
    {
        return $this->belongsTo(Logbook::class);
    }
}
