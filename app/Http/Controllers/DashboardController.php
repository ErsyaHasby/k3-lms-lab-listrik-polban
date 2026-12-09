<?php

namespace App\Http\Controllers;

use App\Models\LogbookEntry;
use App\Models\User;
use App\Models\Logbook;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(Request $request): Response
    {
        $user = $request->user();

        if ($user->role === 'lecturer' || $user->role === 'admin') {
            return $this->lecturerDashboard($user);
        }

        return $this->studentDashboard($user);
    }

    private function studentDashboard(User $user): Response
    {
        $schedules = \App\Models\PracticumSchedule::with(['practicum:id,title', 'lab:id,name'])
            ->where('is_active', true)
            ->orderBy('schedule_date')
            ->orderBy('start_time')
            ->get();

        $todaySchedules = $schedules->filter(function ($item) {
            return $item->schedule_date && $item->schedule_date->isToday();
        })->values();

        $studentRecord = \App\Models\Student::where('nim', $user->nim_nip)->first();
        $passedPretests = $studentRecord
            ? \App\Models\PretestResult::where('student_id', $studentRecord->id)
                ->where('passed', true)
                ->with('practicum:id,title')
                ->latest()
                ->get()
            : collect();

        $logbooks = Logbook::where('student_nim', $user->nim_nip)
            ->with(['practicum:id,title', 'entries'])
            ->latest()
            ->get();

        $practicums = \App\Models\Practicum::with(['course.lab:id,name'])
            ->select('id', 'title', 'course_id')
            ->get();

        return Inertia::render('Dashboard', [
            'auth' => [
                'user' => $user,
            ],
            'schedules' => $schedules,
            'todaySchedules' => $todaySchedules,
            'passedPretests' => $passedPretests,
            'studentLogbooks' => $logbooks,
            'practicums' => $practicums,
        ]);
    }

    private function lecturerDashboard(User $user): Response
    {
        $totalStudents = User::where('role', 'student')->count();
        $totalLogbooks = Logbook::count();
        $todayEntries = LogbookEntry::whereDate('tanggal', today())->count();
        $completedPretest = User::where('role', 'student')->where('has_completed_pretest', true)->count();
        
        $pretestCompletionRate = $totalStudents > 0 
            ? round(($completedPretest / $totalStudents) * 100) 
            : 0;

        $recentEntries = LogbookEntry::with(['logbook.practicum.course.lab'])
            ->latest()
            ->take(10)
            ->get()
            ->map(function ($entry) {
                return [
                    'id' => $entry->id,
                    'logbook_id' => $entry->logbook_id,
                    'student_name' => $entry->logbook->student_name,
                    'student_nim' => $entry->logbook->student_nim,
                    'practicum_title' => $entry->logbook->practicum->title ?? 'Praktikum',
                    'tanggal' => $entry->tanggal,
                    'kegiatan' => $entry->kegiatan,
                    'validasi' => $entry->validasi,
                    'created_at' => $entry->created_at,
                    'student_kelas' => $entry->logbook->user->full_kelas ?? '-',
                ];
            });

        // 1. Weekly Activity Trend (Last 7 days)
        $weeklyActivity = [];
        for ($i = 6; $i >= 0; $i--) {
            $date = today()->subDays($i);
            $count = LogbookEntry::whereDate('tanggal', $date)->count();
            $weeklyActivity[] = [
                'date' => $date->format('d/m'),
                'day' => $date->isoFormat('ddd'),
                'count' => $count
            ];
        }

        // 2. Daily Activity Trend (Last 30 days)
        $dailyTrend = [];
        for ($i = 29; $i >= 0; $i--) {
            $date = today()->subDays($i);
            $count = LogbookEntry::whereDate('tanggal', $date)->count();
            $dailyTrend[] = [
                'date' => $date->format('d/m'),
                'count' => $count
            ];
        }

        // 3. Monthly Activity Trend (Last 12 months)
        $monthlyTrend = [];
        for ($i = 11; $i >= 0; $i--) {
            $date = today()->subMonths($i);
            $count = LogbookEntry::whereYear('tanggal', $date->year)
                ->whereMonth('tanggal', $date->month)
                ->count();
            $monthlyTrend[] = [
                'month' => $date->isoFormat('MMM'),
                'year' => $date->format('Y'),
                'count' => $count
            ];
        }

        // 4. Top Active Practicums
        $activePracticums = \App\Models\Practicum::withCount(['logbooks as entries_count' => function ($query) {
            $query->join('logbook_entries', 'logbooks.id', '=', 'logbook_entries.logbook_id');
        }])
        ->orderByDesc('entries_count')
        ->take(5)
        ->get()
        ->map(function ($practicum) {
            return [
                'id' => $practicum->id,
                'title' => $practicum->title,
                'count' => $practicum->entries_count
            ];
        });

        // 5. Available Classes for Filtering
        $availableClasses = User::where('role', 'student')
            ->whereNotNull('kelas')
            ->distinct()
            ->get()
            ->map(function($u) {
                return $u->full_kelas;
            })
            ->unique()
            ->values()
            ->toArray();

        // 6. All Entries for Data Browser (Dynamic Read)
        // For performance, we'll just take the latest 50 for the initial load
        // and allow frontend filtering or simple pagination if needed later.
        $allEntries = LogbookEntry::with(['logbook.practicum.course.lab', 'logbook.user'])
            ->latest()
            ->take(50)
            ->get()
            ->map(function ($entry) {
                return [
                    'id' => $entry->id,
                    'student_name' => $entry->logbook->student_name,
                    'student_nim' => $entry->logbook->student_nim,
                    'student_kelas' => $entry->logbook->user->full_kelas ?? '-',
                    'practicum_title' => $entry->logbook->practicum->title ?? 'Praktikum',
                    'tanggal' => $entry->tanggal,
                    'pertemuan' => $entry->pertemuan,
                    'kegiatan' => $entry->kegiatan,
                    'validasi' => $entry->validasi,
                ];
            });

        $schedules = \App\Models\PracticumSchedule::with(['practicum:id,title', 'lab:id,name'])
            ->where('is_active', true)
            ->orderBy('schedule_date')
            ->orderBy('start_time')
            ->get();

        $studentPretestStatus = \App\Models\PretestResult::with(['student:id,nim,name', 'practicum:id,title'])
            ->latest()
            ->take(100)
            ->get()
            ->map(function ($res) {
                return [
                    'id' => $res->id,
                    'student_name' => $res->student->name ?? '-',
                    'student_nim' => $res->student->nim ?? '-',
                    'practicum_id' => $res->practicum_id,
                    'practicum_title' => $res->practicum->title ?? 'Pre-Test Umum K3',
                    'score' => $res->score,
                    'passed' => (bool) $res->passed,
                    'has_access_card' => (bool) $res->passed,
                    'taken_at' => $res->created_at?->toIso8601String(),
                ];
            });

        $studentLogbooks = Logbook::with(['practicum:id,title', 'user:id,name,nim_nip,angkatan,program_studi_id,kelas'])
            ->withCount('entries')
            ->latest('updated_at')
            ->take(60)
            ->get()
            ->map(function ($lb) {
                return [
                    'id' => $lb->id,
                    'student_name' => $lb->student_name,
                    'student_nim' => $lb->student_nim,
                    'student_kelas' => $lb->user->full_kelas ?? '-',
                    'practicum_id' => $lb->practicum_id,
                    'practicum_title' => $lb->practicum->title ?? 'Praktikum',
                    'status' => $lb->status ?? 'draft',
                    'score' => $lb->score,
                    'lecturer_notes' => $lb->lecturer_notes,
                    'entries_count' => $lb->entries_count,
                    'submitted_at' => $lb->submitted_at?->toIso8601String(),
                    'updated_at' => $lb->updated_at?->toIso8601String(),
                ];
            });

        return Inertia::render('Dashboard', [
            'auth' => [
                'user' => $user,
            ],
            'lecturerStats' => [
                'total_students' => $totalStudents,
                'total_logbooks' => $totalLogbooks,
                'today_entries' => $todayEntries,
                'pretest_rate' => $pretestCompletionRate,
            ],
            'recentEntries' => $recentEntries,
            'weeklyActivity' => $weeklyActivity,
            'dailyTrend' => $dailyTrend,
            'monthlyTrend' => $monthlyTrend,
            'activePracticums' => $activePracticums,
            'availableClasses' => $availableClasses,
            'allEntries' => $allEntries,
            'practicums' => \App\Models\Practicum::select('id', 'title')->get(),
            'schedules' => $schedules,
            'studentPretestStatus' => $studentPretestStatus,
            'studentLogbooks' => $studentLogbooks,
        ]);
    }
}
