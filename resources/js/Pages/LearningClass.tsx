import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, usePage, router } from '@inertiajs/react';
import { useState } from 'react';
import {
    BookOpen,
    Video,
    FileText,
    ExternalLink,
    Plus,
    Trash2,
    Download,
    Search,
} from 'lucide-react';
import { Button } from '@/Components/ui/button';
import { Input } from '@/Components/ui/input';
import { Textarea } from '@/Components/ui/textarea';
import InputError from '@/Components/InputError';

interface Material {
    id: number;
    title: string;
    description?: string;
    type: 'document' | 'video' | 'link';
    file_path?: string;
    video_url?: string;
    external_url?: string;
    user_id?: number;
    course?: { id: number; name: string; lab?: { name: string } };
    author?: { id: number; name: string; role: string };
    created_at: string;
}

interface Course {
    id: number;
    name: string;
    lab?: { name: string };
}

export default function LearningClass({
    materials = [],
    courses = [],
}: {
    materials: Material[];
    courses: Course[];
}) {
    const { auth, flash } = usePage<any>().props;
    const user = auth?.user;
    const canManage = user?.role === 'lecturer' || user?.role === 'admin';

    const [search, setSearch] = useState('');
    const [courseFilter, setCourseFilter] = useState('all');
    const [showForm, setShowForm] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm<{
        course_id: string;
        title: string;
        description: string;
        type: 'document' | 'video' | 'link';
        file: File | null;
        video_url: string;
        external_url: string;
    }>({
        course_id: '',
        title: '',
        description: '',
        type: 'document',
        file: null,
        video_url: '',
        external_url: '',
    });

    const filtered = materials.filter((m) => {
        const matchSearch =
            m.title.toLowerCase().includes(search.toLowerCase()) ||
            (m.description || '').toLowerCase().includes(search.toLowerCase());
        const matchCourse =
            courseFilter === 'all' || String(m.course?.id || '') === courseFilter;
        return matchSearch && matchCourse;
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('kelas-pembelajaran.store'), {
            forceFormData: true,
            onSuccess: () => {
                reset();
                setShowForm(false);
            },
        });
    };

    const handleDelete = (id: number) => {
        if (!confirm('Hapus materi pembelajaran ini?')) return;
        router.delete(route('kelas-pembelajaran.destroy', id));
    };

    return (
        <AuthenticatedLayout
            header={
                <div>
                    <h1 className="font-heading text-lg font-bold text-zinc-950">Kelas Pembelajaran</h1>
                    <p className="text-xs text-zinc-500">
                        Materi praktikum dan penjelasan K3 dari dosen pengampu
                    </p>
                </div>
            }
        >
            <Head title="Kelas Pembelajaran" />

            <div className="space-y-6">
                {flash?.status && (
                    <div className="rounded-lg border border-green-200 bg-[#F0FDF4] p-3 text-sm font-medium text-green-800">
                        {flash.status}
                    </div>
                )}

                {/* Toolbar */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-white p-4">
                    <div className="flex flex-1 flex-col sm:flex-row gap-3">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" aria-hidden="true" />
                            <Input
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Cari judul materi atau topik..."
                                className="pl-9 min-h-[44px] border-zinc-300"
                            />
                        </div>
                        <select
                            aria-label="Filter mata kuliah"
                            value={courseFilter}
                            onChange={(e) => setCourseFilter(e.target.value)}
                            className="min-h-[44px] rounded-md border border-zinc-300 bg-white px-3 text-sm text-zinc-800"
                        >
                            <option value="all">Semua Mata Kuliah</option>
                            {courses.map((c) => (
                                <option key={c.id} value={String(c.id)}>
                                    {c.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    {canManage && (
                        <Button
                            type="button"
                            onClick={() => setShowForm(!showForm)}
                            className="min-h-[44px] bg-red-600 hover:bg-red-700 text-white font-semibold gap-2"
                        >
                            <Plus className="h-4 w-4" aria-hidden="true" />
                            {showForm ? 'Tutup Form' : 'Tambah Materi'}
                        </Button>
                    )}
                </div>

                {/* Add Material Form (Lecturer / Admin) */}
                {canManage && showForm && (
                    <form
                        onSubmit={handleSubmit}
                        className="rounded-xl border border-zinc-200 bg-white p-6 space-y-4"
                    >
                        <h2 className="font-heading text-lg font-bold text-zinc-950">
                            Tambah Materi Pembelajaran Baru
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="mat-title" className="block text-sm font-medium text-zinc-800 mb-1">
                                    Judul Materi
                                </label>
                                <Input
                                    id="mat-title"
                                    value={data.title}
                                    onChange={(e) => setData('title', e.target.value)}
                                    placeholder="Contoh: Modul 1 - Pengukuran Tegangan Tinggi"
                                    required
                                    className="min-h-[44px]"
                                />
                                <InputError message={errors.title} className="mt-1" />
                            </div>

                            <div>
                                <label htmlFor="mat-course" className="block text-sm font-medium text-zinc-800 mb-1">
                                    Mata Kuliah
                                </label>
                                <select
                                    id="mat-course"
                                    value={data.course_id}
                                    onChange={(e) => setData('course_id', e.target.value)}
                                    className="min-h-[44px] w-full rounded-md border border-zinc-300 bg-white px-3 text-sm"
                                >
                                    <option value="">Umum / Semua Mata Kuliah</option>
                                    {courses.map((c) => (
                                        <option key={c.id} value={String(c.id)}>
                                            {c.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div>
                            <label htmlFor="mat-desc" className="block text-sm font-medium text-zinc-800 mb-1">
                                Ringkasan Materi
                            </label>
                            <Textarea
                                id="mat-desc"
                                value={data.description}
                                onChange={(e) => setData('description', e.target.value)}
                                rows={3}
                                placeholder="Penjelasan singkat isi materi..."
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="mat-type" className="block text-sm font-medium text-zinc-800 mb-1">
                                    Jenis Materi
                                </label>
                                <select
                                    id="mat-type"
                                    value={data.type}
                                    onChange={(e) => setData('type', e.target.value as any)}
                                    className="min-h-[44px] w-full rounded-md border border-zinc-300 bg-white px-3 text-sm"
                                >
                                    <option value="document">Dokumen (PDF / PPT / DOC)</option>
                                    <option value="video">Video Pembelajaran (YouTube URL)</option>
                                    <option value="link">Tautan Referensi Eksternal</option>
                                </select>
                            </div>

                            {data.type === 'document' && (
                                <div>
                                    <label htmlFor="mat-file" className="block text-sm font-medium text-zinc-800 mb-1">
                                        Unggah Berkas (Maks. 10 MB)
                                    </label>
                                    <Input
                                        id="mat-file"
                                        type="file"
                                        accept=".pdf,.ppt,.pptx,.doc,.docx"
                                        onChange={(e) => setData('file', e.target.files?.[0] || null)}
                                        className="min-h-[44px] pt-2"
                                    />
                                    <InputError message={errors.file} className="mt-1" />
                                </div>
                            )}

                            {data.type === 'video' && (
                                <div>
                                    <label htmlFor="mat-video" className="block text-sm font-medium text-zinc-800 mb-1">
                                        URL Video (Embed / YouTube)
                                    </label>
                                    <Input
                                        id="mat-video"
                                        type="url"
                                        value={data.video_url}
                                        onChange={(e) => setData('video_url', e.target.value)}
                                        placeholder="https://www.youtube.com/watch?v=..."
                                        className="min-h-[44px]"
                                    />
                                    <InputError message={errors.video_url} className="mt-1" />
                                </div>
                            )}

                            {data.type === 'link' && (
                                <div>
                                    <label htmlFor="mat-link" className="block text-sm font-medium text-zinc-800 mb-1">
                                        URL Referensi
                                    </label>
                                    <Input
                                        id="mat-link"
                                        type="url"
                                        value={data.external_url}
                                        onChange={(e) => setData('external_url', e.target.value)}
                                        placeholder="https://..."
                                        className="min-h-[44px]"
                                    />
                                    <InputError message={errors.external_url} className="mt-1" />
                                </div>
                            )}
                        </div>

                        <div className="flex justify-end">
                            <Button
                                type="submit"
                                disabled={processing}
                                className="min-h-[44px] bg-red-600 hover:bg-red-700 text-white font-semibold px-6"
                            >
                                {processing ? 'Menyimpan...' : 'Publikasikan Materi'}
                            </Button>
                        </div>
                    </form>
                )}

                {/* Materials Grid */}
                {filtered.length === 0 ? (
                    <div className="rounded-xl border border-zinc-200 bg-white p-10 text-center">
                        <BookOpen className="mx-auto h-8 w-8 text-zinc-400 mb-2" aria-hidden="true" />
                        <p className="font-heading text-base font-semibold text-zinc-900">
                            Belum ada materi pembelajaran
                        </p>
                        <p className="mt-1 text-sm text-zinc-500">
                            Materi yang diunggah dosen atau admin akan tampil di halaman ini.
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                        {filtered.map((item) => (
                            <article
                                key={item.id}
                                className="rounded-xl border border-zinc-200 bg-white p-5 flex flex-col justify-between gap-4 hover:border-red-300 transition-colors"
                            >
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between gap-2">
                                        <span className="inline-flex items-center gap-1.5 rounded-md bg-red-50 border border-red-200/70 px-2.5 py-0.5 text-xs font-semibold text-red-700">
                                            {item.type === 'video' ? (
                                                <Video className="h-3.5 w-3.5" aria-hidden="true" />
                                            ) : item.type === 'link' ? (
                                                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                                            ) : (
                                                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                                            )}
                                            {item.type === 'video'
                                                ? 'Video'
                                                : item.type === 'link'
                                                ? 'Tautan'
                                                : 'Dokumen'}
                                        </span>

                                        {(user?.role === 'admin' || item.user_id === user?.id) && (
                                            <button
                                                type="button"
                                                onClick={() => handleDelete(item.id)}
                                                aria-label={`Hapus materi ${item.title}`}
                                                className="flex h-8 w-8 items-center justify-center rounded-md text-zinc-400 hover:bg-red-50 hover:text-red-700"
                                            >
                                                <Trash2 className="h-4 w-4" aria-hidden="true" />
                                            </button>
                                        )}
                                    </div>

                                    <div>
                                        <h2 className="font-heading text-base font-bold text-zinc-950 leading-snug">
                                            {item.title}
                                        </h2>
                                        {item.course?.name && (
                                            <p className="mt-1 text-xs font-medium text-zinc-500">
                                                {item.course.name}
                                            </p>
                                        )}
                                        {item.description && (
                                            <p className="mt-2 text-sm text-zinc-600 line-clamp-3">
                                                {item.description}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                <div className="border-t border-zinc-100 pt-3 flex items-center justify-between gap-2">
                                    <span className="text-xs text-zinc-500 truncate">
                                        Oleh: {item.author?.name || 'Dosen / Admin'}
                                    </span>

                                    {item.file_path && (
                                        <a
                                            href={`/storage/${item.file_path}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 hover:text-red-800"
                                        >
                                            <Download className="h-3.5 w-3.5" aria-hidden="true" />
                                            Unduh
                                        </a>
                                    )}
                                    {item.video_url && (
                                        <a
                                            href={item.video_url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 hover:text-red-800"
                                        >
                                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                                            Tonton
                                        </a>
                                    )}
                                    {item.external_url && (
                                        <a
                                            href={item.external_url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 hover:text-red-800"
                                        >
                                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                                            Buka
                                        </a>
                                    )}
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </div>
        </AuthenticatedLayout>
    );
}
