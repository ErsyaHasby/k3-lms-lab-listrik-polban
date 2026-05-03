import { Head, Link, usePage } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/Components/ui/card';
import { Button } from '@/Components/ui/button';
import { Badge } from '@/Components/ui/badge';
import { BookOpen, ArrowLeft } from 'lucide-react';

interface ProgramStudi {
    id: number;
    nama: string;
    kode: string;
}

interface Course {
    id: number;
    nama: string;
    kode: string;
    sks: number;
    semester: number;
    course_materials_count: number;
    exams_count: number;
}

interface Props {
    courses: Course[];
    prodi?: ProgramStudi;
    semester?: number;
}

export default function Index({ courses, prodi, semester }: Props) {
    const { auth } = usePage().props as any;

    return (
        <DashboardLayout user={auth.user}>
            <Head title={prodi ? `Semester ${semester} - ${prodi.nama}` : 'Course List'} />

            <div className="container mx-auto py-8">
                {/* Breadcrumb */}
                {prodi && (
                    <div className="flex items-center gap-2 mb-6 text-sm text-muted-foreground">
                        <Link href={route('lms.index')} className="hover:text-primary transition-colors">
                            Program Studi
                        </Link>
                        <span>/</span>
                        <Link href={route('lms.semester', prodi.id)} className="hover:text-primary transition-colors">
                            {prodi.nama}
                        </Link>
                        <span>/</span>
                        <span className="text-foreground font-medium">Semester {semester}</span>
                    </div>
                )}

                <div className="flex items-center gap-4 mb-8">
                    {prodi && (
                        <Button variant="ghost" size="icon" asChild>
                            <Link href={route('lms.semester', prodi.id)}>
                                <ArrowLeft className="h-4 w-4" />
                            </Link>
                        </Button>
                    )}
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">
                            {prodi ? `Mata Kuliah Semester ${semester}` : 'Pembelajaran Saya'}
                        </h1>
                        {prodi && <p className="text-muted-foreground">{prodi.nama}</p>}
                        {!prodi && <p className="text-muted-foreground">Daftar mata kuliah dan materi pembelajaran yang tersedia.</p>}
                    </div>
                </div>

                {courses.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-16 text-center border-2 border-dashed rounded-lg">
                        <div className="bg-primary/10 p-4 rounded-full mb-4">
                            <BookOpen className="h-8 w-8 text-primary" />
                        </div>
                        <h3 className="text-xl font-semibold">Belum Ada Mata Kuliah</h3>
                        <p className="text-muted-foreground max-w-sm mt-2">
                            {prodi
                                ? `Belum ada mata kuliah dengan materi untuk semester ${semester}.`
                                : 'Belum ada mata kuliah yang terdaftar atau tersedia untuk Anda saat ini.'
                            }
                        </p>
                    </div>
                ) : (
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {courses.map((course) => (
                            <Card key={course.id} className="flex flex-col hover:border-primary transition-colors">
                                <CardHeader className="bg-muted/50 pb-4">
                                    <div className="flex justify-between items-start">
                                        <Badge variant="outline">{course.kode}</Badge>
                                        <Badge variant="secondary">{course.sks} SKS</Badge>
                                    </div>
                                    <CardTitle className="leading-tight mt-2">{course.nama}</CardTitle>
                                </CardHeader>
                                <CardContent className="flex-1 pt-4 text-sm text-muted-foreground">
                                    <div className="flex items-center justify-between py-1 border-b">
                                        <span>Semester</span>
                                        <span className="font-medium text-foreground">{course.semester}</span>
                                    </div>
                                    <div className="flex items-center justify-between py-1 border-b">
                                        <span>Materi</span>
                                        <span className="font-medium text-foreground">{course.course_materials_count} Modul</span>
                                    </div>
                                    <div className="flex items-center justify-between py-1">
                                        <span>Ujian</span>
                                        <span className="font-medium text-foreground">{course.exams_count} Aktif</span>
                                    </div>
                                </CardContent>
                                <CardFooter className="pt-2 pb-4">
                                    <Button asChild className="w-full">
                                        <Link href={route('lms.course.show', course.id)}>
                                            Buka Materi
                                        </Link>
                                    </Button>
                                </CardFooter>
                            </Card>
                        ))}
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
}
