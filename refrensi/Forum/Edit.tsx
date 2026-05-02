import DashboardLayout from '@/Layouts/DashboardLayout';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/Components/ui/card';
import { Button } from '@/Components/ui/button';
import { Input } from '@/Components/ui/input';
import { Label } from '@/Components/ui/label';
import { RichTextEditor } from '@/Components/ui/rich-text-editor';
import { ArrowLeft, Edit } from 'lucide-react';
import { useEffect } from 'react';
import { toast } from 'sonner';

interface Topic {
    id: number;
    title: string;
    body: string;
}

interface Props {
    auth: any;
    topic: Topic;
}

export default function ForumEdit({ auth, topic }: Props) {
    const { flash } = usePage().props as any;

    const form = useForm({
        title: topic.title,
        body: topic.body,
    });

    useEffect(() => {
        if (flash?.success) {
            toast.success(flash.success);
        }
    }, [flash?.success]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        form.put(route('forum.update', topic.id));
    };

    return (
        <DashboardLayout user={auth.user}>
            <Head title="Edit Pertanyaan" />

            <div className="max-w-3xl mx-auto space-y-6">
                {/* Back Button */}
                <Button variant="ghost" asChild>
                    <Link href={route('forum.show', topic.id)}>
                        <ArrowLeft className="h-4 w-4 mr-2" />
                        Kembali ke Pertanyaan
                    </Link>
                </Button>

                {/* Form Card */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Edit className="h-6 w-6 text-primary" />
                            Edit Pertanyaan
                        </CardTitle>
                        <CardDescription>
                            Perbarui pertanyaanmu untuk mendapatkan jawaban yang lebih baik
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="title">Judul Pertanyaan</Label>
                                <Input
                                    id="title"
                                    value={form.data.title}
                                    onChange={(e) => form.setData('title', e.target.value)}
                                />
                                {form.errors.title && (
                                    <p className="text-sm text-destructive">{form.errors.title}</p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label>Detail Pertanyaan</Label>
                                <RichTextEditor
                                    value={form.data.body}
                                    onChange={(value) => form.setData('body', value)}
                                    minHeight="250px"
                                    error={form.errors.body}
                                />
                            </div>

                            <div className="flex gap-3">
                                <Button type="submit" disabled={form.processing}>
                                    {form.processing ? 'Menyimpan...' : 'Simpan Perubahan'}
                                </Button>
                                <Button type="button" variant="outline" asChild>
                                    <Link href={route('forum.show', topic.id)}>Batal</Link>
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </DashboardLayout>
    );
}
