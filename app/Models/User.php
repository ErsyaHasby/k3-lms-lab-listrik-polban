<?php

namespace App\Models;

use Filament\Models\Contracts\FilamentUser;
use Filament\Panel;
use Illuminate\Contracts\Auth\MustVerifyEmail;
// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use App\Models\ProgramStudi;
use App\Models\Jurusan;
use App\Models\Logbook;

class User extends Authenticatable implements MustVerifyEmail, FilamentUser
{
    /** @use HasFactory<\Database\Factories\UserFactory> */
    use HasFactory, Notifiable;

    protected $appends = [
        'profile_photo_url',
        'full_kelas',
    ];

    public function canAccessPanel(Panel $panel): bool
    {
        // Only allow admins to access the panel
        return $this->role === 'admin';
    }

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'email',
        'password',
        'role',
        'nim_nip',
        'angkatan',
        'program_studi_id',
        'jurusan_id',
        'kelas',
        'avatar',
        'has_completed_pretest',
    ];

    public function getProfilePhotoUrlAttribute(): string
    {
        if ($this->avatar) {
            return asset('storage/' . $this->avatar);
        }

        return 'https://ui-avatars.com/api/?name=' . urlencode($this->name) . '&color=7F9CF5&background=EBF4FF';
    }

    public function getLogbookCountAttribute(): int
    {
        if ($this->role !== 'student') return 0;
        return Logbook::where('student_nim', $this->nim_nip)->count();
    }

    public function getRecentLogbooksAttribute()
    {
        if ($this->role !== 'student') return [];
        return Logbook::where('student_nim', $this->nim_nip)
            ->with('practicum')
            ->latest()
            ->take(5)
            ->get();
    }

    public function programStudi(): BelongsTo
    {
        return $this->belongsTo(ProgramStudi::class, 'program_studi_id');
    }

    public function jurusan(): BelongsTo
    {
        return $this->belongsTo(Jurusan::class, 'jurusan_id');
    }

    public function getFullKelasAttribute(): string
    {
        if ($this->role !== 'student' || !$this->angkatan || !$this->programStudi) {
            return '-';
        }

        $currentYear = (int) date('Y');
        $currentMonth = (int) date('m');
        $angkatanYear = (int) $this->angkatan;
        if ($angkatanYear < 100) {
            $angkatanYear += 2000;
        }

        // Academic year starts in August (8)
        $tingkat = $currentYear - $angkatanYear;
        if ($currentMonth >= 8) {
            $tingkat++;
        }

        if ($tingkat <= 0) return 'Calon Mahasiswa';

        $prodiName = $this->programStudi->name;
        $isD3 = str_contains(strtoupper($prodiName), 'D3');
        $maxTingkat = $isD3 ? 3 : 4;

        if ($tingkat > $maxTingkat) {
            return 'Lulus';
        }

        // Get prodi short name/identifier for the suffix (e.g. TOI, TL)
        // I'll use the identifier from the program_studis table if available,
        // or extract it from the name.
        $prodiSuffix = match ($this->programStudi->identifier) {
            '21' => 'TL',
            '64' => 'TOI',
            default => explode('-', $prodiName)[1] ?? $prodiName,
        };

        return $tingkat . ($this->kelas ?? '') . '-' . trim($prodiSuffix);
    }

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var list<string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    public function syncStudentProfileData(): void
    {
        if ($this->role !== 'student' || !$this->nim_nip || strlen($this->nim_nip) !== 9 || !is_numeric($this->nim_nip)) {
            return;
        }

        $needsUpdate = false;

        // Auto-detect angkatan if missing
        if (!$this->angkatan) {
            $this->angkatan = substr($this->nim_nip, 0, 2);
            $needsUpdate = true;
        }

        // Auto-detect jurusan if missing
        if (!$this->jurusan_id) {
            $jurusanCode = substr($this->nim_nip, 2, 2);
            $jurusan = Jurusan::where('identifier', $jurusanCode)->first();
            if ($jurusan) {
                $this->jurusan_id = $jurusan->id;
                $needsUpdate = true;
            }
        }

        // Auto-detect prodi if missing
        if (!$this->program_studi_id) {
            $prodiCode = substr($this->nim_nip, 4, 2);
            $prodi = ProgramStudi::where('identifier', $prodiCode)->first();
            if ($prodi) {
                $this->program_studi_id = $prodi->id;
                $needsUpdate = true;
            }
        }

        if ($needsUpdate) {
            $this->save();
        }
    }

    /**
     * Send the email verification notification.
     */
    public function sendEmailVerificationNotification()
    {
        $this->notify(new \App\Notifications\CustomVerifyEmail);
    }

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
            'has_completed_pretest' => 'boolean',
        ];
    }

    public function canAccessPanel(Panel $panel): bool
    {
        return true;
    }
}
