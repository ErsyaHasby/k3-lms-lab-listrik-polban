import DashboardLayout from '@/Layouts/DashboardLayout';
import { Head, Link } from '@inertiajs/react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/Components/ui/card';
import { Button } from '@/Components/ui/button';
import { ClipboardList, ArrowRight, CheckCircle2 } from 'lucide-react';

interface Survey {
    id: number;
    title: string;
    description: string;
    purpose: string;
    type: 'normal' | 'high_priority';
    start_date: string | null;
    end_date: string | null;
}

interface Props {
    auth: any;
    surveys: Survey[];
}

export default function SurveyIndex({ auth, surveys }: Props) {
    return (
        <DashboardLayout user={auth.user}>
            <Head title="Daftar Survey" />

            <div className="space-y-6">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
                        <ClipboardList className="h-8 w-8 text-primary" />
                        Survey Tersedia
                    </h1>
                    <p className="text-muted-foreground mt-1">
                        Bantu kami meningkatkan layanan dengan mengisi survey berikut.
                    </p>
                </div>

                {surveys.length === 0 ? (
                    <Card>
                        <CardContent className="py-12 text-center">
                            <CheckCircle2 className="h-12 w-12 text-green-500 mx-auto mb-4" />
                            <h3 className="text-lg font-semibold mb-2">Tidak Ada Survey</h3>
                            <p className="text-muted-foreground">
                                Terima kasih! Kamu sudah mengisi semua survey yang tersedia saat ini.
                            </p>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {surveys.map((survey) => (
                            <Card key={survey.id} className="flex flex-col">
                                <CardHeader>
                                    <div className="flex justify-between items-start mb-2">
                                        <CardTitle className="line-clamp-2">{survey.title}</CardTitle>
                                        {survey.type === 'high_priority' && (
                                            <span className="bg-red-100 text-red-800 text-xs px-2 py-0.5 rounded-full font-medium border border-red-200">
                                                Wajib
                                            </span>
                                        )}
                                    </div>
                                    <CardDescription className="line-clamp-3 mb-4">
                                        {survey.description || 'Tidak ada deskripsi.'}
                                    </CardDescription>

                                    {survey.purpose && (
                                        <div className="bg-muted/50 p-2 rounded-md text-sm mb-4">
                                            <span className="font-semibold block text-xs uppercase tracking-wider text-muted-foreground mb-1">Tujuan:</span>
                                            {survey.purpose}
                                        </div>
                                    )}
                                </CardHeader>
                                <CardContent className="mt-auto pt-0">
                                    <Button asChild className="w-full">
                                        <Link href={route('survey.show', survey.id)}>
                                            Isi Survey <ArrowRight className="h-4 w-4 ml-2" />
                                        </Link>
                                    </Button>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
}
