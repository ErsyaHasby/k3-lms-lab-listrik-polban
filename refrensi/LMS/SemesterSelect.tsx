import { Head, Link, usePage } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/Components/ui/card';
import { Button } from '@/Components/ui/button';
import { Badge } from '@/Components/ui/badge';
import { BookOpen, ChevronRight, ArrowLeft } from 'lucide-react';

interface ProgramStudi {
    id: number;
    nama: string;
    kode: string;
}

export default function SemesterSelect({ prodi, semesters }: { prodi: ProgramStudi, semesters: number[] }) {
    const { auth } = usePage().props as any;

    return (
        <DashboardLayout user={auth.user}>
            <Head title={`Pilih Semester - ${prodi.nama}`} />

            <div className="container mx-auto py-8">
                {/* Breadcrumb */}
                <div className="flex items-center gap-2 mb-6 text-sm text-muted-foreground">
                    <Link href={route('lms.index')} className="hover:text-primary transition-colors">
                        Program Studi
                    </Link>
                    <span>/</span>
                    <span className="text-foreground font-medium">{prodi.nama}</span>
                </div>

                <div className="flex items-center gap-4 mb-8">
                    <Button variant="ghost" size="icon" asChild>
                        <Link href={route('lms.index')}>
                            <ArrowLeft className="h-4 w-4" />
                        </Link>
                    </Button>
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Pilih Semester</h1>
                        <p className="text-muted-foreground">{prodi.nama}</p>
                    </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                    {semesters.map((semester) => (
                        <Link
                            key={semester}
                            href={route('lms.courses', { prodi: prodi.id, semester })}
                            className="group"
                        >
                            <Card className="hover:border-primary transition-colors h-full">
                                <CardContent className="p-6 flex flex-col items-center justify-center text-center gap-3">
                                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                                        <span className="text-2xl font-bold text-primary">{semester}</span>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold group-hover:text-primary transition-colors">
                                            Semester {semester}
                                        </h3>
                                    </div>
                                </CardContent>
                            </Card>
                        </Link>
                    ))}
                </div>
            </div>
        </DashboardLayout>
    );
}
