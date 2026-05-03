<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Auth\Events\Registered;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules;
use Inertia\Inertia;
use Inertia\Response;

class RegisteredUserController extends Controller
{
    /**
     * Display the registration view.
     */
    public function create(): Response
    {
        return Inertia::render('Auth/Register');
    }

    /**
     * Handle an incoming registration request.
     *
     * @throws \Illuminate\Validation\ValidationException
     */
    public function store(Request $request): RedirectResponse
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'nim_nip' => 'required|string|max:255|unique:'.User::class,
            'email' => 'required|string|lowercase|email|max:255|unique:'.User::class,
            'password' => ['required', 'confirmed', \Illuminate\Validation\Rules\Password::min(8)->mixedCase()->numbers()],
            'kelas' => 'nullable|string|max:1',
        ]);

        $nim_nip = $request->nim_nip;
        $role = 'lecturer';
        $angkatan = null;
        $program_studi_id = null;
        $jurusan_id = null;

        // Auto-detection logic for Students (9 digits)
        if (strlen($nim_nip) === 9 && is_numeric($nim_nip)) {
            $role = 'student';
            
            // 231364052 -> 23 -> 2023
            $yearPrefix = substr($nim_nip, 0, 2);
            $angkatan = $yearPrefix; // Store as 2-digit, logic in model handles full year

            // 231364052 -> digits 3 & 4 are '13' (Jurusan)
            $jurusanCode = substr($nim_nip, 2, 2);
            $jurusan = \App\Models\Jurusan::where('identifier', $jurusanCode)->first();
            $jurusan_id = $jurusan ? $jurusan->id : null;

            // 231364052 -> digits 5 & 6 are '64' (Prodi)
            $prodiCode = substr($nim_nip, 4, 2);
            $prodi = \App\Models\ProgramStudi::where('identifier', $prodiCode)->first();
            $program_studi_id = $prodi ? $prodi->id : null;
        }

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'role' => $role,
            'nim_nip' => $nim_nip,
            'angkatan' => $angkatan,
            'program_studi_id' => $program_studi_id,
            'jurusan_id' => $jurusan_id,
            'kelas' => $request->kelas,
        ]);

        event(new Registered($user));

        Auth::login($user);

        return redirect(route('dashboard', absolute: false));
    }
}
