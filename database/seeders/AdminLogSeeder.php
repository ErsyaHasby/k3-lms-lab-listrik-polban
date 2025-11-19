<?php

namespace Database\Seeders;

use App\Models\AdminLog;
use Illuminate\Database\Seeder;

class AdminLogSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $logs = [
            [
                'user_id' => 1,
                'action' => 'create',
                'model' => 'Lab',
                'model_id' => 1,
                'ip_address' => '127.0.0.1',
            ],
            [
                'user_id' => 1,
                'action' => 'create',
                'model' => 'Course',
                'model_id' => 1,
                'ip_address' => '127.0.0.1',
            ],
            [
                'user_id' => 1,
                'action' => 'create',
                'model' => 'Practicum',
                'model_id' => 1,
                'ip_address' => '127.0.0.1',
            ],
            [
                'user_id' => 1,
                'action' => 'update',
                'model' => 'Lab',
                'model_id' => 2,
                'ip_address' => '127.0.0.1',
            ],
            [
                'user_id' => 1,
                'action' => 'delete',
                'model' => 'Course',
                'model_id' => 3,
                'ip_address' => '127.0.0.1',
            ],
        ];

        foreach ($logs as $log) {
            AdminLog::create($log);
        }
    }
}
