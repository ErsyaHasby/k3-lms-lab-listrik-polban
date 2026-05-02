import DashboardLayout from '@/Layouts/DashboardLayout';
import { Head, Link, usePage } from '@inertiajs/react';
import { Card, CardContent, CardHeader, CardTitle } from "@/Components/ui/card";
import { Button } from "@/Components/ui/button";
import { Badge } from "@/Components/ui/badge";
import { Progress } from "@/Components/ui/progress";
import {
    Clock,
    CirclePlay,
    BookOpen,
    GraduationCap,
    ChevronRight,
    SquarePen,
    MessageSquarePlus,
    Trophy,
    CalendarDays,
    Zap,
    ArrowRight
} from "lucide-react";
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselPrevious,
    CarouselNext,
} from "@/Components/ui/carousel"

interface Props {
    auth: any;
    banners: any[];
    gamification: {
        total_points: number;
        current_badge: any;
        next_badge: any;
    };
    lms: {
        lastAccessed: any;
        enrolledCourses: any[];
        studentLmsData: any;
        todaySchedule: any[];
        completedMaterialsCount: number;
    }
}

export default function Dashboard({ auth, banners, gamification, lms }: Props) {
    const nextBadgePoints = gamification.next_badge?.min_points || gamification.total_points;
    const progressToNextBadge = Math.min(100, (gamification.total_points / nextBadgePoints) * 100);

    return (
        <DashboardLayout user={auth.user}>
            <Head title="Dashboard" />

            <div className="space-y-6 pb-10">
                {/* Welcome & Shortcuts Section */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div className="flex flex-col gap-1">
                        <h1 className="text-3xl font-bold tracking-tight text-foreground">
                            Selamat Datang, {auth.user.name.split(' ')[0]}! 👋
                        </h1>
                        <p className="text-muted-foreground">
                            Akses aktivitas akademik dan pencapaianmu hari ini.
                        </p>
                    </div>
                    <div className="flex gap-3">
                        <Button variant="outline" className="gap-2" asChild>
                            <Link href={route('dashboard.articles.create')}>
                                <SquarePen className="h-4 w-4" />
                                <span className="hidden sm:inline">Tulis Artikel</span>
                            </Link>
                        </Button>
                        <Button className="gap-2" asChild>
                            <Link href={route('forum.create')}>
                                <MessageSquarePlus className="h-4 w-4" />
                                <span className="hidden sm:inline">Buat Pertanyaan</span>
                            </Link>
                        </Button>
                    </div>
                </div>

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                    {/* Left Column (2/3 width) */}
                    <div className="lg:col-span-2 space-y-6">

                        {/* Banner Carousel */}
                        {banners.length > 0 ? (
                            <div className="w-full">
                                <Carousel className="w-full rounded-xl overflow-hidden shadow-sm border bg-background">
                                    <CarouselContent>
                                        {banners.map((banner) => (
                                            <CarouselItem key={banner.id}>
                                                <div className="p-0">
                                                    <div className="aspect-[21/9] md:aspect-[21/8] relative overflow-hidden group">
                                                        <img
                                                            src={`/storage/${banner.image_path}`}
                                                            alt="Banner"
                                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                                        />
                                                    </div>
                                                </div>
                                            </CarouselItem>
                                        ))}
                                    </CarouselContent>
                                    <CarouselPrevious className="left-4" />
                                    <CarouselNext className="right-4" />
                                </Carousel>
                            </div>
                        ) : null}

                        {/* LMS & Progress Card */}
                        {lms?.studentLmsData && (
                            <Card className="border-l-4 border-l-primary shadow-sm overflow-hidden">
                                <CardContent className="p-6">
                                    <div className="flex flex-col gap-6">
                                        <div className="flex items-center justify-between border-b pb-4">
                                            <div className="flex items-center gap-4">
                                                <div className="bg-primary/10 p-3 rounded-xl">
                                                    <GraduationCap className="h-6 w-6 text-primary" />
                                                </div>
                                                <div>
                                                    <h3 className="font-bold text-lg">Pembelajaran Saya</h3>
                                                    <div className="flex items-center gap-2 text-muted-foreground text-sm">
                                                        <span className="font-medium text-foreground">{lms.studentLmsData.prodi_kode}</span>
                                                        <span>•</span>
                                                        <span>Semester {lms.studentLmsData.semester}</span>
                                                        <span>•</span>
                                                        <span>Completed: {lms.completedMaterialsCount} Items</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <Button asChild variant="ghost" size="sm" className="gap-1 text-primary hover:text-primary/80">
                                                <Link href={route('lms.courses', {
                                                    prodi: lms.studentLmsData.prodi_id,
                                                    semester: lms.studentLmsData.semester
                                                })}>
                                                    Lihat Semua <ChevronRight className="h-4 w-4" />
                                                </Link>
                                            </Button>
                                        </div>

                                        {/* Progres Belajar / Last Accessed */}
                                        {lms.lastAccessed ? (
                                            <div className="bg-muted/30 rounded-lg p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                                                <div className="space-y-1">
                                                    <div className="flex items-center gap-2 text-xs text-muted-foreground uppercase tracking-wider font-semibold">
                                                        <CirclePlay className="h-3 w-3" />
                                                        Terakhir Ditonton
                                                    </div>
                                                    <p className="font-medium line-clamp-1">{lms.lastAccessed.item_title}</p>
                                                    <p className="text-sm text-muted-foreground line-clamp-1">{lms.lastAccessed.course_name}</p>
                                                </div>
                                                <Button size="sm" className="whitespace-nowrap gap-2 shrink-0" asChild>
                                                    <Link href={route('lms.learn.show', {
                                                        course: lms.lastAccessed.course_id,
                                                        material: lms.lastAccessed.material_id
                                                    })}>
                                                        Lanjutkan <ArrowRight className="h-3 w-3" />
                                                    </Link>
                                                </Button>
                                            </div>
                                        ) : (
                                            <div className="text-center py-4 text-muted-foreground text-sm border-2 border-dashed rounded-lg bg-muted/20">
                                                Belum ada aktivitas pembelajaran baru-baru ini.
                                                <br />
                                                <Link
                                                    href={route('lms.courses', {
                                                        prodi: lms.studentLmsData.prodi_id,
                                                        semester: lms.studentLmsData.semester
                                                    })}
                                                    className="text-primary hover:underline font-medium mt-1 inline-block"
                                                >
                                                    Mulai Belajar
                                                </Link>
                                            </div>
                                        )}
                                    </div>
                                </CardContent>
                            </Card>
                        )}

                        {/* Schedule Widget */}
                        <Card className="shadow-sm">
                            <CardHeader className="pb-3 border-b">
                                <CardTitle className="text-lg flex items-center gap-2">
                                    <CalendarDays className="h-5 w-5 text-orange-500" />
                                    Jadwal Hari Ini
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="p-0">
                                {lms?.todaySchedule && lms.todaySchedule.length > 0 ? (
                                    <div className="divide-y">
                                        {lms.todaySchedule.map((schedule: any, index: number) => {
                                            const startTime = schedule.slot_waktu?.jam_mulai ? schedule.slot_waktu.jam_mulai.substring(0, 5) : '??:??';
                                            const endTime = schedule.slot_waktu?.jam_selesai ? schedule.slot_waktu.jam_selesai.substring(0, 5) : '??:??';

                                            return (
                                                <div key={index} className="p-4 flex items-center gap-4 hover:bg-muted/20 transition-colors">
                                                    <div className="flex flex-col items-center justify-center min-w-[4rem] p-2 bg-secondary/30 rounded-lg text-secondary-foreground">
                                                        <span className="font-bold text-sm text-center">{startTime}</span>
                                                        <span className="text-[10px] text-muted-foreground text-center">{endTime}</span>
                                                    </div>
                                                    <div className="flex-1">
                                                        <h4 className="font-medium text-foreground">{schedule.mata_kuliah?.nama || 'Mata Kuliah'}</h4>
                                                        <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                                                            <div className="flex items-center gap-1">
                                                                <span className="w-2 h-2 rounded-full bg-green-500"></span>
                                                                {schedule.ruangan?.kode || schedule.ruangan?.nama || 'Ruang ?'}
                                                            </div>
                                                            {schedule.nama_kelas && (
                                                                <>
                                                                    <span>•</span>
                                                                    <span>Kelas {schedule.nama_kelas}</span>
                                                                </>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                ) : (
                                    <div className="p-8 text-center text-muted-foreground">
                                        <div className="bg-muted p-3 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                                            <CalendarDays className="h-6 w-6 opacity-50" />
                                        </div>
                                        <p>Tidak ada jadwal kuliah hari ini.</p>
                                        <p className="text-xs mt-1">Nikmati waktu istirahatmu!</p>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </div>

                    {/* Right Column (1/3 width) */}
                    <div className="space-y-6">

                        {/* Gamification Widget */}
                        <Card className="shadow-sm relative overflow-hidden border-orange-200/50 dark:border-orange-900/20">
                            {/* Decorative Background */}
                            <div className="absolute -top-10 -right-10 w-32 h-32 bg-orange-500/10 rounded-full blur-3xl pointer-events-none"></div>

                            <CardHeader className="pb-2">
                                <CardTitle className="text-base flex items-center justify-between">
                                    <span className="flex items-center gap-2">
                                        <Trophy className="h-4 w-4 text-orange-500" />
                                        Pencapaian
                                    </span>
                                    <Badge variant="secondary" className="font-mono text-xs">
                                        Rank {gamification.current_badge?.name || 'Novice'}
                                    </Badge>
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="flex flex-col items-center justify-center py-4">
                                    {gamification.current_badge?.icon_path ? (
                                        <div className="relative">
                                            <div className="w-20 h-20 rounded-full bg-gradient-to-b from-orange-100 to-orange-50 flex items-center justify-center p-4">
                                                <img
                                                    src={`/storage/${gamification.current_badge.icon_path}`}
                                                    alt={gamification.current_badge.name}
                                                    className="w-full h-full object-contain drop-shadow-md"
                                                />
                                            </div>
                                            <div className="absolute -bottom-2 -right-2 bg-orange-600 text-white text-xs font-bold px-2 py-0.5 rounded-full border-2 border-background">
                                                Lvl. {gamification.current_badge.id || 1}
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center">
                                            <Trophy className="h-8 w-8 text-muted-foreground" />
                                        </div>
                                    )}

                                    <div className="mt-4 text-center">
                                        <div className="text-3xl font-black text-foreground tracking-tighter">
                                            {gamification.total_points.toLocaleString()}
                                            <span className="text-xs font-normal text-muted-foreground ml-1">XP</span>
                                        </div>
                                        <p className="text-xs text-muted-foreground mt-1">Total Poin Akumulasi</p>
                                    </div>
                                </div>

                                <div className="mt-4 space-y-2">
                                    <div className="flex justify-between text-xs">
                                        <span className="text-muted-foreground">Next: {gamification.next_badge?.name || 'Max Level'}</span>
                                        <span className="font-medium">{Math.round(progressToNextBadge)}%</span>
                                    </div>
                                    <Progress value={progressToNextBadge} className="h-2 bg-secondary" />
                                    {gamification.next_badge && (
                                        <p className="text-[10px] text-center text-muted-foreground mt-2">
                                            Butuh {gamification.next_badge.min_points - gamification.total_points} poin lagi untuk naik rank
                                        </p>
                                    )}
                                </div>
                            </CardContent>
                        </Card>

                        {/* E-Trainer CTA */}
                        <Card className="bg-gradient-to-br from-indigo-600 to-violet-700 text-white border-0 shadow-lg overflow-hidden relative">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-bl-full pointer-events-none"></div>
                            <CardContent className="p-6 relative z-10">
                                <div className="flex flex-col gap-4">
                                    <div className="flex items-start justify-between">
                                        <div className="bg-white/20 p-2 rounded-lg">
                                            <Zap className="h-6 w-6 text-yellow-300" />
                                        </div>
                                        <Badge variant="outline" className="text-white border-white/30 bg-white/10 hover:bg-white/20">
                                            AI Powered
                                        </Badge>
                                    </div>

                                    <div>
                                        <h3 className="font-bold text-xl mb-1">E-Trainer</h3>
                                        <p className="text-indigo-100 text-sm leading-relaxed">
                                            Latih skill kamu dengan bantuan AI Trainer yang siap membimbingmu 24/7.
                                        </p>
                                    </div>

                                    <Button variant="secondary" className="w-full font-semibold text-indigo-700 hover:text-indigo-800" asChild>
                                        <Link href={route('e-trainer.index')}>
                                            Mulai Latihan
                                        </Link>
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Recent Activity Mini List (Optional, can just fill space if needed, otherwise leave empty) */}
                    </div>

                </div>
            </div>
        </DashboardLayout>
    );
}
