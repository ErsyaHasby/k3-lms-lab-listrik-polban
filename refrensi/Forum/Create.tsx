import DashboardLayout from '@/Layouts/DashboardLayout';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/Components/ui/card';
import { Button } from '@/Components/ui/button';
import { Input } from '@/Components/ui/input';
import { Label } from '@/Components/ui/label';
import { RichTextEditor } from '@/Components/ui/rich-text-editor';
import { ArrowLeft, MessageSquare, HelpCircle } from 'lucide-react';
import { useEffect } from 'react';
import { toast } from 'sonner';

interface Props {
    auth: any;
}

export default function ForumCreate({ auth }: Props) {
    const { flash } = usePage().props as any;

    const form = useForm({
        title: '',
        body: '',
    });

    // Show toast notification on flash success
    useEffect(() => {
        if (flash?.success) {
            toast.success(flash.success);
        }
    }, [flash?.success]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        form.post(route('forum.store'));
    };

    return (
        <DashboardLayout user={auth.user}>
            <Head title="Ajukan Pertanyaan" />

            <div className="max-w-3xl mx-auto space-y-6">
                {/* Back Button */}
                <Button variant="ghost" asChild>
                    <Link href={route('forum.index')}>
                        <ArrowLeft className="h-4 w-4 mr-2" />
                        Kembali ke Forum
                    </Link>
                </Button>

                {/* Form Card */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <MessageSquare className="h-6 w-6 text-primary" />
                            Ajukan Pertanyaan Baru
                        </CardTitle>
                        <CardDescription>
                            Jelaskan pertanyaanmu dengan detail agar mudah dijawab oleh anggota lain
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="title">Judul Pertanyaan</Label>
                                <Input
                                    id="title"
                                    placeholder="Contoh: Bagaimana cara menggunakan PLC Siemens?"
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
                                    placeholder="Jelaskan pertanyaanmu secara lengkap. Sertakan konteks, apa yang sudah dicoba, dan hasil yang diharapkan..."
                                    minHeight="250px"
                                    error={form.errors.body}
                                />
                            </div>

                            {/* Tips */}
                            <Card className="bg-muted/50">
                                <CardContent className="p-4">
                                    <div className="flex gap-3">
                                        <HelpCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                                        <div>
                                            <h4 className="font-medium mb-2">Tips Bertanya yang Baik</h4>
                                            <ul className="text-sm text-muted-foreground space-y-1">
                                                <li>• Gunakan judul yang spesifik dan deskriptif</li>
                                                <li>• Jelaskan konteks dan latar belakang masalah</li>
                                                <li>• Sebutkan apa yang sudah kamu coba</li>
                                                <li>• Gunakan code block untuk kode atau error message</li>
                                                <li>• Gunakan LaTeX untuk rumus matematika ($formula$)</li>
                                            </ul>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            <div className="flex gap-3">
                                <Button type="submit" disabled={form.processing}>
                                    {form.processing ? 'Mengirim...' : 'Kirim Pertanyaan'}
                                </Button>
                                <Button type="button" variant="outline" asChild>
                                    <Link href={route('forum.index')}>Batal</Link>
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </DashboardLayout>
    );
}
