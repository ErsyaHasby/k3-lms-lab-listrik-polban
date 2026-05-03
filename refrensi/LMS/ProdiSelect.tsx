import { Head, Link, usePage } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import { Card, CardContent } from '@/Components/ui/card';
import { Button } from '@/Components/ui/button';
import { Badge } from '@/Components/ui/badge';
import { GraduationCap, ChevronRight, BookOpen, Clock } from 'lucide-react';

interface ProgramStudi {
    id: number;
    nama: string;
    kode: string;
    jenjang: string;
    jumlah_semester: number;
}

export default function ProdiSelect({ programs }: { programs: ProgramStudi[] }) {
    const { auth } = usePage().props as any;

    return (
        <DashboardLayout user={auth.user}>
            <Head title="Pilih Program Studi - LMS" />

            <div className="container mx-auto py-8 px-4">
                {/* Header */}
                <div className="text-center mb-10">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                        <GraduationCap className="h-8 w-8 text-primary" />
                    </div>
                    <h1 className="text-3xl font-bold tracking-tight mb-2">Sistem Pembelajaran</h1>
                    <p className="text-muted-foreground max-w-md mx-auto">
                        Pilih program studi untuk mengakses materi kuliah yang tersedia
                    </p>
                </div>

                {programs.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-16 text-center border-2 border-dashed rounded-lg max-w-lg mx-auto">
                        <div className="bg-primary/10 p-4 rounded-full mb-4">
                            <GraduationCap className="h-8 w-8 text-primary" />
                        </div>
                        <h3 className="text-xl font-semibold">Belum Ada Program Studi</h3>
                        <p className="text-muted-foreground max-w-sm mt-2">
                            Belum ada program studi yang terdaftar dalam sistem.
                        </p>
                    </div>
                ) : (
                    <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
                        {programs.map((prodi, index) => (
                            <Link
                                key={prodi.id}
                                href={route('lms.semester', prodi.id)}
                                className="group"
                            >
                                <Card className="h-full overflow-hidden border hover:border-primary hover:shadow-xl transition-all duration-300 group-hover:-translate-y-1">
                                    {/* Colored top bar */}
                                    <div className="h-1.5 bg-primary" />
                                    <CardContent className="p-6">
                                        <div className="flex items-start gap-4">
                                            {/* Icon */}
                                            <div className="flex-shrink-0 w-14 h-14 rounded-xl flex items-center justify-center bg-primary text-primary-foreground font-bold text-lg shadow-lg">
                                                {prodi.kode.substring(0, 2)}
                                            </div>

                                            {/* Content */}
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center gap-2 mb-1">
                                                    <Badge variant="outline" className="font-mono text-xs">
                                                        {prodi.kode}
                                                    </Badge>
                                                    <Badge variant="secondary" className="text-xs">
                                                        {prodi.jenjang}
                                                    </Badge>
                                                </div>
                                                <h3 className="font-bold text-lg leading-tight group-hover:text-primary transition-colors mb-3">
                                                    {prodi.nama}
                                                </h3>

                                                {/* Stats */}
                                                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                                    <div className="flex items-center gap-1.5">
                                                        <Clock className="h-4 w-4" />
                                                        <span>{prodi.jumlah_semester} Semester</span>
                                                    </div>
                                                    <div className="flex items-center gap-1.5">
                                                        <BookOpen className="h-4 w-4" />
                                                        <span>Lihat Materi</span>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Arrow */}
                                            <div className="flex-shrink-0 self-center">
                                                <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                                                    <ChevronRight className="h-5 w-5 group-hover:translate-x-0.5 transition-transform" />
                                                </div>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
}
