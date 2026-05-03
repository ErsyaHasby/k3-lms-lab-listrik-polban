import DashboardLayout from '@/Layouts/DashboardLayout';
import { Head, useForm } from '@inertiajs/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/Components/ui/card';
import { Button } from '@/Components/ui/button';
import { Label } from '@/Components/ui/label';
import { Textarea } from '@/Components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/Components/ui/select';
import { Flag, Send, CheckCircle } from 'lucide-react';
import { FormEventHandler, useState } from 'react';

const reportReasons = [
    { value: 'bug', label: 'Bug / Error Sistem' },
    { value: 'feature_request', label: 'Permintaan Fitur Baru' },
    { value: 'ui_issue', label: 'Masalah Tampilan / UI' },
    { value: 'performance', label: 'Performa Lambat' },
    { value: 'data_issue', label: 'Data Tidak Akurat' },
    { value: 'accessibility', label: 'Aksesibilitas' },
    { value: 'other', label: 'Lainnya' },
];

export default function Create({ auth }: { auth: any }) {
    const [isSubmitted, setIsSubmitted] = useState(false);
    const { data, setData, post, processing, errors, reset } = useForm({
        reason: '',
        description: '',
        reportable_type: 'general',
        reportable_id: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post('/api/report', {
            onSuccess: () => {
                setIsSubmitted(true);
                reset();
            },
        });
    };

    if (isSubmitted) {
        return (
            <DashboardLayout user={auth.user}>
                <Head title="Laporan Terkirim" />
                <div className="flex items-center justify-center min-h-[60vh]">
                    <Card className="max-w-md text-center">
                        <CardContent className="pt-6">
                            <div className="mx-auto w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mb-4">
                                <CheckCircle className="h-8 w-8 text-green-500" />
                            </div>
                            <h2 className="text-xl font-bold mb-2">Terima Kasih!</h2>
                            <p className="text-muted-foreground mb-4">
                                Laporan Anda telah berhasil dikirim. Kami akan meninjau dan menindaklanjuti laporan Anda secepatnya.
                            </p>
                            <Button onClick={() => setIsSubmitted(false)} variant="outline">
                                Kirim Laporan Lain
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </DashboardLayout>
        );
    }

    return (
        <DashboardLayout user={auth.user}>
            <Head title="Laporkan Masalah" />

            <div className="max-w-2xl mx-auto space-y-6">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Laporkan Masalah</h1>
                    <p className="text-muted-foreground">
                        Bantu kami meningkatkan BeFaraday dengan melaporkan masalah atau memberikan saran.
                    </p>
                </div>

                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-3">
                            <div className="p-2 rounded-lg bg-primary/10">
                                <Flag className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                                <CardTitle className="text-lg">Form Laporan</CardTitle>
                                <CardDescription>
                                    Jelaskan masalah yang Anda alami dengan detail
                                </CardDescription>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={submit} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="reason">Jenis Laporan</Label>
                                <Select
                                    value={data.reason}
                                    onValueChange={(value) => setData('reason', value)}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Pilih jenis laporan" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {reportReasons.map((reason) => (
                                            <SelectItem key={reason.value} value={reason.value}>
                                                {reason.label}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                {errors.reason && (
                                    <p className="text-sm text-destructive">{errors.reason}</p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="description">Deskripsi</Label>
                                <Textarea
                                    id="description"
                                    value={data.description}
                                    onChange={(e) => setData('description', e.target.value)}
                                    placeholder="Jelaskan masalah atau saran Anda dengan detail. Sertakan langkah-langkah untuk mereproduksi masalah jika ada..."
                                    rows={6}
                                    className="resize-none"
                                />
                                {errors.description && (
                                    <p className="text-sm text-destructive">{errors.description}</p>
                                )}
                            </div>

                            <div className="bg-muted/50 rounded-lg p-4 text-sm text-muted-foreground">
                                <p className="font-medium mb-1">Tips untuk laporan yang baik:</p>
                                <ul className="list-disc list-inside space-y-1">
                                    <li>Jelaskan apa yang Anda harapkan vs apa yang terjadi</li>
                                    <li>Sertakan langkah-langkah untuk mereproduksi masalah</li>
                                    <li>Sebutkan browser dan perangkat yang digunakan</li>
                                    <li>Lampirkan screenshot jika memungkinkan</li>
                                </ul>
                            </div>

                            <Button
                                type="submit"
                                disabled={processing || !data.reason || !data.description}
                                className="w-full"
                            >
                                {processing ? (
                                    <>
                                        <span className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                                        Mengirim...
                                    </>
                                ) : (
                                    <>
                                        <Send className="h-4 w-4 mr-2" />
                                        Kirim Laporan
                                    </>
                                )}
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </DashboardLayout>
    );
}
