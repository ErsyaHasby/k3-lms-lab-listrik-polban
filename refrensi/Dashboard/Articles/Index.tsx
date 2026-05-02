import DashboardLayout from '@/Layouts/DashboardLayout';
import { Head, Link, router } from '@inertiajs/react';
import { Button } from '@/Components/ui/button';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/Components/ui/table";
import { Badge } from '@/Components/ui/badge';
import { Plus, Pencil, Trash2, MoreHorizontal, Eye } from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/Components/ui/dropdown-menu";
import { format } from 'date-fns';
import { id } from 'date-fns/locale';

interface Article {
    id: number;
    title: string;
    slug: string;
    is_published: boolean;
    created_at: string;
    views: number;
    category: {
        id: number;
        nama: string;
    };
}

interface Props {
    auth: any;
    articles: {
        data: Article[];
        links: any[];
        from: number;
        to: number;
        total: number;
    };
}

export default function Index({ auth, articles }: Props) {
    const handleDelete = (id: number) => {
        if (confirm('Apakah Anda yakin ingin menghapus artikel ini?')) {
            router.delete(route('dashboard.articles.destroy', id));
        }
    };

    return (
        <DashboardLayout user={auth.user}>
            <Head title="Artikel Saya" />

            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Artikel Saya</h1>
                        <p className="text-muted-foreground">
                            Kelola artikel yang telah Anda buat.
                        </p>
                    </div>
                    <Button asChild>
                        <Link href={route('dashboard.articles.create')}>
                            <Plus className="mr-2 h-4 w-4" />
                            Buat Artikel Baru
                        </Link>
                    </Button>
                </div>

                <div className="rounded-md border bg-card">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Judul</TableHead>
                                <TableHead>Kategori</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Tanggal Dibuat</TableHead>
                                <TableHead className="text-right">Dilihat</TableHead>
                                <TableHead className="w-[70px]"></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {articles.data.length > 0 ? (
                                articles.data.map((article) => (
                                    <TableRow key={article.id}>
                                        <TableCell className="font-medium">
                                            <div className="flex flex-col">
                                                <span className="truncate max-w-[300px]">{article.title}</span>
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <Badge variant="outline">{article.category.nama}</Badge>
                                        </TableCell>
                                        <TableCell>
                                            <Badge variant={article.is_published ? 'default' : 'secondary'}>
                                                {article.is_published ? 'Published' : 'Draft'}
                                            </Badge>
                                        </TableCell>
                                        <TableCell>
                                            {format(new Date(article.created_at), 'dd MMM yyyy', { locale: id })}
                                        </TableCell>
                                        <TableCell className="text-right">
                                            {article.views}
                                        </TableCell>
                                        <TableCell>
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button variant="ghost" className="h-8 w-8 p-0">
                                                        <span className="sr-only">Open menu</span>
                                                        <MoreHorizontal className="h-4 w-4" />
                                                    </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent align="end">
                                                    <DropdownMenuLabel>Aksi</DropdownMenuLabel>
                                                    <DropdownMenuItem asChild>
                                                        <Link href={route('articles.show', article.slug)} target="_blank">
                                                            <Eye className="mr-2 h-4 w-4" />
                                                            Lihat
                                                        </Link>
                                                    </DropdownMenuItem>
                                                    <DropdownMenuItem asChild>
                                                        <Link href={route('dashboard.articles.edit', article.id)}>
                                                            <Pencil className="mr-2 h-4 w-4" />
                                                            Edit
                                                        </Link>
                                                    </DropdownMenuItem>
                                                    <DropdownMenuSeparator />
                                                    <DropdownMenuItem
                                                        className="text-red-600 focus:text-red-600"
                                                        onClick={() => handleDelete(article.id)}
                                                    >
                                                        <Trash2 className="mr-2 h-4 w-4" />
                                                        Hapus
                                                    </DropdownMenuItem>
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={6} className="h-24 text-center">
                                        Belum ada artikel. Mulai menulis sekarang!
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </div>

                {/* Pagination if needed */}
            </div>
        </DashboardLayout>
    );
}
