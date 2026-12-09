import DashboardLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router, usePage } from '@inertiajs/react';
import { useState } from 'react';
import {
    AlertTriangle,
    BookOpen,
    CheckCircle2,
    CreditCard,
    Download,
    FlaskConical,
    GraduationCap,
    QrCode,
    ShieldCheck,
    Users,
    FileText,
    Search,
} from 'lucide-react';
import { Button } from '@/Components/ui/button';
import { Input } from '@/Components/ui/input';
import AcademicCalendar, { ScheduleItem } from '@/Components/AcademicCalendar';
import QRScannerModal from '@/Components/QRScannerModal';
import LecturerExportModal from '@/Components/LecturerExportModal';

interface DashboardProps {
    auth: any;
    schedules?: ScheduleItem[];
    todaySchedules?: ScheduleItem[];
    passedPretests?: any[];
    studentLogbooks?: any[];
    practicums?: any[];
    lecturerStats?: {
        total_students: number;
        total_logbooks: number;
        today_entries: number;
        pretest_rate: number;
    };
    studentPretestStatus?: any[];
    availableClasses?: string[];
}

export default function Dashboard({
    auth,
    schedules = [],
    todaySchedules = [],
    passedPretests = [],
    studentLogbooks = [],
    practicums = [],
    lecturerStats,
    studentPretestStatus = [],
    availableClasses = [],
}: DashboardProps) {
    const user = auth?.user;
    const { flash } = usePage<any>().props;

    const [isScannerOpen, setIsScannerOpen] = useState(false);
    const [isExportOpen, setIsExportOpen] = useState(false);

    // Lecturer tabs & filters
    const [lecturerTab, setLecturerTab] = useState<'pretest' | 'logbooks' | 'calendar'>('pretest');
    const [searchQuery, setSearchQuery] = useState('');
    const [practicumFilter, setPracticumFilter] = useState('all');
    const [gradeDrafts, setGradeDrafts] = useState<Record<number, { score: string; notes: string }>>({});

    if (!user) return null;

    const isLecturerOrAdmin = user.role === 'lecturer' || user.role === 'admin';

    const handleSaveGrade = (logbookId: number) => {
        const draft = gradeDrafts[logbookId];
        if (!draft || draft.score === '') return;

        router.post(
            route('lecturer.logbook.grade', logbookId),
            {
                score: Number(draft.score),
                lecturer_notes: draft.notes,
            },
            { preserveScroll: true }
        );
    };

    // STUDENT VIEW
    if (!isLecturerOrAdmin) {
        const passedPracticumIds = new Set(passedPretests.map((p) => p.practicum_id));

        return (
            <DashboardLayout
                header={
                    <div>
                        <h1 className="font-heading text-lg font-bold text-zinc-950">
                            Dashboard Mahasiswa
                        </h1>
                        <p className="text-xs text-zinc-500">
                            {user.name} · {user.nim_nip} · {user.full_kelas}
                        </p>
                    </div>
                }
            >
                <Head title="Dashboard Mahasiswa" />

                <div className="space-y-6">
                    {/* 1. ALERT JADWAL PRAKTIKUM HARI INI */}
                    {todaySchedules.length > 0 ? (
                        <section
                            aria-label="Jadwal Praktikum Hari Ini"
                            className="rounded-xl border-2 border-red-600 bg-zinc-950 text-white p-5 sm:p-6"
                        >
                            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                                <div className="space-y-1.5">
                                    <div className="inline-flex items-center gap-2 rounded-md bg-red-600 px-2.5 py-1 text-xs font-bold text-white">
                                        <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                                        JADWAL PRAKTIKUM HARI INI
                                    </div>
                                    <h2 className="font-heading text-xl font-bold text-white">
                                        {todaySchedules[0].practicum?.title || todaySchedules[0].title}
                                    </h2>
                                    <p className="text-sm text-zinc-300">
                                        {todaySchedules[0].lab?.name || 'Laboratorium Listrik'}
                                        {todaySchedules[0].start_time
                                            ? ` · Pukul ${todaySchedules[0].start_time.slice(0, 5)} WIB`
                                            : ''}
                                        . Pastikan Anda lulus Pre-Test K3 (&gt; 90) untuk mendapatkan Access Card sebelum praktikum.
                                    </p>
                                </div>

                                <div className="flex flex-wrap gap-2.5 shrink-0">
                                    {todaySchedules[0].practicum_id && (
                                        <>
                                            <a
                                                href={`/pretest?nim=${encodeURIComponent(user.nim_nip)}&name=${encodeURIComponent(user.name)}&redirect=/practicum/${todaySchedules[0].practicum_id}`}
                                                className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-red-600 px-5 text-sm font-semibold text-white hover:bg-red-700 transition-colors"
                                            >
                                                Isi Pre-Test Sekarang
                                            </a>
                                            {passedPracticumIds.has(todaySchedules[0].practicum_id) && (
                                                <a
                                                    href={`/practicum/${todaySchedules[0].practicum_id}`}
                                                    className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-white px-5 text-sm font-semibold text-zinc-950 hover:bg-zinc-100 transition-colors"
                                                >
                                                    Buka Alur K3 &amp; Access Card
                                                </a>
                                            )}
                                        </>
                                    )}
                                </div>
                            </div>
                        </section>
                    ) : (
                        <section className="rounded-xl border border-zinc-200 bg-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div>
                                <p className="text-xs font-semibold text-red-700">Status Hari Ini</p>
                                <h2 className="font-heading text-base font-bold text-zinc-950 mt-0.5">
                                    Tidak ada jadwal praktikum terjadwal hari ini
                                </h2>
                                <p className="text-sm text-zinc-600">
                                    Cek kalender di bawah atau pindai QR di meja lab untuk langsung memulai praktikum.
                                </p>
                            </div>
                            <Button
                                type="button"
                                onClick={() => setIsScannerOpen(true)}
                                className="min-h-[44px] shrink-0 bg-red-600 hover:bg-red-700 text-white font-semibold gap-2"
                            >
                                <QrCode className="h-4 w-4" aria-hidden="true" />
                                Scan QR Meja Lab
                            </Button>
                        </section>
                    )}

                    {/* 2. KALENDER AKADEMIK & JADWAL PRAKTIKUM */}
                    <section aria-label="Kalender Jadwal Praktikum" className="space-y-3">
                        <div className="flex items-center justify-between">
                            <h2 className="font-heading text-lg font-bold text-zinc-950">
                                Kalender Jadwal Praktikum
                            </h2>
                            <div className="flex gap-2">
                                <a
                                    href="/kelas-pembelajaran"
                                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3.5 text-xs font-semibold text-zinc-800 hover:border-red-300 hover:text-red-700"
                                >
                                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                                    Kelas Pembelajaran
                                </a>
                                <a
                                    href="/practicums"
                                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-zinc-950 px-3.5 text-xs font-semibold text-white hover:bg-zinc-800"
                                >
                                    <FlaskConical className="h-3.5 w-3.5 text-red-400" aria-hidden="true" />
                                    Daftar Praktikum
                                </a>
                            </div>
                        </div>

                        <AcademicCalendar
                            schedules={schedules}
                            isStudent
                            userNim={user.nim_nip || ''}
                            userName={user.name || ''}
                        />
                    </section>

                    {/* 3. ACCESS CARD K3 & PROGRES LOGBOOK */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {/* Access Cards */}
                        <section className="rounded-xl border border-zinc-200 bg-white p-5 space-y-4">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <CreditCard className="h-5 w-5 text-red-600" aria-hidden="true" />
                                    <h2 className="font-heading text-base font-bold text-zinc-950">
                                        Access Card K3 Saya
                                    </h2>
                                </div>
                                <span className="font-numeric text-xs font-semibold text-zinc-500">
                                    {passedPretests.length} Kartu
                                </span>
                            </div>

                            {passedPretests.length === 0 ? (
                                <div className="rounded-lg border border-dashed border-zinc-200 bg-zinc-50 p-5 text-center">
                                    <p className="text-sm font-medium text-zinc-700">
                                        Belum ada Access Card terbit
                                    </p>
                                    <p className="mt-1 text-xs text-zinc-500">
                                        Kerjakan Pre-Test K3 dengan nilai di atas 90 untuk menerbitkan Access Card otomatis.
                                    </p>
                                </div>
                            ) : (
                                <div className="space-y-2.5">
                                    {passedPretests.map((res: any) => (
                                        <div
                                            key={res.id}
                                            className="flex items-center justify-between gap-3 rounded-lg border border-zinc-200 bg-zinc-50 p-3.5"
                                        >
                                            <div className="min-w-0">
                                                <p className="truncate text-sm font-semibold text-zinc-950">
                                                    {res.practicum?.title || 'Pre-Test K3 Umum'}
                                                </p>
                                                <p className="text-xs text-green-700 font-medium font-numeric">
                                                    Skor: {res.score}/100 · Lulus
                                                </p>
                                            </div>
                                            {res.practicum_id && (
                                                <div className="flex gap-2 shrink-0">
                                                    <a
                                                        href={`/k3/access-card/${res.practicum_id}/pdf`}
                                                        className="inline-flex min-h-[36px] items-center gap-1 rounded-md bg-zinc-950 px-3 text-xs font-semibold text-white hover:bg-zinc-800"
                                                    >
                                                        <Download className="h-3.5 w-3.5 text-red-400" aria-hidden="true" />
                                                        PDF
                                                    </a>
                                                    <a
                                                        href={`/practicum/${res.practicum_id}`}
                                                        className="inline-flex min-h-[36px] items-center rounded-md bg-red-600 px-3 text-xs font-semibold text-white hover:bg-red-700"
                                                    >
                                                        Alur K3
                                                    </a>
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </section>

                        {/* Student Logbooks */}
                        <section className="rounded-xl border border-zinc-200 bg-white p-5 space-y-4">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <FileText className="h-5 w-5 text-red-600" aria-hidden="true" />
                                    <h2 className="font-heading text-base font-bold text-zinc-950">
                                        Logbook Praktikum Saya
                                    </h2>
                                </div>
                                <span className="font-numeric text-xs font-semibold text-zinc-500">
                                    {studentLogbooks.length} Logbook
                                </span>
                            </div>

                            {studentLogbooks.length === 0 ? (
                                <div className="rounded-lg border border-dashed border-zinc-200 bg-zinc-50 p-5 text-center">
                                    <p className="text-sm font-medium text-zinc-700">
                                        Belum ada logbook tersimpan
                                    </p>
                                    <p className="mt-1 text-xs text-zinc-500">
                                        Setelah menyelesaikan alur persiapan K3, Anda dapat mengisi logbook dan menyimpannya sebagai draft atau mengumpulkannya.
                                    </p>
                                </div>
                            ) : (
                                <div className="space-y-2.5">
                                    {studentLogbooks.map((lb: any) => (
                                        <div
                                            key={lb.id}
                                            className="rounded-lg border border-zinc-200 bg-zinc-50 p-3.5 space-y-2"
                                        >
                                            <div className="flex items-start justify-between gap-2">
                                                <div>
                                                    <p className="text-sm font-semibold text-zinc-950">
                                                        {lb.practicum?.title || 'Praktikum'}
                                                    </p>
                                                    <p className="text-xs text-zinc-600 font-numeric">
                                                        {lb.entries?.length || 0} entri tercatat
                                                    </p>
                                                </div>
                                                <span
                                                    className={`rounded px-2 py-0.5 text-[11px] font-semibold ${
                                                        lb.status === 'submitted'
                                                            ? 'bg-[#F0FDF4] text-green-700 border border-green-200'
                                                            : 'bg-[#FFFBEB] text-amber-700 border border-amber-200'
                                                    }`}
                                                >
                                                    {lb.status === 'submitted' ? 'Terkumpul' : 'Draft'}
                                                </span>
                                            </div>
                                            {lb.score !== null && lb.score !== undefined && (
                                                <div className="rounded bg-white border border-zinc-200 px-3 py-2 text-xs">
                                                    <span className="font-semibold text-zinc-900 font-numeric">
                                                        Nilai Dosen: {lb.score}/100
                                                    </span>
                                                    {lb.lecturer_notes && (
                                                        <p className="text-zinc-600 mt-0.5">
                                                            Catatan: {lb.lecturer_notes}
                                                        </p>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </section>
                    </div>
                </div>

                <QRScannerModal isOpen={isScannerOpen} onClose={() => setIsScannerOpen(false)} />
            </DashboardLayout>
        );
    }

    // LECTURER / ADMIN VIEW
    const filteredPretests = studentPretestStatus.filter((row) => {
        const matchSearch =
            row.student_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            row.student_nim.toLowerCase().includes(searchQuery.toLowerCase());
        const matchPracticum =
            practicumFilter === 'all' || String(row.practicum_id || '') === practicumFilter;
        return matchSearch && matchPracticum;
    });

    const filteredLogbooks = studentLogbooks.filter((lb) => {
        const matchSearch =
            lb.student_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            lb.student_nim.toLowerCase().includes(searchQuery.toLowerCase());
        const matchPracticum =
            practicumFilter === 'all' || String(lb.practicum_id || '') === practicumFilter;
        return matchSearch && matchPracticum;
    });

    return (
        <DashboardLayout
            header={
                <div>
                    <h1 className="font-heading text-lg font-bold text-zinc-950">
                        Dashboard Dosen Pengampu
                    </h1>
                    <p className="text-xs text-zinc-500">
                        Pantau Access Card K3, progres &amp; nilai logbook, serta kelola materi pembelajaran
                    </p>
                </div>
            }
        >
            <Head title="Dashboard Dosen" />

            <div className="space-y-6">
                {flash?.status && (
                    <div className="rounded-lg border border-green-200 bg-[#F0FDF4] p-3 text-sm font-medium text-green-800">
                        {flash.status}
                    </div>
                )}

                {/* Summary Stats */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="rounded-xl border border-zinc-200 bg-white p-4">
                        <p className="text-xs font-medium text-zinc-500">Total Mahasiswa</p>
                        <p className="font-numeric text-2xl font-bold text-zinc-950 mt-1">
                            {lecturerStats?.total_students ?? 0}
                        </p>
                    </div>
                    <div className="rounded-xl border border-zinc-200 bg-white p-4">
                        <p className="text-xs font-medium text-zinc-500">Lulus Pre-Test K3</p>
                        <p className="font-numeric text-2xl font-bold text-green-700 mt-1">
                            {studentPretestStatus.filter((s) => s.passed).length}
                        </p>
                    </div>
                    <div className="rounded-xl border border-zinc-200 bg-white p-4">
                        <p className="text-xs font-medium text-zinc-500">Total Logbook</p>
                        <p className="font-numeric text-2xl font-bold text-zinc-950 mt-1">
                            {lecturerStats?.total_logbooks ?? 0}
                        </p>
                    </div>
                    <div className="rounded-xl border border-zinc-200 bg-white p-4">
                        <p className="text-xs font-medium text-zinc-500">Entri Hari Ini</p>
                        <p className="font-numeric text-2xl font-bold text-red-600 mt-1">
                            {lecturerStats?.today_entries ?? 0}
                        </p>
                    </div>
                </div>

                {/* Action Bar & Tabs */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-white p-4">
                    <div className="flex flex-wrap gap-2">
                        <button
                            type="button"
                            onClick={() => setLecturerTab('pretest')}
                            className={`min-h-[40px] rounded-lg px-4 text-sm font-semibold transition-colors ${
                                lecturerTab === 'pretest'
                                    ? 'bg-zinc-950 text-white'
                                    : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                            }`}
                        >
                            Pantau Access Card &amp; Pre-Test
                        </button>
                        <button
                            type="button"
                            onClick={() => setLecturerTab('logbooks')}
                            className={`min-h-[40px] rounded-lg px-4 text-sm font-semibold transition-colors ${
                                lecturerTab === 'logbooks'
                                    ? 'bg-zinc-950 text-white'
                                    : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                            }`}
                        >
                            Nilai &amp; Progres Logbook
                        </button>
                        <button
                            type="button"
                            onClick={() => setLecturerTab('calendar')}
                            className={`min-h-[40px] rounded-lg px-4 text-sm font-semibold transition-colors ${
                                lecturerTab === 'calendar'
                                    ? 'bg-zinc-950 text-white'
                                    : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                            }`}
                        >
                            Kalender Jadwal
                        </button>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        <a
                            href="/kelas-pembelajaran"
                            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-red-600 px-4 text-xs font-semibold text-white hover:bg-red-700"
                        >
                            <BookOpen className="h-4 w-4" aria-hidden="true" />
                            Tambah Materi Kelas
                        </a>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => setIsExportOpen(true)}
                            className="min-h-[40px] border-zinc-300 text-xs font-semibold gap-1.5"
                        >
                            <Download className="h-4 w-4" aria-hidden="true" />
                            Ekspor Logbook
                        </Button>
                    </div>
                </div>

                {/* Filter Bar for Pretest & Logbooks */}
                {lecturerTab !== 'calendar' && (
                    <div className="flex flex-col sm:flex-row gap-3">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" aria-hidden="true" />
                            <Input
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Cari nama mahasiswa atau NIM..."
                                className="pl-9 min-h-[44px] bg-white border-zinc-300"
                            />
                        </div>
                        <select
                            aria-label="Filter praktikum"
                            value={practicumFilter}
                            onChange={(e) => setPracticumFilter(e.target.value)}
                            className="min-h-[44px] rounded-md border border-zinc-300 bg-white px-3 text-sm text-zinc-800"
                        >
                            <option value="all">Semua Praktikum</option>
                            {practicums.map((p: any) => (
                                <option key={p.id} value={String(p.id)}>
                                    {p.title}
                                </option>
                            ))}
                        </select>
                    </div>
                )}

                {/* TAB 1: ACCESS CARD & PRE-TEST MONITORING */}
                {lecturerTab === 'pretest' && (
                    <div className="rounded-xl border border-zinc-200 bg-white overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-zinc-950 text-white text-xs uppercase">
                                    <tr>
                                        <th className="px-4 py-3">Mahasiswa</th>
                                        <th className="px-4 py-3">Praktikum</th>
                                        <th className="px-4 py-3">Skor Pre-Test</th>
                                        <th className="px-4 py-3">Status Access Card</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-zinc-200">
                                    {filteredPretests.length === 0 ? (
                                        <tr>
                                            <td colSpan={4} className="px-4 py-8 text-center text-zinc-500">
                                                Belum ada data pengerjaan pre-test yang cocok dengan filter.
                                            </td>
                                        </tr>
                                    ) : (
                                        filteredPretests.map((row) => (
                                            <tr key={row.id} className="hover:bg-zinc-50">
                                                <td className="px-4 py-3">
                                                    <p className="font-semibold text-zinc-950">{row.student_name}</p>
                                                    <p className="font-numeric text-xs text-zinc-500">{row.student_nim}</p>
                                                </td>
                                                <td className="px-4 py-3 text-zinc-700">{row.practicum_title}</td>
                                                <td className="px-4 py-3 font-numeric font-bold text-zinc-950">
                                                    {row.score} / 100
                                                </td>
                                                <td className="px-4 py-3">
                                                    {row.has_access_card ? (
                                                        <span className="inline-flex items-center gap-1 rounded-md bg-[#F0FDF4] border border-green-200 px-2.5 py-1 text-xs font-semibold text-green-700">
                                                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                                                            Access Card Terbit
                                                        </span>
                                                    ) : (
                                                        <span className="inline-flex items-center gap-1 rounded-md bg-[#FEF2F2] border border-red-200 px-2.5 py-1 text-xs font-semibold text-red-800">
                                                            Wajib Ulang (&le; 90)
                                                        </span>
                                                    )}
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* TAB 2: LOGBOOK PROGRESS & GRADING */}
                {lecturerTab === 'logbooks' && (
                    <div className="space-y-3">
                        {filteredLogbooks.length === 0 ? (
                            <div className="rounded-xl border border-zinc-200 bg-white p-8 text-center text-sm text-zinc-500">
                                Belum ada logbook mahasiswa yang cocok dengan filter.
                            </div>
                        ) : (
                            filteredLogbooks.map((lb) => {
                                const draft = gradeDrafts[lb.id] || {
                                    score: lb.score !== null && lb.score !== undefined ? String(lb.score) : '',
                                    notes: lb.lecturer_notes || '',
                                };

                                return (
                                    <div
                                        key={lb.id}
                                        className="rounded-xl border border-zinc-200 bg-white p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                                    >
                                        <div className="space-y-1">
                                            <div className="flex flex-wrap items-center gap-2">
                                                <p className="font-heading text-base font-bold text-zinc-950">
                                                    {lb.student_name}
                                                </p>
                                                <span className="font-numeric text-xs text-zinc-500">
                                                    ({lb.student_nim} · {lb.student_kelas})
                                                </span>
                                                <span
                                                    className={`rounded px-2 py-0.5 text-[11px] font-semibold ${
                                                        lb.status === 'submitted'
                                                            ? 'bg-[#F0FDF4] text-green-700 border border-green-200'
                                                            : 'bg-[#FFFBEB] text-amber-700 border border-amber-200'
                                                    }`}
                                                >
                                                    {lb.status === 'submitted' ? 'Terkumpul' : 'Draft (Sementara)'}
                                                </span>
                                            </div>
                                            <p className="text-sm text-zinc-700">{lb.practicum_title}</p>
                                            <p className="font-numeric text-xs text-zinc-500">
                                                Progres: {lb.entries_count} entri logbook
                                            </p>
                                        </div>

                                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                                            <Input
                                                type="number"
                                                min={0}
                                                max={100}
                                                placeholder="Nilai (0-100)"
                                                value={draft.score}
                                                onChange={(e) =>
                                                    setGradeDrafts({
                                                        ...gradeDrafts,
                                                        [lb.id]: { ...draft, score: e.target.value },
                                                    })
                                                }
                                                className="min-h-[40px] w-full sm:w-28 font-numeric"
                                            />
                                            <Input
                                                type="text"
                                                placeholder="Catatan dosen..."
                                                value={draft.notes}
                                                onChange={(e) =>
                                                    setGradeDrafts({
                                                        ...gradeDrafts,
                                                        [lb.id]: { ...draft, notes: e.target.value },
                                                    })
                                                }
                                                className="min-h-[40px] w-full sm:w-56"
                                            />
                                            <Button
                                                type="button"
                                                onClick={() => handleSaveGrade(lb.id)}
                                                className="min-h-[40px] bg-red-600 hover:bg-red-700 text-white font-semibold"
                                            >
                                                Simpan Nilai
                                            </Button>
                                        </div>
                                    </div>
                                );
                            })
                        )}
                    </div>
                )}

                {/* TAB 3: CALENDAR */}
                {lecturerTab === 'calendar' && (
                    <AcademicCalendar schedules={schedules} />
                )}
            </div>

            <LecturerExportModal
                isOpen={isExportOpen}
                onClose={() => setIsExportOpen(false)}
                practicums={practicums}
                availableClasses={availableClasses}
            />
        </DashboardLayout>
    );
}
