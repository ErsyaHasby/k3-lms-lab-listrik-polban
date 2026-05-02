import { Head, Link, usePage } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import { Button } from '@/Components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/Components/ui/card';
import { Badge } from '@/Components/ui/badge';
import { PlayCircle, FileText, GraduationCap, Clock, ChevronRight, BookOpen, HelpCircle } from 'lucide-react';

export default function Show({ course }: { course: any }) {
    const { auth } = usePage().props as any;
    const materials = course.course_materials || [];
    const exams = course.exams || [];

    return (
        <DashboardLayout user={auth.user}>
            <Head title={course.nama} />

            <div className="container mx-auto py-8 max-w-5xl space-y-8">

                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <Badge variant="outline" className="text-muted-foreground">{course.kode}</Badge>
                            <Badge>{course.sks} SKS</Badge>
                        </div>
                        <h1 className="text-3xl font-bold tracking-tight">{course.nama}</h1>
                        <p className="text-muted-foreground mt-1">Semester {course.semester} - {course.kategori}</p>
                    </div>
                    <Button size="lg" className="gap-2">
                        Lanjut Belajar <ChevronRight className="h-4 w-4" />
                    </Button>
                </div>

                {/* Content Grid */}
                <div className="grid gap-8 md:grid-cols-[1fr_300px]">

                    {/* Main Column: Materials */}
                    <div className="space-y-6">
                        <h2 className="text-xl font-semibold flex items-center gap-2">
                            <BookOpen className="h-5 w-5" /> Materi Pembelajaran
                        </h2>

                        {materials.length === 0 ? (
                            <div className="text-center py-12 border-2 border-dashed rounded-lg bg-muted/50">
                                <p className="text-muted-foreground">Belum ada materi untuk mata kuliah ini.</p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {materials.map((material: any) => {
                                    // Determine the first item to link to
                                    const linkHref = route('lms.learn.show', [course.id, material.id]);

                                    // Count item types for badges
                                    const videoCount = material.items?.filter((i: any) => i.type === 'video').length || 0;
                                    const pdfCount = material.items?.filter((i: any) => i.type === 'pdf').length || 0;
                                    const quizCount = material.items?.filter((i: any) => i.type === 'quiz').length || 0;

                                    return (
                                        <Link
                                            key={material.id}
                                            href={linkHref}
                                            className="block group"
                                        >
                                            <Card className="hover:border-primary transition-colors">
                                                <CardContent className="p-4 flex items-center justify-between">
                                                    <div className="space-y-1">
                                                        <div className="flex items-center gap-3">
                                                            <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
                                                                {material.title}
                                                            </h3>
                                                            {/* Compact Badges */}
                                                            <div className="flex items-center gap-2">
                                                                {videoCount > 0 && (
                                                                    <Badge variant="secondary" className="gap-1 px-2 h-6 text-xs bg-red-100 text-red-700 hover:bg-red-100 dark:bg-red-900/30 dark:text-red-400">
                                                                        <PlayCircle className="h-3 w-3" /> {videoCount > 1 ? videoCount : ''}
                                                                    </Badge>
                                                                )}
                                                                {pdfCount > 0 && (
                                                                    <Badge variant="secondary" className="gap-1 px-2 h-6 text-xs bg-blue-100 text-blue-700 hover:bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400">
                                                                        <FileText className="h-3 w-3" /> {pdfCount > 1 ? pdfCount : ''}
                                                                    </Badge>
                                                                )}
                                                                {quizCount > 0 && (
                                                                    <Badge variant="secondary" className="gap-1 px-2 h-6 text-xs bg-yellow-100 text-yellow-700 hover:bg-yellow-100 dark:bg-yellow-900/30 dark:text-yellow-400">
                                                                        <HelpCircle className="h-3 w-3" /> {quizCount > 1 ? quizCount : ''}
                                                                    </Badge>
                                                                )}
                                                            </div>
                                                        </div>
                                                        {material.description && (
                                                            <p className="text-sm text-muted-foreground line-clamp-1">
                                                                {material.description}
                                                            </p>
                                                        )}
                                                    </div>

                                                    <div className="text-muted-foreground group-hover:text-primary transition-colors">
                                                        <ChevronRight className="h-5 w-5" />
                                                    </div>
                                                </CardContent>
                                            </Card>
                                        </Link>
                                    );
                                })}
                            </div>
                        )}
                    </div>

                    {/* Sidebar: Exams & Notes */}
                    <div className="space-y-6">
                        {/* Exams */}
                        <div className="space-y-4">
                            <h2 className="text-xl font-semibold flex items-center gap-2">
                                <GraduationCap className="h-5 w-5" /> Evaluasi & Ujian
                            </h2>
                            <Card>
                                <CardContent className="p-4 space-y-4 text-foreground">
                                    {exams.length > 0 ? exams.map((exam: any) => (
                                        <div key={exam.id} className="border rounded-lg p-3 space-y-2 hover:border-primary transition-colors cursor-pointer">
                                            <div className="font-medium">{exam.title}</div>
                                            <div className="flex items-center justify-between text-xs text-muted-foreground">
                                                <span>{exam.duration_minutes ? `${exam.duration_minutes} Menit` : 'No Limit'}</span>
                                                <Badge>Mulai</Badge>
                                            </div>
                                        </div>
                                    )) : (
                                        <p className="text-sm text-muted-foreground text-center py-4">Tidak ada ujian aktif.</p>
                                    )}
                                </CardContent>
                            </Card>
                        </div>

                        {/* Shared Notes (Placeholder) */}
                        <div className="space-y-4">
                            <h2 className="text-xl font-semibold flex items-center gap-2">
                                <FileText className="h-5 w-5" /> Bank Catatan
                            </h2>
                            <Card>
                                <CardContent className="p-4 text-center text-sm text-muted-foreground">
                                    Fitur berbagi catatan akan segera hadir.
                                </CardContent>
                            </Card>
                        </div>
                    </div>

                </div>

            </div>
        </DashboardLayout>
    );
}
