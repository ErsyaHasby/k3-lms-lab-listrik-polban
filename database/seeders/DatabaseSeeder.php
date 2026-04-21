<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Create a dummy user for admin logs
        \App\Models\User::factory()->create([
            'name' => 'Admin',
            'email' => 'admin@example.com',
        ]);

        $this->call([
            LabSeeder::class,
            CourseSeeder::class,
            MasterItemSeeder::class,
            MasterInstructionSeeder::class,
            MasterHazardSeeder::class,
            MasterHazardAnalysisSeeder::class,
            PracticumSeeder::class,
            SafetyChecklistItemSeeder::class,
        ]);
    }
}
