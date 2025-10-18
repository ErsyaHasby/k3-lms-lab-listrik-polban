<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class MasterHazardAnalysis extends Model
{
    protected $fillable = [
        'potensi_bahaya',
        'frequensi',
        'severity',
        'mitigasi',
    ];

    // Accessor untuk risk rating (frequensi * severity)
    public function getRiskRatingAttribute()
    {
        return $this->frequensi * $this->severity;
    }

    // Accessor untuk prioritas bahaya
    public function getPrioritasBahayaAttribute()
    {
        $riskRating = $this->risk_rating;
        
        if ($riskRating <= 4) {
            return 'Low Risk';
        } elseif ($riskRating <= 8) {
            return 'Medium Risk';
        } else {
            return 'High Risk';
        }
    }

    // Accessor untuk frequensi text
    public function getFrequensiTextAttribute()
    {
        $frequensiMap = [
            1 => 'Sangat Jarang',
            2 => 'Jarang',
            3 => 'Kadang-kadang',
            4 => 'Sering',
            5 => 'Sangat Sering',
        ];

        return $frequensiMap[$this->frequensi] ?? 'Unknown';
    }

    // Accessor untuk severity text
    public function getSeverityTextAttribute()
    {
        $severityMap = [
            1 => 'Sangat Ringan',
            2 => 'Ringan',
            3 => 'Sedang',
            4 => 'Berat',
            5 => 'Sangat Berat',
        ];

        return $severityMap[$this->severity] ?? 'Unknown';
    }

    // Relasi many-to-many dengan Practicum
    public function practicums()
    {
        return $this->belongsToMany(Practicum::class, 'practicum_hazard_analysis');
    }
}
