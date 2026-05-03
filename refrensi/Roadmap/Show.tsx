import { Head, Link, usePage } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/Components/ui/card';
import { Button } from '@/Components/ui/button';
import { Badge } from '@/Components/ui/badge';
import { ArrowLeft, BookOpen, Briefcase, Clock, DollarSign, CheckCircle, Target } from 'lucide-react';

interface RoadmapNode {
    id: number;
    title: string;
    description: string | null;
    level: number;
    skills_to_learn: string[] | null;
    preparations: string[] | null;
    responsibilities: string[] | null;
    estimated_years: string | null;
    salary_range: string | null;
    icon: string | null;
}

interface CareerRoadmap {
    id: number;
    title: string;
    slug: string;
    description: string | null;
    icon: string | null;
    color: string;
    nodes: RoadmapNode[];
}

export default function RoadmapShow({ roadmap }: { roadmap: CareerRoadmap }) {
    const { auth } = usePage().props as any;

    return (
        <DashboardLayout user={auth.user}>
            <Head title={`${roadmap.title} - Career Roadmap`} />

            <div className="container mx-auto py-8">
                {/* Header */}
                <div className="flex items-center gap-4 mb-8">
                    <Button variant="ghost" size="icon" asChild>
                        <Link href={route('roadmap.index')}>
                            <ArrowLeft className="h-4 w-4" />
                        </Link>
                    </Button>
                    <div className="flex items-center gap-4 flex-1">
                        <div
                            className="text-4xl w-16 h-16 rounded-xl flex items-center justify-center"
                            style={{ backgroundColor: `${roadmap.color}20` }}
                        >
                            {roadmap.icon || '🎯'}
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight">{roadmap.title}</h1>
                            {roadmap.description && (
                                <p className="text-muted-foreground mt-1">{roadmap.description}</p>
                            )}
                        </div>
                    </div>
                </div>

                {/* Roadmap Timeline */}
                <div className="relative">
                    {/* Vertical Line */}
                    <div
                        className="absolute left-8 top-0 bottom-0 w-1 rounded-full hidden md:block"
                        style={{ backgroundColor: `${roadmap.color}30` }}
                    />

                    <div className="space-y-8">
                        {roadmap.nodes.map((node, index) => (
                            <div key={node.id} className="relative flex gap-6">
                                {/* Level Badge */}
                                <div
                                    className="hidden md:flex w-16 h-16 rounded-full items-center justify-center text-white font-bold text-xl z-10 flex-shrink-0 shadow-lg"
                                    style={{ backgroundColor: roadmap.color }}
                                >
                                    {node.icon || node.level}
                                </div>

                                {/* Card */}
                                <Card className="flex-1 overflow-hidden hover:shadow-lg transition-shadow">
                                    <CardHeader
                                        className="pb-3"
                                        style={{
                                            background: `linear-gradient(135deg, ${roadmap.color}08 0%, transparent 100%)`,
                                            borderBottom: `2px solid ${roadmap.color}20`
                                        }}
                                    >
                                        <div className="flex flex-wrap items-center gap-3">
                                            <Badge
                                                className="md:hidden"
                                                style={{ backgroundColor: roadmap.color }}
                                            >
                                                Level {node.level}
                                            </Badge>
                                            <CardTitle className="text-xl">{node.title}</CardTitle>
                                            {node.estimated_years && (
                                                <Badge variant="outline" className="ml-auto">
                                                    <Clock className="h-3 w-3 mr-1" />
                                                    {node.estimated_years}
                                                </Badge>
                                            )}
                                            {node.salary_range && (
                                                <Badge variant="secondary">
                                                    <DollarSign className="h-3 w-3 mr-1" />
                                                    {node.salary_range}
                                                </Badge>
                                            )}
                                        </div>
                                        {node.description && (
                                            <p className="text-muted-foreground text-sm mt-2">{node.description}</p>
                                        )}
                                    </CardHeader>
                                    <CardContent className="pt-4 grid gap-4 md:grid-cols-3">
                                        {/* Skills to Learn */}
                                        {node.skills_to_learn && node.skills_to_learn.length > 0 && (
                                            <div>
                                                <h4 className="font-semibold text-sm mb-2 flex items-center gap-2">
                                                    <BookOpen className="h-4 w-4 text-blue-500" />
                                                    Yang Harus Dipelajari
                                                </h4>
                                                <ul className="space-y-1">
                                                    {node.skills_to_learn.map((skill, i) => (
                                                        <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                                                            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 flex-shrink-0" />
                                                            {skill}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        )}

                                        {/* Preparations */}
                                        {node.preparations && node.preparations.length > 0 && (
                                            <div>
                                                <h4 className="font-semibold text-sm mb-2 flex items-center gap-2">
                                                    <Target className="h-4 w-4 text-amber-500" />
                                                    Yang Harus Disiapkan
                                                </h4>
                                                <ul className="space-y-1">
                                                    {node.preparations.map((prep, i) => (
                                                        <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                                                            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 flex-shrink-0" />
                                                            {prep}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        )}

                                        {/* Responsibilities */}
                                        {node.responsibilities && node.responsibilities.length > 0 && (
                                            <div>
                                                <h4 className="font-semibold text-sm mb-2 flex items-center gap-2">
                                                    <Briefcase className="h-4 w-4 text-green-500" />
                                                    Yang Akan Dilakukan
                                                </h4>
                                                <ul className="space-y-1">
                                                    {node.responsibilities.map((resp, i) => (
                                                        <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                                                            <CheckCircle className="h-3 w-3 text-green-500 mt-0.5 flex-shrink-0" />
                                                            {resp}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        )}
                                    </CardContent>
                                </Card>
                            </div>
                        ))}
                    </div>

                    {/* End marker */}
                    <div className="relative flex gap-6 mt-8">
                        <div
                            className="hidden md:flex w-16 h-16 rounded-full items-center justify-center text-2xl z-10 flex-shrink-0 shadow-lg border-4"
                            style={{ borderColor: roadmap.color, backgroundColor: 'var(--background)' }}
                        >
                            🎉
                        </div>
                        <div className="flex items-center">
                            <p className="text-muted-foreground font-medium">
                                Selamat! Anda telah mencapai puncak karir di jalur ini.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
