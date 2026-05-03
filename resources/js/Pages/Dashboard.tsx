import DashboardLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/Components/ui/card';
import { Badge } from '@/Components/ui/badge';
import { Button } from '@/Components/ui/button';
import {
    User,
    GraduationCap,
    Building2,
    BookOpen,
    Clock,
    ShieldCheck,
    ChevronRight,
    FileText,
    History,
    Trophy,
    Zap,
    LayoutDashboard,
    Loader2,
    BarChart3
} from 'lucide-react';
import { useState } from 'react';
import QRScannerModal from '@/Components/QRScannerModal';

export default function Dashboard({ 
    auth, 
    lecturerStats, 
    recentEntries, 
    practicums, 
    weeklyActivity, 
    dailyTrend,
    monthlyTrend,
    activePracticums,
    availableClasses,
    allEntries 
}: { 
    auth: any, 
    lecturerStats?: any, 
    recentEntries?: any[], 
    practicums?: any[], 
    weeklyActivity?: any[], 
    dailyTrend?: any[],
    monthlyTrend?: any[],
    activePracticums?: any[],
    availableClasses?: string[],
    allEntries?: any[]
}) {
    const user = auth?.user;
    const [isScannerOpen, setIsScannerOpen] = useState(false);
    
    // Data Browser State
    const [searchTerm, setSearchTerm] = useState('');
    const [classFilter, setClassFilter] = useState('all');
    const [practicumFilter, setPracticumFilter] = useState('all');
    const [sortConfig, setSortConfig] = useState({ key: 'tanggal', direction: 'desc' });

    // Export Tool State
    const [exportConfig, setExportConfig] = useState({
        format: 'xlsx',
        filter_type: 'all',
        practicum_id: '',
        class_name: '',
        student_nim: '',
        date_from: '',
        date_to: ''
    });

    if (!user) {
        return (
            <DashboardLayout user={null}>
                <div className="flex items-center justify-center min-h-[60vh]">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
            </DashboardLayout>
        );
    }

    const recentLogbooks = user.recent_logbooks || [];

    const getRoleBadgeLabel = (role: string) => {
        switch (role) {
            case 'student': return 'Mahasiswa Aktif';
            case 'lecturer': return 'Dosen Pengampu';
            case 'admin': return 'Admin Sistem';
            default: return role;
        }
    };

    return (
        <DashboardLayout user={user}>
            <Head title="Dashboard" />

            <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-border/50 pb-8">
                    <div className="space-y-2">
                        <div className="flex items-center gap-2 text-primary font-bold tracking-tight mb-1">
                            <LayoutDashboard className="h-5 w-5" />
                            <span className="text-xs uppercase tracking-[0.2em]">Overview</span>
                        </div>
                        <h1 className="text-4xl font-black tracking-tight text-foreground sm:text-5xl">
                            Selamat Datang, {user.name?.split(' ')[0] || 'User'}! 👋
                        </h1>
                        <p className="text-muted-foreground text-base max-w-2xl leading-relaxed">
                            Pantau aktivitas keselamatan kerja, progres praktikum, dan ringkasan akademik Anda secara real-time.
                        </p>
                    </div>
                    <div className="flex items-center gap-3">
                        <Badge variant="outline" className="px-5 py-2 text-sm font-semibold bg-background border-border/50 shadow-sm rounded-full">
                            <ShieldCheck className="mr-2 h-4 w-4 text-success" />
                            {getRoleBadgeLabel(user.role)}
                        </Badge>
                    </div>
                </div>

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                    {/* Left Column (8 cols) */}
                    <div className="lg:col-span-8 space-y-8">

                        {/* Featured Banner */}
                        <div className="relative rounded-[2rem] overflow-hidden bg-primary text-white p-8 md:p-12 shadow-2xl shadow-primary/20 group">
                            <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl group-hover:scale-125 transition-transform duration-1000"></div>
                            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-primary-dark/30 rounded-full blur-2xl"></div>

                            <div className="relative z-10 grid md:grid-cols-5 gap-8 items-center">
                                <div className="md:col-span-3 space-y-6">
                                    <Badge className="bg-white/20 text-white border-0 backdrop-blur-md px-4 py-1">
                                        {user.role === 'student' ? 'Update Terbaru' : 'Sistem Monitoring K3'}
                                    </Badge>
                                    <h2 className="text-3xl md:text-4xl font-black leading-[1.1] tracking-tight">
                                        {user.role === 'student' ? (
                                            <>Prioritaskan Keselamatan, <br /> Maksimalkan Pembelajaran.</>
                                        ) : (
                                            <>Pantau Aktivitas Lab, <br /> Evaluasi dengan Mudah.</>
                                        )}
                                    </h2>
                                    <p className="text-primary-foreground/80 text-sm md:text-base leading-relaxed max-w-md">
                                        {user.role === 'student' 
                                            ? 'Pastikan Anda telah membaca panduan K3 terbaru sebelum memulai sesi praktikum di laboratorium.'
                                            : 'Sistem K3 terpadu memungkinkan Anda memantau logbook, kepatuhan keselamatan, dan kehadiran mahasiswa secara real-time.'}
                                    </p>
                                    <div className="pt-2 flex flex-wrap gap-4">
                                        <Button size="lg" variant="secondary" className="font-bold shadow-xl hover:translate-y-[-2px] transition-all bg-white text-primary hover:bg-white/90" asChild>
                                            <Link href={route('dokumentasi.index')}>Lihat Panduan K3</Link>
                                        </Button>
                                        <Button size="lg" variant="ghost" className="text-white hover:bg-white/10 font-bold" asChild>
                                            <Link href={route('dokumentasi.index')}>
                                                Pelajari Lebih Lanjut <ChevronRight className="ml-2 h-4 w-4" />
                                            </Link>
                                        </Button>
                                    </div>
                                </div>
                                <div className="hidden md:flex md:col-span-2 justify-center">
                                    <div className="relative">
                                        <div className="absolute inset-0 bg-white/20 blur-[100px] rounded-full scale-150"></div>
                                        <ShieldCheck className="h-48 w-48 text-white/90 relative z-10 drop-shadow-[0_20px_50px_rgba(0,0,0,0.2)]" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Profil Card (Conditional by Role) */}
                        {user.role === 'student' ? (
                            <Card className="rounded-[2rem] border-border/50 shadow-sm overflow-hidden hover:shadow-xl hover:shadow-primary/5 transition-all duration-500">
                                <CardHeader className="bg-muted/30 border-b border-border/50 px-8 py-6">
                                    <div className="flex items-center gap-4">
                                        <div className="p-3 rounded-2xl bg-primary text-white shadow-lg shadow-primary/30">
                                            <GraduationCap className="h-6 w-6" />
                                        </div>
                                        <div>
                                            <CardTitle className="text-xl font-bold">Profil Akademik</CardTitle>
                                            <CardDescription className="text-sm">Identitas mahasiswa dan informasi program studi</CardDescription>
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent className="px-8 py-8">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-y-10 gap-x-12">
                                        <div className="flex items-center gap-5 group">
                                            <div className="p-4 rounded-2xl bg-secondary/50 border border-border/50 group-hover:bg-primary/5 group-hover:border-primary/20 transition-colors duration-300">
                                                <User className="h-6 w-6 text-primary" />
                                            </div>
                                            <div className="space-y-0.5">
                                                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em]">Nomor Induk Mahasiswa</p>
                                                <p className="text-lg font-bold text-foreground">{user.nim_nip}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-5 group">
                                            <div className="p-4 rounded-2xl bg-secondary/50 border border-border/50 group-hover:bg-primary/5 group-hover:border-primary/20 transition-colors duration-300">
                                                <Building2 className="h-6 w-6 text-primary" />
                                            </div>
                                            <div className="space-y-0.5">
                                                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em]">Jurusan</p>
                                                <p className="text-lg font-bold text-foreground">{user.jurusan?.name || '-'}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-5 group">
                                            <div className="p-4 rounded-2xl bg-secondary/50 border border-border/50 group-hover:bg-primary/5 group-hover:border-primary/20 transition-colors duration-300">
                                                <BookOpen className="h-6 w-6 text-primary" />
                                            </div>
                                            <div className="space-y-0.5">
                                                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em]">Program Studi</p>
                                                <p className="text-lg font-bold text-foreground">{user.program_studi?.name || '-'}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-5 group">
                                            <div className="p-4 rounded-2xl bg-secondary/50 border border-border/50 group-hover:bg-primary/5 group-hover:border-primary/20 transition-colors duration-300">
                                                <Clock className="h-6 w-6 text-primary" />
                                            </div>
                                            <div className="space-y-0.5">
                                                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em]">Angkatan / Kelas</p>
                                                <p className="text-lg font-bold text-foreground">
                                                    {user.angkatan ? `20${user.angkatan}` : '-'} / {user.full_kelas || '-'}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ) : (
                            <Card className="rounded-[2rem] border-border/50 shadow-sm overflow-hidden hover:shadow-xl hover:shadow-primary/5 transition-all duration-500">
                                <CardHeader className="bg-muted/30 border-b border-border/50 px-8 py-6">
                                    <div className="flex items-center gap-4">
                                        <div className="p-3 rounded-2xl bg-primary text-white shadow-lg shadow-primary/30">
                                            <User className="h-6 w-6" />
                                        </div>
                                        <div>
                                            <CardTitle className="text-xl font-bold">Profil Pengajar</CardTitle>
                                            <CardDescription className="text-sm">Informasi identitas dan peran sistem</CardDescription>
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent className="px-8 py-8">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-y-10 gap-x-12">
                                        <div className="flex items-center gap-5 group">
                                            <div className="p-4 rounded-2xl bg-secondary/50 border border-border/50 group-hover:bg-primary/5 group-hover:border-primary/20 transition-colors duration-300">
                                                <BookOpen className="h-6 w-6 text-primary" />
                                            </div>
                                            <div className="space-y-0.5">
                                                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em]">Nomor Induk (NIP/NIDN)</p>
                                                <p className="text-lg font-bold text-foreground">{user.nim_nip || '-'}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-5 group">
                                            <div className="p-4 rounded-2xl bg-secondary/50 border border-border/50 group-hover:bg-primary/5 group-hover:border-primary/20 transition-colors duration-300">
                                                <ShieldCheck className="h-6 w-6 text-primary" />
                                            </div>
                                            <div className="space-y-0.5">
                                                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em]">Peran Akses</p>
                                                <p className="text-lg font-bold text-foreground capitalize">{getRoleBadgeLabel(user.role)}</p>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <div className="mt-8 pt-8 border-t border-border/50 grid grid-cols-2 gap-4">
                                        <Button variant="outline" className="w-full h-12 rounded-xl font-bold hover:bg-primary/5 hover:text-primary hover:border-primary/20 transition-colors" asChild>
                                            <a href="/admin/labs">
                                                <Building2 className="mr-2 h-4 w-4" /> Manajemen Laboratorium
                                            </a>
                                        </Button>
                                        <Button variant="outline" className="w-full h-12 rounded-xl font-bold hover:bg-primary/5 hover:text-primary hover:border-primary/20 transition-colors" asChild>
                                            <a href="/admin/practicums">
                                                <BookOpen className="mr-2 h-4 w-4" /> Modul Praktikum
                                            </a>
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        )}

                        {/* Lecturer Analytics Section */}
                        {user.role !== 'student' && (
                            <div className="space-y-8">
                                {/* Horizontal Charts Row */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
                                    {/* Weekly Trend Chart */}
                                    <Card className="rounded-[2rem] border-border/50 shadow-sm overflow-hidden hover:shadow-xl hover:shadow-primary/5 transition-all duration-500">
                                        <CardHeader className="bg-muted/30 border-b border-border/50 px-6 py-5">
                                            <div className="flex items-center gap-3">
                                                <div className="p-2 rounded-xl bg-primary/10 text-primary">
                                                    <BarChart3 className="h-5 w-5" />
                                                </div>
                                                <CardTitle className="text-sm font-bold">Trend Aktivitas (7 Hari)</CardTitle>
                                            </div>
                                        </CardHeader>
                                        <CardContent className="p-6">
                                            <div className="flex items-end justify-between h-40 gap-2">
                                                {weeklyActivity?.map((day: any, i: number) => {
                                                    const maxCount = Math.max(...(weeklyActivity?.map((d: any) => d.count) || [1]), 1);
                                                    const heightPercent = Math.max((day.count / maxCount) * 100, 5);
                                                    return (
                                                        <div key={i} className="flex flex-col items-center gap-2 flex-1 group">
                                                            <div className="relative w-full flex justify-center h-full items-end group-hover:-translate-y-1 transition-transform">
                                                                <div className="absolute -top-8 bg-foreground text-background text-[10px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">{day.count} Sesi</div>
                                                                <div className={`w-full max-w-[2.5rem] rounded-md ${i === 6 ? 'bg-primary' : 'bg-primary/20 group-hover:bg-primary/40'}`} style={{ height: `${heightPercent}%` }}></div>
                                                            </div>
                                                            <p className="text-[9px] font-bold text-muted-foreground uppercase">{day.day}</p>
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        </CardContent>
                                    </Card>

                                    {/* Active Practicums List */}
                                    <Card className="rounded-[2rem] border-border/50 shadow-sm overflow-hidden">
                                        <CardHeader className="bg-muted/30 border-b border-border/50 px-6 py-5">
                                            <div className="flex items-center gap-3">
                                                <div className="p-2 rounded-xl bg-primary/10 text-primary">
                                                    <Zap className="h-5 w-5" />
                                                </div>
                                                <CardTitle className="text-sm font-bold">Modul Teraktif</CardTitle>
                                            </div>
                                        </CardHeader>
                                        <CardContent className="p-6 space-y-4">
                                            {activePracticums?.map((practicum: any, idx: number) => {
                                                const totalLogs = lecturerStats?.total_logbooks || 1;
                                                const percent = Math.min(Math.round((practicum.count / totalLogs) * 100), 100);
                                                return (
                                                    <div key={idx} className="space-y-2">
                                                        <div className="flex items-center justify-between text-xs">
                                                            <span className="font-bold line-clamp-1">{practicum.title}</span>
                                                            <span className="font-black text-primary">{practicum.count} Sesi</span>
                                                        </div>
                                                        <div className="h-1.5 w-full bg-secondary rounded-full overflow-hidden">
                                                            <div className="h-full bg-primary rounded-full" style={{ width: `${percent}%` }}></div>
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </CardContent>
                                    </Card>
                                </div>

                                {/* Full Width Daily/Monthly Trends */}
                                <div className="grid grid-cols-1 gap-8">
                                    {/* Data Browser Section (Lecturers Only) */}
                                    <Card className="rounded-[2rem] border-border/50 shadow-sm overflow-hidden">
                                        <CardHeader className="bg-muted/30 border-b border-border/50 px-8 py-6">
                                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                                                <div className="flex items-center gap-4">
                                                    <div className="p-3 rounded-2xl bg-primary text-white shadow-lg shadow-primary/30">
                                                        <History className="h-6 w-6" />
                                                    </div>
                                                    <div>
                                                        <CardTitle className="text-xl font-bold">Penjelajahan Data Logbook</CardTitle>
                                                        <CardDescription className="text-sm font-medium">Lihat dan telusuri riwayat aktivitas praktikum secara dinamis</CardDescription>
                                                    </div>
                                                </div>
                                                <div className="flex flex-wrap items-center gap-3">
                                                    <div className="relative">
                                                        <input 
                                                            type="text" 
                                                            placeholder="Cari NIM atau Nama..."
                                                            className="pl-9 pr-4 h-10 rounded-xl border-border/50 bg-background text-sm font-medium w-64 focus:ring-primary focus:border-primary"
                                                            value={searchTerm}
                                                            onChange={(e) => setSearchTerm(e.target.value)}
                                                        />
                                                        <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                                    </div>
                                                    <select 
                                                        className="h-10 rounded-xl border-border/50 bg-background text-sm font-medium px-4 focus:ring-primary"
                                                        value={classFilter}
                                                        onChange={(e) => setClassFilter(e.target.value)}
                                                    >
                                                        <option value="all">Semua Kelas</option>
                                                        {availableClasses?.map(c => <option key={c} value={c}>{c}</option>)}
                                                    </select>
                                                    <select 
                                                        className="h-10 rounded-xl border-border/50 bg-background text-sm font-medium px-4 focus:ring-primary"
                                                        value={practicumFilter}
                                                        onChange={(e) => setPracticumFilter(e.target.value)}
                                                    >
                                                        <option value="all">Semua Praktikum</option>
                                                        {practicums?.map(p => <option key={p.id} value={p.title}>{p.title}</option>)}
                                                    </select>
                                                </div>
                                            </div>
                                        </CardHeader>
                                        <CardContent className="p-0">
                                            <div className="overflow-x-auto">
                                                <table className="w-full text-left border-collapse">
                                                    <thead>
                                                        <tr className="bg-muted/10 border-b border-border/50">
                                                            <th className="px-6 py-4 text-[10px] font-black text-muted-foreground uppercase tracking-widest">Mahasiswa</th>
                                                            <th className="px-6 py-4 text-[10px] font-black text-muted-foreground uppercase tracking-widest text-center">Kelas</th>
                                                            <th className="px-6 py-4 text-[10px] font-black text-muted-foreground uppercase tracking-widest">Modul Praktikum</th>
                                                            <th className="px-6 py-4 text-[10px] font-black text-muted-foreground uppercase tracking-widest text-center">Tanggal</th>
                                                            <th className="px-6 py-4 text-[10px] font-black text-muted-foreground uppercase tracking-widest text-center">Status</th>
                                                            <th className="px-6 py-4 text-[10px] font-black text-muted-foreground uppercase tracking-widest text-center">Aksi</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody className="divide-y border-border/50">
                                                        {allEntries?.filter(entry => {
                                                            const matchesSearch = entry.student_name.toLowerCase().includes(searchTerm.toLowerCase()) || entry.student_nim.includes(searchTerm);
                                                            const matchesClass = classFilter === 'all' || entry.student_kelas === classFilter;
                                                            const matchesPracticum = practicumFilter === 'all' || entry.practicum_title === practicumFilter;
                                                            return matchesSearch && matchesClass && matchesPracticum;
                                                        }).map((entry) => (
                                                            <tr key={entry.id} className="hover:bg-primary/[0.02] transition-colors group">
                                                                <td className="px-6 py-4">
                                                                    <div className="flex items-center gap-3">
                                                                        <div className="h-9 w-9 rounded-full bg-secondary text-primary flex items-center justify-center font-bold text-xs shadow-sm border border-border/50">
                                                                            {entry.student_name.charAt(0)}
                                                                        </div>
                                                                        <div>
                                                                            <p className="font-bold text-sm text-foreground">{entry.student_name}</p>
                                                                            <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">{entry.student_nim}</p>
                                                                        </div>
                                                                    </div>
                                                                </td>
                                                                <td className="px-6 py-4 text-center">
                                                                    <Badge variant="outline" className="bg-background text-[10px] font-bold border-border/50">{entry.student_kelas}</Badge>
                                                                </td>
                                                                <td className="px-6 py-4">
                                                                    <p className="font-bold text-xs text-foreground line-clamp-1">{entry.practicum_title}</p>
                                                                    <p className="text-[10px] text-muted-foreground">Pertemuan {entry.pertemuan}</p>
                                                                </td>
                                                                <td className="px-6 py-4 text-center">
                                                                    <p className="text-xs font-bold text-foreground">
                                                                        {new Date(entry.tanggal).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}
                                                                    </p>
                                                                    <p className="text-[10px] text-muted-foreground">
                                                                        {new Date(entry.tanggal).getFullYear()}
                                                                    </p>
                                                                </td>
                                                                <td className="px-6 py-4 text-center">
                                                                    <Badge className="bg-green-500/10 text-green-500 border-0 text-[9px] font-black uppercase tracking-tighter">
                                                                        {entry.validasi || 'VALID'}
                                                                    </Badge>
                                                                </td>
                                                                <td className="px-6 py-4 text-center">
                                                                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0 rounded-lg group-hover:bg-primary group-hover:text-white transition-all" asChild>
                                                                        <Link href={`/api/v1/logbook/${entry.id}`}><ChevronRight className="h-4 w-4" /></Link>
                                                                    </Button>
                                                                </td>
                                                            </tr>
                                                        ))}
                                                    </tbody>
                                                </table>
                                            </div>
                                        </CardContent>
                                    </Card>

                                    {/* Daily Trend (30 Days) */}
                                    <Card className="rounded-[2rem] border-border/50 shadow-sm overflow-hidden">
                                        <CardHeader className="bg-muted/30 border-b border-border/50 px-6 py-5">
                                            <div className="flex items-center gap-3">
                                                <div className="p-2 rounded-xl bg-primary/10 text-primary">
                                                    <History className="h-5 w-5" />
                                                </div>
                                                <CardTitle className="text-sm font-bold">Aktivitas 30 Hari Terakhir</CardTitle>
                                            </div>
                                        </CardHeader>
                                        <CardContent className="p-6">
                                            <div className="flex items-end h-24 gap-1">
                                                {dailyTrend?.map((day: any, i: number) => {
                                                    const maxCount = Math.max(...(dailyTrend?.map((d: any) => d.count) || [1]), 1);
                                                    const heightPercent = Math.max((day.count / maxCount) * 100, 10);
                                                    return (
                                                        <div key={i} className="flex-1 bg-primary/10 hover:bg-primary/40 transition-colors rounded-t-sm relative group" style={{ height: `${heightPercent}%` }}>
                                                            <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-foreground text-background text-[9px] px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">{day.date}: {day.count}</div>
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        </CardContent>
                                    </Card>

                                    {/* Monthly Trend (12 Months) */}
                                    <Card className="rounded-[2rem] border-border/50 shadow-sm overflow-hidden">
                                        <CardHeader className="bg-muted/30 border-b border-border/50 px-6 py-5">
                                            <div className="flex items-center gap-3">
                                                <div className="p-2 rounded-xl bg-primary/10 text-primary">
                                                    <Clock className="h-5 w-5" />
                                                </div>
                                                <CardTitle className="text-sm font-bold">Tren Pertumbuhan Bulanan (12 Bulan)</CardTitle>
                                            </div>
                                        </CardHeader>
                                        <CardContent className="p-8">
                                            <div className="flex items-end justify-between h-48 gap-4">
                                                {monthlyTrend?.map((m: any, i: number) => {
                                                    const maxCount = Math.max(...(monthlyTrend?.map((d: any) => d.count) || [1]), 1);
                                                    const heightPercent = Math.max((m.count / maxCount) * 100, 5);
                                                    return (
                                                        <div key={i} className="flex flex-col items-center gap-3 flex-1">
                                                            <div className="relative w-full flex justify-center h-full items-end group">
                                                                <div className="absolute -top-8 bg-primary text-white text-[10px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">{m.count} Sesi</div>
                                                                <div className="w-full max-w-[3.5rem] bg-primary/20 hover:bg-primary transition-colors rounded-t-lg" style={{ height: `${heightPercent}%` }}></div>
                                                            </div>
                                                            <div className="text-center">
                                                                <p className="text-[10px] font-black text-muted-foreground uppercase">{m.month}</p>
                                                                <p className="text-[8px] text-muted-foreground/60">{m.year}</p>
                                                            </div>
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        </CardContent>
                                    </Card>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Right Column (4 cols) */}
                    <div className="lg:col-span-4 space-y-8">

                        {/* Stats Grid */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-6 rounded-[2rem] bg-white dark:bg-card border border-border/50 shadow-sm space-y-1 group hover:border-primary/30 transition-colors">
                                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-wider">
                                    {user.role === 'student' ? 'Total Logbook' : 'Total Mahasiswa'}
                                </p>
                                <p className="text-3xl font-black text-foreground group-hover:text-primary transition-colors">
                                    {user.role === 'student' ? (user.logbook_count || 0) : (lecturerStats?.total_students || 0)}
                                </p>
                            </div>
                            <div className="p-6 rounded-[2rem] bg-white dark:bg-card border border-border/50 shadow-sm space-y-1 group hover:border-primary/30 transition-colors">
                                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-wider">
                                    {user.role === 'student' ? 'Sesi Selesai' : 'Sesi Hari Ini'}
                                </p>
                                <p className="text-3xl font-black text-foreground group-hover:text-primary transition-colors">
                                    {user.role === 'student' ? (user.logbook_count || 0) : (lecturerStats?.today_entries || 0)}
                                </p>
                            </div>
                        </div>

                        {/* Progress Stats Card */}
                        <Card className="rounded-[2rem] border-border/50 shadow-sm overflow-hidden">
                            <CardHeader className="bg-muted/30 border-b border-border/50">
                                <CardTitle className="text-sm font-black uppercase tracking-widest flex items-center gap-2">
                                    <Zap className="h-4 w-4 text-primary" />
                                    Statistik Keaktifan
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="pt-6">
                                {user.role === 'student' ? (
                                    <div className="space-y-5">
                                        <div className="flex items-center justify-between p-4 rounded-2xl bg-secondary/30 border border-border/50">
                                            <div className="space-y-0.5">
                                                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Prasyarat K3</p>
                                                <p className="text-sm font-bold text-foreground">Pre - Test</p>
                                            </div>
                                            <Badge className={user.has_completed_pretest ? "bg-green-500/10 text-green-500 border-0 px-4 py-1" : "bg-amber-500/10 text-amber-500 border-0 px-4 py-1"}>
                                                {user.has_completed_pretest ? 'Lulus Verifikasi' : 'Belum Verifikasi'}
                                            </Badge>
                                        </div>

                                        <div className="p-4 rounded-2xl bg-primary/5 border border-primary/10 space-y-3">
                                            <div className="flex items-center justify-between">
                                                <div className="space-y-0.5">
                                                    <p className="text-[10px] font-black text-primary uppercase tracking-widest">Riwayat Praktikum</p>
                                                    <p className="text-xl font-black text-foreground">{user.logbook_count || 0} Sesi Selesai</p>
                                                </div>
                                                <div className="h-10 w-10 rounded-xl bg-primary text-white flex items-center justify-center shadow-lg shadow-primary/20">
                                                    <FileText className="h-5 w-5" />
                                                </div>
                                            </div>
                                            <p className="text-[10px] text-muted-foreground leading-relaxed">
                                                Seluruh aktivitas praktikum Anda terekam secara otomatis. Pastikan untuk selalu melakukan scan QR di meja lab.
                                            </p>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="space-y-5">
                                        <div className="flex items-center justify-between p-4 rounded-2xl bg-secondary/30 border border-border/50">
                                            <div className="space-y-0.5">
                                                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Kepatuhan K3</p>
                                                <p className="text-sm font-bold text-foreground">Kelulusan Pre-test</p>
                                            </div>
                                            <Badge className="bg-primary/10 text-primary border-0 px-4 py-1">
                                                {lecturerStats?.pretest_rate || 0}% Mahasiswa
                                            </Badge>
                                        </div>

                                        <div className="p-4 rounded-2xl bg-primary/5 border border-primary/10 space-y-3">
                                            <div className="flex items-center justify-between">
                                                <div className="space-y-0.5">
                                                    <p className="text-[10px] font-black text-primary uppercase tracking-widest">Total Sesi Tercatat</p>
                                                    <p className="text-xl font-black text-foreground">{lecturerStats?.total_logbooks || 0} Logbook</p>
                                                </div>
                                                <div className="h-10 w-10 rounded-xl bg-primary text-white flex items-center justify-center shadow-lg shadow-primary/20">
                                                    <History className="h-5 w-5" />
                                                </div>
                                            </div>
                                            <p className="text-[10px] text-muted-foreground leading-relaxed">
                                                Rekapitulasi seluruh aktivitas praktikum mahasiswa. Anda dapat mengunduh laporan detail menggunakan Alat Ekspor di bawah.
                                            </p>
                                        </div>
                                    </div>
                                )}
                            </CardContent>
                        </Card>

                        {/* Integrated Export Tool (Lecturers Only) */}
                        {user.role !== 'student' && (
                            <Card className="rounded-[2rem] border-primary/20 shadow-xl shadow-primary/5 overflow-hidden border-2 bg-primary/5">
                                <CardHeader className="bg-primary text-white px-6 py-5">
                                    <CardTitle className="text-sm font-black uppercase tracking-widest flex items-center gap-2">
                                        <FileText className="h-4 w-4" />
                                        Alat Ekspor Data
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="p-6 space-y-4">
                                    <div className="space-y-3">
                                        <div>
                                            <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-1.5 block">Format Laporan</label>
                                            <div className="flex gap-2">
                                                <Button 
                                                    variant={exportConfig.format === 'xlsx' ? 'default' : 'outline'} 
                                                    className="flex-1 h-9 rounded-lg text-xs font-bold"
                                                    onClick={() => setExportConfig({...exportConfig, format: 'xlsx'})}
                                                >Excel</Button>
                                                <Button 
                                                    variant={exportConfig.format === 'pdf' ? 'default' : 'outline'} 
                                                    className="flex-1 h-9 rounded-lg text-xs font-bold"
                                                    onClick={() => setExportConfig({...exportConfig, format: 'pdf'})}
                                                >PDF</Button>
                                            </div>
                                        </div>

                                        <div>
                                            <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-1.5 block">Cakupan Data</label>
                                            <select 
                                                className="w-full bg-background border-border/50 rounded-lg h-9 text-xs font-medium px-2 focus:ring-primary focus:border-primary"
                                                value={exportConfig.filter_type}
                                                onChange={(e) => setExportConfig({...exportConfig, filter_type: e.target.value})}
                                            >
                                                <option value="all">Seluruh Data</option>
                                                <option value="custom">Per Praktikum</option>
                                                <option value="class">Per Kelas</option>
                                                <option value="individual">Per Mahasiswa (NIM)</option>
                                            </select>
                                        </div>

                                        {exportConfig.filter_type === 'custom' && (
                                            <select 
                                                className="w-full bg-background border-border/50 rounded-lg h-9 text-xs font-medium px-2"
                                                value={exportConfig.practicum_id}
                                                onChange={(e) => setExportConfig({...exportConfig, practicum_id: e.target.value})}
                                            >
                                                <option value="">Pilih Praktikum...</option>
                                                {practicums?.map(p => <option key={p.id} value={p.id}>{p.title}</option>)}
                                            </select>
                                        )}

                                        {exportConfig.filter_type === 'class' && (
                                            <select 
                                                className="w-full bg-background border-border/50 rounded-lg h-9 text-xs font-medium px-2"
                                                value={exportConfig.class_name}
                                                onChange={(e) => setExportConfig({...exportConfig, class_name: e.target.value})}
                                            >
                                                <option value="">Pilih Kelas...</option>
                                                {availableClasses?.map(c => <option key={c} value={c}>{c}</option>)}
                                            </select>
                                        )}

                                        {exportConfig.filter_type === 'individual' && (
                                            <input 
                                                type="text"
                                                placeholder="Masukkan NIM..."
                                                className="w-full bg-background border-border/50 rounded-lg h-9 text-xs font-medium px-3"
                                                value={exportConfig.student_nim}
                                                onChange={(e) => setExportConfig({...exportConfig, student_nim: e.target.value})}
                                            />
                                        )}

                                        <div className="grid grid-cols-2 gap-2">
                                            <div>
                                                <label className="text-[9px] font-bold text-muted-foreground mb-1 block">Dari</label>
                                                <input type="date" className="w-full bg-background border-border/50 rounded-lg h-8 text-[10px] px-1" value={exportConfig.date_from} onChange={(e) => setExportConfig({...exportConfig, date_from: e.target.value})} />
                                            </div>
                                            <div>
                                                <label className="text-[9px] font-bold text-muted-foreground mb-1 block">Sampai</label>
                                                <input type="date" className="w-full bg-background border-border/50 rounded-lg h-8 text-[10px] px-1" value={exportConfig.date_to} onChange={(e) => setExportConfig({...exportConfig, date_to: e.target.value})} />
                                            </div>
                                        </div>
                                    </div>

                                    <Button 
                                        className="w-full h-11 rounded-xl font-black text-sm shadow-lg shadow-primary/20 mt-4 group"
                                        asChild
                                    >
                                        <a href={`/api/v1/lecturer/export?${new URLSearchParams(exportConfig).toString()}`}>
                                            DOWNLOAD LAPORAN <ChevronRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                                        </a>
                                    </Button>
                                </CardContent>
                            </Card>
                        )}

                        {/* Recent Activity Mini List */}
                        <Card className="rounded-[2rem] border-border/50 shadow-sm overflow-hidden">
                            <CardHeader className="bg-muted/30 border-b border-border/50 flex flex-row items-center justify-between py-4">
                                <CardTitle className="text-sm font-black uppercase tracking-widest">
                                    {user.role === 'student' ? 'Aktivitas Saya' : 'Aktivitas Terbaru'}
                                </CardTitle>
                                <Button variant="ghost" size="sm" className="h-7 text-[10px] font-bold uppercase tracking-wider hover:bg-primary/10 hover:text-primary" asChild>
                                    <Link href="/">Semua <ChevronRight className="h-3 w-3 ml-1" /></Link>
                                </Button>
                            </CardHeader>
                            <CardContent className="p-0">
                                {user.role === 'student' ? (
                                    recentLogbooks && recentLogbooks.length > 0 ? (
                                        <div className="divide-y border-border/50">
                                            {recentLogbooks.map((log: any) => (
                                                <div key={log.id} className="p-4 flex items-center justify-between hover:bg-primary/[0.02] transition-colors">
                                                    <div className="flex items-center gap-3">
                                                        <div className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center text-primary shadow-sm border border-border/50">
                                                            <FileText className="h-4 w-4" />
                                                        </div>
                                                        <div>
                                                            <p className="font-bold text-[13px] text-foreground line-clamp-1">{log.practicum?.title || 'Praktikum'}</p>
                                                            <p className="text-[10px] text-muted-foreground font-medium">
                                                                {log.created_at ? new Date(log.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }) : '-'}
                                                            </p>
                                                        </div>
                                                    </div>
                                                    <Badge className="bg-green-500/10 text-green-500 border-0 text-[8px] font-black uppercase tracking-tighter h-5">DONE</Badge>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="py-12 flex flex-col items-center justify-center text-center px-6">
                                            <Clock className="h-10 w-10 text-muted-foreground/30 mb-4" />
                                            <p className="text-xs font-bold text-muted-foreground/60 uppercase tracking-widest">Belum Ada Aktivitas</p>
                                        </div>
                                    )
                                ) : (
                                    recentEntries && recentEntries.length > 0 ? (
                                        <div className="divide-y border-border/50">
                                            {recentEntries.map((log: any) => (
                                                <div key={log.id} className="p-4 flex items-center justify-between hover:bg-primary/[0.02] transition-colors">
                                                    <div className="flex items-center gap-3">
                                                        <div className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center text-primary shadow-sm border border-border/50">
                                                            <User className="h-4 w-4" />
                                                        </div>
                                                        <div>
                                                            <p className="font-bold text-[13px] text-foreground line-clamp-1">{log.student_name}</p>
                                                            <p className="text-[10px] text-muted-foreground font-medium">
                                                                {log.student_nim} · {log.practicum_title}
                                                            </p>
                                                        </div>
                                                    </div>
                                                    <Badge className="bg-primary/10 text-primary border-0 text-[8px] font-black uppercase tracking-tighter h-5">
                                                        {new Date(log.created_at).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
                                                    </Badge>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="py-12 flex flex-col items-center justify-center text-center px-6">
                                            <Clock className="h-10 w-10 text-muted-foreground/30 mb-4" />
                                            <p className="text-xs font-bold text-muted-foreground/60 uppercase tracking-widest">Belum Ada Aktivitas</p>
                                        </div>
                                    )
                                )}
                            </CardContent>
                        </Card>

                        {/* Quick Start Floating Card (Students Only) */}
                        {user.role === 'student' && (
                            <Card className="bg-foreground text-background border-0 shadow-2xl rounded-[2rem] relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-bl-full pointer-events-none group-hover:scale-150 transition-transform duration-700"></div>
                                <CardContent className="p-8 relative z-10 space-y-6">
                                    <div>
                                        <h3 className="font-black text-2xl tracking-tight mb-2">Mulai Sesi?</h3>
                                        <p className="text-muted-foreground text-sm leading-relaxed">
                                            Pindai kode QR di meja praktikum untuk mencatat logbook Anda.
                                        </p>
                                    </div>
                                    <Button
                                        variant="secondary"
                                        className="w-full font-black shadow-xl hover:translate-y-[-2px] transition-all h-12 rounded-xl"
                                        onClick={() => setIsScannerOpen(true)}
                                    >
                                        BUKA SCANNER
                                    </Button>
                                </CardContent>
                            </Card>
                        )}
                    </div>
                </div>

            </div>

            <QRScannerModal isOpen={isScannerOpen} onClose={() => setIsScannerOpen(false)} />
        </DashboardLayout>
    );
}
