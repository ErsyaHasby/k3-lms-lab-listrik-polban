import DashboardLayout from '@/Layouts/DashboardLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { Button } from '@/Components/ui/button';
import { Input } from '@/Components/ui/input';
import { Label } from '@/Components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/Components/ui/card";
import { ChevronLeft } from 'lucide-react';
import RichTextEditor from '@/Components/Editor/RichTextEditor';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/Components/ui/select";
import { Switch } from "@/Components/ui/switch";

interface Category {
    id: number;
    nama: string;
}

interface Props {
    auth: any;
    categories: Category[];
}

export default function Create({ auth, categories }: Props) {
    const { data, setData, post, processing, errors } = useForm({
        title: '',
        article_category_id: '',
        content: '',
        featured_image: null as File | null,
        is_published: true,
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('dashboard.articles.store'));
    };

    return (
        <DashboardLayout user={auth.user}>
            <Head title="Buat Artikel Baru" />

            <div className="space-y-6 max-w-4xl mx-auto">
                <div className="flex items-center gap-4">
                    <Button variant="outline" size="icon" asChild>
                        <Link href={route('dashboard.articles.index')}>
                            <ChevronLeft className="h-4 w-4" />
                        </Link>
                    </Button>
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Buat Artikel Baru</h1>
                        <p className="text-muted-foreground">
                            Bagikan pengetahuanmu kepada komunitas.
                        </p>
                    </div>
                </div>

                <form onSubmit={submit} className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Detail Artikel</CardTitle>
                            <CardDescription>Isi informasi dasar artikel kamu.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="title">Judul Artikel</Label>
                                <Input
                                    id="title"
                                    value={data.title}
                                    onChange={(e) => setData('title', e.target.value)}
                                    placeholder="Contoh: Cara Membuat Robot Sederhana"
                                    required
                                />
                                {errors.title && <p className="text-red-500 text-sm">{errors.title}</p>}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="category">Kategori</Label>
                                <Select
                                    onValueChange={(value) => setData('article_category_id', value)}
                                    defaultValue={data.article_category_id}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Pilih kategori" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {categories.map((category) => (
                                            <SelectItem key={category.id} value={category.id.toString()}>
                                                {category.nama}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                {errors.article_category_id && <p className="text-red-500 text-sm">{errors.article_category_id}</p>}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="featured_image">Gambar Sampul (Opsional)</Label>
                                <Input
                                    id="featured_image"
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => setData('featured_image', e.target.files ? e.target.files[0] : null)}
                                />
                                <p className="text-xs text-muted-foreground">Format: JPG, PNG, WEBP. Maks 2MB.</p>
                                {errors.featured_image && <p className="text-red-500 text-sm">{errors.featured_image}</p>}
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Konten Artikel</CardTitle>
                            <CardDescription>
                                Tulis konten artikel di sini. Gunakan toolbar untuk memformat teks, menambahkan gambar, atau kode.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <RichTextEditor
                                    content={data.content}
                                    onChange={(content) => setData('content', content)}
                                />
                                {errors.content && <p className="text-red-500 text-sm">{errors.content}</p>}
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="pt-6">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <Switch
                                        id="is_published"
                                        checked={data.is_published}
                                        onCheckedChange={(checked) => setData('is_published', checked)}
                                    />
                                    <Label htmlFor="is_published">Publikasikan Langsung?</Label>
                                </div>
                                <div className="flex gap-3">
                                    <Button variant="outline" asChild>
                                        <Link href={route('dashboard.articles.index')}>Batal</Link>
                                    </Button>
                                    <Button type="submit" disabled={processing}>
                                        {processing ? 'Menyimpan...' : 'Simpan Artikel'}
                                    </Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </form>
            </div>
        </DashboardLayout>
    );
}
