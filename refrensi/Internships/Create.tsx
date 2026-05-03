import DashboardLayout from '@/Layouts/DashboardLayout';
import { Head, useForm, Link, usePage } from '@inertiajs/react';
import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import { Label } from "@/Components/ui/label";
import { Textarea } from "@/Components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/Components/ui/card";
import { ArrowLeft, Loader2 } from "lucide-react";

export default function Create() {
    const { auth } = usePage().props as any;
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        sector: '',
        location: '',
        contact: '',
        description: '',
        benefits: '',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('internships.store'));
    };

    return (
        <DashboardLayout user={auth.user}>
            <Head title="Ajukan Tempat Magang" />

            <div className="container mx-auto px-4 py-8 max-w-2xl">
                <Link href={route('internships.index')} className="flex items-center text-sm text-muted-foreground hover:text-primary mb-6 transition-colors">
                    <ArrowLeft className="w-4 h-4 mr-1" />
                    Kembali ke Database Magang
                </Link>

                <Card>
                    <CardHeader>
                        <CardTitle>Ajukan Tempat Magang Baru</CardTitle>
                        <CardDescription>
                            Bagikan informasi tempat magangmu untuk membantu teman-teman dan adik tingkat. Data akan diverifikasi admin sebelum ditayangkan.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={submit} className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="name">Nama PT / Instansi</Label>
                                <Input
                                    id="name"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    placeholder="Contoh: PT PLN (Persero) ULP Bandung"
                                    required
                                />
                                {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="sector">Bidang Perusahaan</Label>
                                    <Input
                                        id="sector"
                                        value={data.sector}
                                        onChange={(e) => setData('sector', e.target.value)}
                                        placeholder="Contoh: Pembangkitan, Otomasi"
                                        required
                                    />
                                    {errors.sector && <p className="text-sm text-red-500">{errors.sector}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="location">Lokasi</Label>
                                    <Input
                                        id="location"
                                        value={data.location}
                                        onChange={(e) => setData('location', e.target.value)}
                                        placeholder="Contoh: Bandung, Jakarta"
                                        required
                                    />
                                    {errors.location && <p className="text-sm text-red-500">{errors.location}</p>}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="contact">Kontak (Email / No. HP)</Label>
                                <Input
                                    id="contact"
                                    value={data.contact}
                                    onChange={(e) => setData('contact', e.target.value)}
                                    placeholder="Contoh: hrd@pln.co.id"
                                />
                                {errors.contact && <p className="text-sm text-red-500">{errors.contact}</p>}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="description">Keterangan / Persyaratan</Label>
                                <Textarea
                                    id="description"
                                    value={data.description}
                                    onChange={(e) => setData('description', e.target.value)}
                                    placeholder="Jelaskan deskripsi pekerjaan, syarat IPK, jurusan, dsb."
                                    className="h-32"
                                />
                                {errors.description && <p className="text-sm text-red-500">{errors.description}</p>}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="benefits">Benefit / Fasilitas</Label>
                                <Textarea
                                    id="benefits"
                                    value={data.benefits}
                                    onChange={(e) => setData('benefits', e.target.value)}
                                    placeholder="Contoh: Uang saku, Makan siang, Sertifikat"
                                />
                                {errors.benefits && <p className="text-sm text-red-500">{errors.benefits}</p>}
                            </div>

                            <div className="flex justify-end pt-4">
                                <Button type="submit" disabled={processing}>
                                    {processing && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                    Kirim Pengajuan
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </DashboardLayout>
    );
}
