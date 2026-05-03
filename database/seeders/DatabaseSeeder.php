<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        \App\Models\Jurusan::create([
            'name' => 'Teknik Elektro',
            'identifier' => '13',
        ]);

        // Admin user
        \App\Models\User::factory()->create([
            'name' => 'Admin',
            'email' => 'admin@example.com',
            'role' => 'admin',
            'nim_nip' => '1234567890',
        ]);

        // Test student
        \App\Models\User::factory()->create([
            'name' => 'Test Student',
            'email' => 'student@example.com',
            'role' => 'student',
            'nim_nip' => '231364052',
        ]);

        // Test lecturer
        \App\Models\User::factory()->create([
            'name' => 'Dosen Debug',
            'email' => 'lecturer@example.com',
            'role' => 'lecturer',
            'nim_nip' => '1970010112345678',
            'email_verified_at' => now(),
        ]);

        $this->call([
            ProgramStudiSeeder::class,
            LabSeeder::class,
            CourseSeeder::class,
            MasterItemSeeder::class,
            MasterInstructionSeeder::class,
            MasterHazardSeeder::class,
            MasterHazardAnalysisSeeder::class,
            SafetyChecklistItemSeeder::class,
            PracticumSeeder::class,
            UserFlowFaqSeeder::class,
        ]);
    }
}
