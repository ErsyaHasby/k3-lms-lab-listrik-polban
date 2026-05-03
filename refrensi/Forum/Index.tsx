import DashboardLayout from '@/Layouts/DashboardLayout';
import { Head, Link, router } from '@inertiajs/react';
import { Card, CardContent, CardHeader, CardTitle } from '@/Components/ui/card';
import { Button } from '@/Components/ui/button';
import { Input } from '@/Components/ui/input';
import { Badge } from '@/Components/ui/badge';
import {
    MessageSquare,
    Plus,
    Search,
    CheckCircle2,
    Clock,
    Eye,
    MessageCircle,
    Filter
} from 'lucide-react';
import { useState } from 'react';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/Components/ui/select";

interface Topic {
    id: number;
    title: string;
    body: string;
    is_solved: boolean;
    views: number;
    answers_count: number;
    created_at: string;
    user: {
        id: number;
        name: string;
    };
}

interface Props {
    auth: any;
    topics: {
        data: Topic[];
        links: any;
        meta?: any;
    };
    filters: {
        search?: string;
        status?: string;
        sort?: string;
    };
}

export default function ForumIndex({ auth, topics, filters }: Props) {
    const [search, setSearch] = useState(filters.search || '');

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        router.get(route('forum.index'), { ...filters, search }, { preserveState: true });
    };

    const handleFilterChange = (key: string, value: string) => {
        router.get(route('forum.index'), { ...filters, [key]: value }, { preserveState: true });
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        const now = new Date();
        const diff = now.getTime() - date.getTime();
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const days = Math.floor(hours / 24);

        if (hours < 1) return 'Baru saja';
        if (hours < 24) return `${hours} jam yang lalu`;
        if (days < 7) return `${days} hari yang lalu`;
        return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
    };

    return (
        <DashboardLayout user={auth.user}>
            <Head title="Forum Diskusi" />

            <div className="space-y-6">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
                            <MessageSquare className="h-8 w-8 text-primary" />
                            Forum Diskusi
                        </h1>
                        <p className="text-muted-foreground mt-1">
                            Tanyakan pertanyaan dan bantu jawab pertanyaan lainnya
                        </p>
                    </div>
                    <Button asChild>
                        <Link href={route('forum.create')}>
                            <Plus className="h-4 w-4 mr-2" />
                            Ajukan Pertanyaan
                        </Link>
                    </Button>
                </div>

                {/* Filters */}
                <Card>
                    <CardContent className="p-4">
                        <div className="flex flex-col sm:flex-row gap-4">
                            <form onSubmit={handleSearch} className="flex-1">
                                <div className="relative">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                    <Input
                                        placeholder="Cari pertanyaan..."
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                        className="pl-10"
                                    />
                                </div>
                            </form>
                            <div className="flex gap-2">
                                <Select
                                    value={filters.status || 'all'}
                                    onValueChange={(value) => handleFilterChange('status', value)}
                                >
                                    <SelectTrigger className="w-[140px]">
                                        <Filter className="h-4 w-4 mr-2" />
                                        <SelectValue placeholder="Status" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">Semua</SelectItem>
                                        <SelectItem value="solved">Terjawab</SelectItem>
                                        <SelectItem value="unsolved">Belum Terjawab</SelectItem>
                                    </SelectContent>
                                </Select>
                                <Select
                                    value={filters.sort || 'recent'}
                                    onValueChange={(value) => handleFilterChange('sort', value)}
                                >
                                    <SelectTrigger className="w-[140px]">
                                        <SelectValue placeholder="Urutkan" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="recent">Terbaru</SelectItem>
                                        <SelectItem value="popular">Populer</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Topics List */}
                <div className="space-y-4">
                    {topics.data.length === 0 ? (
                        <Card>
                            <CardContent className="py-12 text-center">
                                <MessageSquare className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                                <h3 className="text-lg font-semibold mb-2">Belum ada pertanyaan</h3>
                                <p className="text-muted-foreground mb-4">
                                    Jadilah yang pertama mengajukan pertanyaan!
                                </p>
                                <Button asChild>
                                    <Link href={route('forum.create')}>
                                        <Plus className="h-4 w-4 mr-2" />
                                        Ajukan Pertanyaan
                                    </Link>
                                </Button>
                            </CardContent>
                        </Card>
                    ) : (
                        topics.data.map((topic) => (
                            <Link key={topic.id} href={route('forum.show', topic.id)} className="block">
                                <Card className="hover:shadow-md transition-shadow">
                                    <CardContent className="p-5">
                                        <div className="flex gap-4">
                                            {/* Stats */}
                                            <div className="hidden sm:flex flex-col items-center gap-2 min-w-[80px] text-center">
                                                <div className={`p-2 rounded-lg ${topic.is_solved ? 'bg-green-100 dark:bg-green-900/30' : 'bg-muted'}`}>
                                                    {topic.is_solved ? (
                                                        <CheckCircle2 className="h-6 w-6 text-green-600 dark:text-green-400" />
                                                    ) : (
                                                        <Clock className="h-6 w-6 text-muted-foreground" />
                                                    )}
                                                </div>
                                                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                                                    <MessageCircle className="h-4 w-4" />
                                                    {topic.answers_count}
                                                </div>
                                                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                                                    <Eye className="h-4 w-4" />
                                                    {topic.views}
                                                </div>
                                            </div>

                                            {/* Content */}
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-start gap-2 mb-2">
                                                    <h3 className="font-semibold text-lg hover:text-primary transition-colors line-clamp-2">
                                                        {topic.title}
                                                    </h3>
                                                    {topic.is_solved && (
                                                        <Badge variant="default" className="bg-green-600 shrink-0">
                                                            <CheckCircle2 className="h-3 w-3 mr-1" />
                                                            Terjawab
                                                        </Badge>
                                                    )}
                                                </div>
                                                <p className="text-muted-foreground text-sm line-clamp-2 mb-3">
                                                    {topic.body.substring(0, 150)}...
                                                </p>
                                                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                                    <span>{topic.user.name}</span>
                                                    <span>•</span>
                                                    <span>{formatDate(topic.created_at)}</span>
                                                    <span className="sm:hidden">•</span>
                                                    <span className="sm:hidden flex items-center gap-1">
                                                        <MessageCircle className="h-3 w-3" />
                                                        {topic.answers_count}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </Link>
                        ))
                    )}
                </div>

                {/* Pagination */}
                {topics.links && topics.data.length > 0 && (
                    <div className="flex justify-center gap-2">
                        {topics.links.map((link: any, i: number) => (
                            <Button
                                key={i}
                                variant={link.active ? 'default' : 'outline'}
                                size="sm"
                                disabled={!link.url}
                                onClick={() => link.url && router.get(link.url)}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                            />
                        ))}
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
}
