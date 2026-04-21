<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class SafetyChecklistItemSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $items = [
            ['name' => 'WEARPACK',                'order' => 1, 'is_active' => true],
            ['name' => 'SAFETY SHOES',            'order' => 2, 'is_active' => true],
            ['name' => 'SARUNG TANGAN ISOLASI',   'order' => 3, 'is_active' => true],
            ['name' => 'KACAMATA PELINDUNG',      'order' => 4, 'is_active' => true],
            ['name' => 'HELM SAFETY',             'order' => 5, 'is_active' => true],
        ];

        foreach ($items as $item) {
            DB::table('safety_checklist_items')->insertOrIgnore([
                'name'       => $item['name'],
                'order'      => $item['order'],
                'is_active'  => $item['is_active'],
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }
    }
}
