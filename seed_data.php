<?php

require __DIR__.'/vendor/autoload.php';

$app = require_once __DIR__.'/bootstrap/app.php';
$app->make(Illuminate\Contracts\Console\Kernel::class)->bootstrap();

// Authenticate as admin user (ID 1)
$admin = App\Models\User::find(1);
if ($admin) {
    auth()->login($admin);
    echo "✓ Authenticated as: {$admin->name}\n";
} else {
    echo "⚠ Warning: Admin user not found, creating without authentication\n";
}

echo "🚀 Mulai membuat data...\n\n";

// Buat 2 Lab Baru
$lab1 = App\Models\Lab::create([
    'name' => 'Laboratorium Elektronika Digital',
    'code' => 'Zap',
    'description' => 'Laboratorium untuk praktikum elektronika dan rangkaian digital',
    'capacity' => 30,
    'location' => 'Gedung A Lantai 2'
]);

$lab2 = App\Models\Lab::create([
    'name' => 'Laboratorium Pemrograman Lanjut',
    'code' => 'Flame',
    'description' => 'Laboratorium untuk praktikum pemrograman dan algoritma',
    'capacity' => 40,
    'location' => 'Gedung B Lantai 3'
]);

echo "✅ 2 Lab berhasil dibuat\n";

// Buat Courses
$course1 = App\Models\Course::create([
    'name' => 'Elektronika Dasar',
    'code' => 'ELD-101',
    'lab_id' => $lab1->id
]);

$course2 = App\Models\Course::create([
    'name' => 'Pemrograman Web',
    'code' => 'PWB-201',
    'lab_id' => $lab2->id
]);

echo "✅ 2 Course berhasil dibuat\n";

// Master Hazards
$hazard1 = App\Models\MasterHazard::create([
    'title' => 'Sengatan Listrik',
    'description' => 'Bahaya tersengat listrik dari komponen elektronik yang bertegangan tinggi',
    'icon' => 'Zap'
]);

$hazard2 = App\Models\MasterHazard::create([
    'title' => 'Komponen Panas',
    'description' => 'Bahaya terbakar dari komponen yang menghasilkan panas berlebih',
    'icon' => 'Flame'
]);

$hazard3 = App\Models\MasterHazard::create([
    'title' => 'Radiasi Layar',
    'description' => 'Paparan radiasi dari layar komputer dalam waktu lama',
    'icon' => 'AlertTriangle'
]);

echo "✅ 3 Master Hazards berhasil dibuat\n";

// Master Items
$item1 = App\Models\MasterItem::create(['name' => 'Multimeter Digital', 'unit' => 'unit']);
$item2 = App\Models\MasterItem::create(['name' => 'Breadboard', 'unit' => 'unit']);
$item3 = App\Models\MasterItem::create(['name' => 'Resistor', 'unit' => 'buah']);
$item4 = App\Models\MasterItem::create(['name' => 'Laptop', 'unit' => 'unit']);
$item5 = App\Models\MasterItem::create(['name' => 'Kabel USB', 'unit' => 'buah']);

echo "✅ 5 Master Items berhasil dibuat\n";

// Master Instructions
$instruction1 = App\Models\MasterInstruction::create([
    'title' => 'Persiapan Alat',
    'description' => 'Pastikan semua alat dalam kondisi baik dan siap digunakan'
]);

$instruction2 = App\Models\MasterInstruction::create([
    'title' => 'Gunakan APD',
    'description' => 'Gunakan Alat Pelindung Diri seperti sarung tangan dan kacamata safety'
]);

$instruction3 = App\Models\MasterInstruction::create([
    'title' => 'Periksa Tegangan',
    'description' => 'Periksa tegangan listrik sebelum menyalakan perangkat'
]);

$instruction4 = App\Models\MasterInstruction::create([
    'title' => 'Posisi Duduk Ergonomis',
    'description' => 'Atur posisi duduk dan layar agar ergonomis'
]);

echo "✅ 4 Master Instructions berhasil dibuat\n";

// Master Hazard Analyses
$analysis1 = App\Models\MasterHazardAnalysis::create([
    'potensi_bahaya' => 'Sengatan Listrik',
    'frequensi' => 2,
    'severity' => 5,
    'risk_ratio' => 10,
    'mitigasi' => 'Matikan power supply sebelum merangkai, gunakan sarung tangan isolasi'
]);

$analysis2 = App\Models\MasterHazardAnalysis::create([
    'potensi_bahaya' => 'Komponen Panas',
    'frequensi' => 3,
    'severity' => 3,
    'risk_ratio' => 9,
    'mitigasi' => 'Tunggu komponen dingin sebelum disentuh, gunakan pinset'
]);

