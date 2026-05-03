<?php

namespace App\Http\Middleware;

use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that is loaded on the first page visit.
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determine the current asset version.
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        $user = $request->user();
        
        if ($user) {
            // Safely load and append only if user exists
            if ($user->role === 'student' && (!$user->jurusan_id || !$user->program_studi_id || !$user->angkatan)) {
                $user->syncStudentProfileData();
            }
            
            $user->load(['jurusan', 'programStudi']);
            $user->append(['logbook_count', 'recent_logbooks']);
        }

        return [
            ...parent::share($request),
            'auth' => [
                'user' => $user,
            ],
        ];
    }
}
