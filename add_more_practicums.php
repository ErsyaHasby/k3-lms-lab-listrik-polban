<?php

require __DIR__.'/vendor/autoload.php';

$app = require_once __DIR__.'/bootstrap/app.php';
$app->make(Illuminate\Contracts\Console\Kernel::class)->bootstrap();

// Authenticate as admin
$admin = App\Models\User::find(1);
if ($admin) {
    auth()->login($admin);
}

echo "🚀 Menambahkan praktikum...\n\n";

// Ambil course yang sudah ada
$courses = App\Models\Course::all();

if ($courses->count() < 2) {
    echo "❌ Course tidak cukup! Jalankan seed_practicums_only.php terlebih dahulu.\n";
    exit(1);
}

// Ambil master data yang sudah ada
$hazards = App\Models\MasterHazard::all();
$items = App\Models\MasterItem::all();
$instructions = App\Models\MasterInstruction::all();
$analyses = App\Models\MasterHazardAnalysis::all();

// Buat 3 praktikum tambahan
$practicums = [
    [
        'title' => 'Pengukuran Tegangan dan Arus',
        'course_id' => $courses[0]->id,
        'hazard_ids' => [$hazards[0]->id ?? 1],
        'item_data' => [
            $items[0]->id ?? 1 => ['quantity' => 1, 'specifications' => 'Digital multimeter'],
        ],
        'instruction_ids' => [
            $instructions[0]->id ?? 1 => ['step_number' => 1],
            $instructions[1]->id ?? 2 => ['step_number' => 2],
        ],
        'analysis_ids' => [$analyses[0]->id ?? 1],
    ],
    [
        'title' => 'React Hooks dan State Management',
        'course_id' => $courses[1]->id,
        'hazard_ids' => [$hazards[2]->id ?? 3],
        'item_data' => [
            $items[3]->id ?? 4 => ['quantity' => 1, 'specifications' => 'RAM 8GB+'],
        ],
        'instruction_ids' => [
            $instructions[0]->id ?? 1 => ['step_number' => 1],
        ],
        'analysis_ids' => [$analyses[2]->id ?? 3],
    ],
    [
        'title' => 'Dioda dan Rectifier',
        'course_id' => $courses[0]->id,
        'hazard_ids' => [$hazards[0]->id ?? 1, $hazards[1]->id ?? 2],
        'item_data' => [
            $items[0]->id ?? 1 => ['quantity' => 1, 'specifications' => 'Digital'],
            $items[1]->id ?? 2 => ['quantity' => 1, 'specifications' => 'Standard'],
        ],
        'instruction_ids' => [
            $instructions[0]->id ?? 1 => ['step_number' => 1],
            $instructions[1]->id ?? 2 => ['step_number' => 2],
        ],
        'analysis_ids' => [$analyses[0]->id ?? 1],
    ],
];

foreach ($practicums as $index => $data) {
    $p = App\Models\Practicum::create([
        'title' => $data['title'],
        'course_id' => $data['course_id']
    ]);
    
    $p->masterHazards()->attach($data['hazard_ids']);
    $p->masterItems()->attach($data['item_data']);
    $p->masterInstructions()->attach($data['instruction_ids']);
    $p->masterHazardAnalyses()->attach($data['analysis_ids']);
    
    echo "  ✓ Praktikum " . ($index + 1) . ": {$p->title}\n";
}

echo "\n✅ Berhasil menambahkan 3 praktikum baru!\n";
echo "Total praktikum sekarang: " . App\Models\Practicum::count() . "\n";