$analysis3 = App\Models\MasterHazardAnalysis::create([
    'potensi_bahaya' => 'Radiasi Layar',
    'frequensi' => 1,
    'severity' => 2,
    'risk_ratio' => 2,
    'mitigasi' => 'Gunakan filter layar, istirahat setiap 20 menit'
]);

echo "✅ 3 Master Hazard Analyses berhasil dibuat\n\n";
echo "🔬 Membuat 4 Praktikum dengan relasi lengkap...\n\n";

// Praktikum 1: Rangkaian Seri dan Paralel
$p1 = App\Models\Practicum::create([
    'title' => 'Rangkaian Seri dan Paralel',
    'course_id' => $course1->id
]);
$p1->masterHazards()->attach([$hazard1->id, $hazard2->id]);
$p1->masterItems()->attach([
    $item1->id => ['quantity' => 1, 'specifications' => 'Digital, range 0-1000V'],
    $item2->id => ['quantity' => 1, 'specifications' => '830 tie points'],
    $item3->id => ['quantity' => 10, 'specifications' => '1kΩ, 1/4W']
]);
$p1->masterInstructions()->attach([
    $instruction1->id => ['step_number' => 1],
    $instruction2->id => ['step_number' => 2],
    $instruction3->id => ['step_number' => 3]
]);
$p1->masterHazardAnalyses()->attach([$analysis1->id, $analysis2->id]);
echo "  ✓ Praktikum 1: {$p1->title}\n";

// Praktikum 2: Transistor dan Amplifier
$p2 = App\Models\Practicum::create([
    'title' => 'Transistor dan Amplifier',
    'course_id' => $course1->id
]);
$p2->masterHazards()->attach([$hazard1->id, $hazard2->id]);
$p2->masterItems()->attach([
    $item1->id => ['quantity' => 1, 'specifications' => 'Digital, range 0-1000V'],
    $item2->id => ['quantity' => 1, 'specifications' => '830 tie points'],
    $item3->id => ['quantity' => 5, 'specifications' => '10kΩ, 1/4W']
]);
$p2->masterInstructions()->attach([
    $instruction1->id => ['step_number' => 1],
    $instruction2->id => ['step_number' => 2],
    $instruction3->id => ['step_number' => 3]
]);
$p2->masterHazardAnalyses()->attach([$analysis1->id, $analysis2->id]);
echo "  ✓ Praktikum 2: {$p2->title}\n";

// Praktikum 3: HTML dan CSS Dasar
$p3 = App\Models\Practicum::create([
    'title' => 'HTML dan CSS Dasar',
    'course_id' => $course2->id
]);
$p3->masterHazards()->attach([$hazard3->id]);
$p3->masterItems()->attach([
    $item4->id => ['quantity' => 1, 'specifications' => 'RAM min 4GB, Browser modern'],
    $item5->id => ['quantity' => 1, 'specifications' => 'USB Type-C atau Type-A']
]);
$p3->masterInstructions()->attach([
    $instruction1->id => ['step_number' => 1],
    $instruction4->id => ['step_number' => 2]
]);
$p3->masterHazardAnalyses()->attach([$analysis3->id]);
echo "  ✓ Praktikum 3: {$p3->title}\n";

// Praktikum 4: JavaScript dan DOM
$p4 = App\Models\Practicum::create([
    'title' => 'JavaScript dan DOM Manipulation',
    'course_id' => $course2->id
]);
$p4->masterHazards()->attach([$hazard3->id]);
$p4->masterItems()->attach([
    $item4->id => ['quantity' => 1, 'specifications' => 'RAM min 4GB, Browser modern'],
    $item5->id => ['quantity' => 1, 'specifications' => 'USB Type-C atau Type-A']
]);
$p4->masterInstructions()->attach([
    $instruction1->id => ['step_number' => 1],
    $instruction4->id => ['step_number' => 2]
]);
$p4->masterHazardAnalyses()->attach([$analysis3->id]);
echo "  ✓ Praktikum 4: {$p4->title}\n";

echo "\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n";
echo "🎉 SELESAI! Data berhasil dibuat:\n";
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n";
echo "📍 2 Lab\n";
echo "📚 2 Course\n";
echo "🔬 4 Praktikum (dengan hazards, items, instructions, analyses)\n";
echo "⚠️  3 Master Hazards\n";
echo "🔧 5 Master Items\n";
echo "📋 4 Master Instructions\n";
echo "📊 3 Master Hazard Analyses\n";
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n";
