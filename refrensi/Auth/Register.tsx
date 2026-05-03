import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm, router } from '@inertiajs/react';
import { FormEventHandler, useState } from 'react';
import { Button } from '@/Components/ui/button';
import { Input } from '@/Components/ui/input';
import { Label } from '@/Components/ui/label';
import { Card } from '@/Components/ui/card';
import { User, GraduationCap, Briefcase, Users, ArrowRight, ArrowLeft, Loader2, Mail, Lock, Phone, Hash, Eye, EyeOff } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/Components/ui/dialog";

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        phone: '',
        role: '',
        identity_number: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const [step, setStep] = useState(1);
    const [showOtherModal, setShowOtherModal] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('register'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    const handleRoleSelect = (role: string) => {
        if (role === 'other') {
            setShowOtherModal(true);
        } else {
            setData('role', role);
            setStep(2);
        }
    };

    const nextStep = () => setStep(step + 1);
    const prevStep = () => { if (step > 1) setStep(step - 1); };

    const handleOtherRedirect = () => {
        setShowOtherModal(false);
        router.visit('/');
    };

    // Step indicators
    const StepIndicator = () => (
        <div className="flex justify-center gap-2 mb-6">
            {[1, 2, 3].map((s) => (
                <div
                    key={s}
                    className={`h-2 rounded-full transition-all ${s === step ? 'w-8 bg-primary' : s < step ? 'w-2 bg-primary/50' : 'w-2 bg-gray-300 dark:bg-gray-600'
                        }`}
                />
            ))}
        </div>
    );

    const renderRoleSelection = () => (
        <div className="space-y-4">
            <div className="text-center mb-6">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Daftar Akun</h1>
                <p className="text-gray-500 dark:text-gray-400 mt-1">Pilih peran Anda untuk melanjutkan</p>
            </div>
            <StepIndicator />
            <div className="grid grid-cols-1 gap-3">
                <RoleCard
                    icon={GraduationCap}
                    title="Mahasiswa"
                    description="Mahasiswa aktif dengan NIM"
                    onClick={() => handleRoleSelect('student')}
                />
                <RoleCard
                    icon={Briefcase}
                    title="Dosen"
                    description="Pengajar / Staff dengan NIP"
                    onClick={() => handleRoleSelect('lecturer')}
                />
                <RoleCard
                    icon={User}
                    title="Alumni"
                    description="Lulusan Universitas"
                    onClick={() => handleRoleSelect('alumni')}
                />
                <RoleCard
                    icon={Users}
                    title="Lainnya"
                    description="Masyarakat Umum / Tamu"
                    onClick={() => handleRoleSelect('other')}
                />
            </div>
            <p className="text-center text-sm text-gray-600 dark:text-gray-400 mt-4">
                Sudah punya akun?{' '}
                <Link href={route('login')} className="text-primary hover:text-primary/80 font-medium">
                    Masuk
                </Link>
            </p>
        </div>
    );

    const renderIdentityForm = () => (
        <div className="space-y-4">
            <div className="text-center mb-6">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Data Diri</h1>
                <p className="text-gray-500 dark:text-gray-400 mt-1">Lengkapi informasi pribadi Anda</p>
            </div>
            <StepIndicator />

            <div className="space-y-2">
                <Label htmlFor="name" className="text-gray-700 dark:text-gray-300">Nama Lengkap</Label>
                <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                        id="name"
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                        className="pl-10"
                        placeholder="Masukkan nama lengkap"
                        autoFocus
                        required
                    />
                </div>
                {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
            </div>

            <div className="space-y-2">
                <Label htmlFor="phone" className="text-gray-700 dark:text-gray-300">Nomor WhatsApp</Label>
                <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                        id="phone"
                        value={data.phone}
                        onChange={(e) => setData('phone', e.target.value)}
                        className="pl-10"
                        placeholder="08xxxxxxxxxx"
                        required
                    />
                </div>
                {errors.phone && <p className="text-sm text-red-500">{errors.phone}</p>}
            </div>

            {(data.role === 'student' || data.role === 'lecturer') && (
                <div className="space-y-2">
                    <Label htmlFor="identity_number" className="text-gray-700 dark:text-gray-300">
                        {data.role === 'student' ? 'NIM' : 'NIP'}
                    </Label>
                    <div className="relative">
                        <Hash className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                            id="identity_number"
                            value={data.identity_number}
                            onChange={(e) => setData('identity_number', e.target.value)}
                            className="pl-10"
                            placeholder={`Masukkan ${data.role === 'student' ? 'NIM' : 'NIP'}`}
                            required
                        />
                    </div>
                    {errors.identity_number && <p className="text-sm text-red-500">{errors.identity_number}</p>}
                </div>
            )}

            <div className="flex justify-between pt-4">
                <Button type="button" variant="outline" onClick={prevStep}>
                    <ArrowLeft className="w-4 h-4 mr-2" /> Kembali
                </Button>
                <Button type="button" onClick={nextStep} disabled={!data.name || !data.phone}>
                    Lanjut <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
            </div>
        </div>
    );

    const renderAccountForm = () => (
        <div className="space-y-4">
            <div className="text-center mb-6">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Buat Akun</h1>
                <p className="text-gray-500 dark:text-gray-400 mt-1">Tentukan email dan password</p>
            </div>
            <StepIndicator />

            <div className="space-y-2">
                <Label htmlFor="email" className="text-gray-700 dark:text-gray-300">Email</Label>
                <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                        id="email"
                        type="email"
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        className="pl-10"
                        placeholder="nama@email.com"
                        required
                    />
                </div>
                {errors.email && <p className="text-sm text-red-500">{errors.email}</p>}
            </div>

            <div className="space-y-2">
                <Label htmlFor="password" className="text-gray-700 dark:text-gray-300">Password</Label>
                <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                        id="password"
                        type={showPassword ? 'text' : 'password'}
                        value={data.password}
                        onChange={(e) => setData('password', e.target.value)}
                        className="pl-10 pr-10"
                        placeholder="Minimum 8 karakter"
                        required
                    />
                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                    >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                </div>
                {errors.password && <p className="text-sm text-red-500">{errors.password}</p>}
            </div>

            <div className="space-y-2">
                <Label htmlFor="password_confirmation" className="text-gray-700 dark:text-gray-300">Konfirmasi Password</Label>
                <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                        id="password_confirmation"
                        type="password"
                        value={data.password_confirmation}
                        onChange={(e) => setData('password_confirmation', e.target.value)}
                        className="pl-10"
                        placeholder="Ulangi password"
                        required
                    />
                </div>
                {errors.password_confirmation && <p className="text-sm text-red-500">{errors.password_confirmation}</p>}
            </div>

            <p className="text-xs text-gray-500 dark:text-gray-400">
                *Permintaan registrasi akan diverifikasi oleh Admin sebelum akun aktif.
            </p>

            <div className="flex justify-between pt-4">
                <Button type="button" variant="outline" onClick={prevStep}>
                    <ArrowLeft className="w-4 h-4 mr-2" /> Kembali
                </Button>
                <Button type="submit" disabled={processing}>
                    {processing && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                    Daftar Sekarang
                </Button>
            </div>
        </div>
    );

    return (
        <GuestLayout>
            <Head title="Daftar" />

            <form onSubmit={submit}>
                {step === 1 && renderRoleSelection()}
                {step === 2 && renderIdentityForm()}
                {step === 3 && renderAccountForm()}
            </form>

            <Dialog open={showOtherModal} onOpenChange={setShowOtherModal}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Registrasi Belum Tersedia</DialogTitle>
                        <DialogDescription>
                            Mohon maaf, saat ini fitur registrasi untuk pengguna umum (publik) belum tersedia.
                            Silakan pantau terus informasi terbaru dari kami.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button onClick={handleOtherRedirect}>Kembali ke Beranda</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </GuestLayout>
    );
}

function RoleCard({ icon: Icon, title, description, onClick }: { icon: any, title: string, description: string, onClick: () => void }) {
    return (
        <Card
            className="p-4 flex items-center gap-4 cursor-pointer hover:border-primary hover:bg-primary/5 transition-all group"
            onClick={onClick}
        >
            <div className="w-12 h-12 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <Icon className="w-6 h-6 text-primary" />
            </div>
            <div className="flex-1">
                <h3 className="font-semibold text-gray-900 dark:text-white">{title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">{description}</p>
            </div>
            <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-primary transition-colors" />
        </Card>
    );
}
