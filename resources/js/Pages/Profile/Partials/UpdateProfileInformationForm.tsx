import { Link, useForm, usePage } from '@inertiajs/react';
import { FormEventHandler, useRef, useState } from 'react';
import { Button } from '@/Components/ui/button';
import { Input } from '@/Components/ui/input';
import { Label } from '@/Components/ui/label';
import { Check, Upload, User, Camera } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/Components/ui/avatar';

export default function UpdateProfileInformation({
    mustVerifyEmail,
    status,
    className = '',
}: {
    mustVerifyEmail: boolean;
    status?: string;
    className?: string;
}) {
    const user = usePage().props.auth.user;
    const fileInput = useRef<HTMLInputElement>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);

    const { data, setData, post, errors, processing, recentlySuccessful } = useForm({
        name: user.name,
        email: user.email,
        avatar: null as File | null,
        _method: 'PATCH', // For multipart/form-data with PATCH logic
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('profile.update'), {
            forceFormData: true,
            onSuccess: () => {
                setPreviewUrl(null);
            }
        });
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setData('avatar', file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreviewUrl(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <section className={className}>
            <form onSubmit={submit} className="space-y-6">
                {/* Avatar Section */}
                <div className="flex flex-col sm:flex-row items-center gap-6 pb-4 border-b border-border/50">
                    <div className="relative group">
                        <Avatar className="h-24 w-24 border-2 border-primary/20 shadow-inner">
                            <AvatarImage src={previewUrl || user.profile_photo_url} alt={user.name} />
                            <AvatarFallback className="text-2xl font-bold bg-primary/10 text-primary">
                                {user.name.substring(0, 2).toUpperCase()}
                            </AvatarFallback>
                        </Avatar>
                        <button
                            type="button"
                            onClick={() => fileInput.current?.click()}
                            className="absolute inset-0 flex items-center justify-center bg-black/40 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                            <Camera className="h-6 w-6" />
                        </button>
                    </div>
                    <div className="space-y-1 text-center sm:text-left">
                        <h4 className="text-sm font-semibold">Foto Profil</h4>
                        <p className="text-xs text-muted-foreground">PNG, JPG atau GIF. Maks 2MB.</p>
                        <Button 
                            type="button" 
                            variant="outline" 
                            size="sm" 
                            className="mt-2 h-8"
                            onClick={() => fileInput.current?.click()}
                        >
                            <Upload className="mr-2 h-3 w-3" /> Unggah Foto Baru
                        </Button>
                        <input
                            type="file"
                            ref={fileInput}
                            className="hidden"
                            accept="image/*"
                            onChange={handleFileChange}
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="name">Nama Lengkap</Label>
                    <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                            id="name"
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            required
                            className="pl-10"
                            autoComplete="name"
                        />
                    </div>
                    {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
                </div>

                <div className="space-y-2">
                    <Label htmlFor="email">Alamat Email</Label>
                    <Input
                        id="email"
                        type="email"
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        required
                        autoComplete="username"
                    />
                    {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
                </div>

                {mustVerifyEmail && user.email_verified_at === null && (
                    <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 text-sm">
                        <p>
                            Email Anda belum diverifikasi.{' '}
                            <Link
                                href={route('verification.send')}
                                method="post"
                                as="button"
                                className="underline hover:no-underline font-medium"
                            >
                                Klik di sini untuk mengirim ulang email verifikasi.
                            </Link>
                        </p>
                        {status === 'verification-link-sent' && (
                            <p className="mt-2 font-medium text-green-600 dark:text-green-400">
                                Link verifikasi baru telah dikirim ke email Anda.
                            </p>
                        )}
                    </div>
                )}

                <div className="flex items-center gap-4">
                    <Button type="submit" disabled={processing} className="min-w-[100px]">
                        {processing ? 'Menyimpan...' : 'Simpan Perubahan'}
                    </Button>

                    {recentlySuccessful && (
                        <span className="flex items-center gap-1.5 text-sm text-green-600 dark:text-green-400">
                            <Check className="h-4 w-4" />
                            Berhasil disimpan
                        </span>
                    )}
                </div>
            </form>
        </section>
    );
}
