import { Head, Link, usePage } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/Components/ui/card';
import { Button } from '@/Components/ui/button';
import { Badge } from '@/Components/ui/badge';
import { Map, ChevronRight, Layers } from 'lucide-react';

interface CareerRoadmap {
    id: number;
    title: string;
    slug: string;
    description: string | null;
    icon: string | null;
    color: string;
    nodes_count: number;
}

export default function RoadmapIndex({ roadmaps }: { roadmaps: CareerRoadmap[] }) {
    const { auth } = usePage().props as any;

    return (
        <DashboardLayout user={auth.user}>
            <Head title="Career Roadmap" />

            <div className="container mx-auto py-8">
                <div className="flex flex-col gap-2 mb-8">
                    <h1 className="text-3xl font-bold tracking-tight">Career Roadmap</h1>
                    <p className="text-muted-foreground">
                        Jelajahi berbagai jalur karir dan ketahui apa yang perlu Anda pelajari dan persiapkan.
                    </p>
                </div>

                {roadmaps.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-16 text-center border-2 border-dashed rounded-lg">
                        <div className="bg-primary/10 p-4 rounded-full mb-4">
                            <Map className="h-8 w-8 text-primary" />
                        </div>
                        <h3 className="text-xl font-semibold">Belum Ada Roadmap</h3>
                        <p className="text-muted-foreground max-w-sm mt-2">
                            Roadmap karir sedang dalam pengembangan. Silakan cek kembali nanti.
                        </p>
                    </div>
                ) : (
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {roadmaps.map((roadmap) => (
                            <Card
                                key={roadmap.id}
                                className="flex flex-col hover:border-primary transition-colors group overflow-hidden"
                            >
                                <CardHeader
                                    className="pb-4"
                                    style={{
                                        background: `linear-gradient(135deg, ${roadmap.color}10 0%, ${roadmap.color}05 100%)`,
                                        borderBottom: `2px solid ${roadmap.color}30`
                                    }}
                                >
                                    <div className="flex items-center gap-3">
                                        <div
                                            className="text-3xl w-14 h-14 rounded-xl flex items-center justify-center"
                                            style={{ backgroundColor: `${roadmap.color}20` }}
                                        >
                                            {roadmap.icon || '🎯'}
                                        </div>
                                        <div className="flex-1">
                                            <CardTitle className="leading-tight group-hover:text-primary transition-colors">
                                                {roadmap.title}
                                            </CardTitle>
                                            <div className="flex items-center gap-2 mt-1">
                                                <Badge variant="secondary" className="text-xs">
                                                    <Layers className="h-3 w-3 mr-1" />
                                                    {roadmap.nodes_count} Stages
                                                </Badge>
                                            </div>
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent className="flex-1 pt-4 text-sm text-muted-foreground">
                                    <p className="line-clamp-3">
                                        {roadmap.description || 'Pelajari langkah-langkah untuk mencapai karir ini.'}
                                    </p>
                                </CardContent>
                                <CardFooter className="pt-2 pb-4">
                                    <Button asChild className="w-full group/btn">
                                        <Link href={route('roadmap.show', roadmap.slug)}>
                                            Lihat Roadmap
                                            <ChevronRight className="h-4 w-4 ml-1 group-hover/btn:translate-x-1 transition-transform" />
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
