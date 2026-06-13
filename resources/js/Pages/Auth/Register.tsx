import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm, router } from '@inertiajs/react';
import { FormEventHandler, useState } from 'react';
import { Button } from '@/Components/ui/button';
import { Input } from '@/Components/ui/input';
import { Label } from '@/Components/ui/label';
import { Card } from '@/Components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/Components/ui/select";
import { User, GraduationCap, Briefcase, Users, ArrowRight, ArrowLeft, Loader2, Mail, Lock, Hash, Eye, EyeOff } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/Components/ui/dialog";

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        role: '',
        nim_nip: '',
        email: '',
        password: '',
        password_confirmation: '',
        kelas: '',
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
        if (role === 'other' || role === 'alumni') {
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
        window.location.href = '/';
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
                <Label htmlFor="nim_nip" className="text-gray-700 dark:text-gray-300">
                    {data.role === 'student' ? 'NIM' : 'NIP'}
                </Label>
                <div className="relative">
                    <Hash className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                        id="nim_nip"
                        value={data.nim_nip}
                        onChange={(e) => setData('nim_nip', e.target.value)}
                        className="pl-10"
                        placeholder={`Masukkan ${data.role === 'student' ? 'NIM' : 'NIP'}`}
                        required
                    />
                </div>
                {errors.nim_nip && <p className="text-sm text-red-500">{errors.nim_nip}</p>}
            </div>

            {data.role === 'student' && (
                <div className="space-y-2">
                    <Label htmlFor="kelas" className="text-gray-700 dark:text-gray-300">Abjad Kelas</Label>
                    <Select onValueChange={(value) => setData('kelas', value)} value={data.kelas}>
                        <SelectTrigger className="w-full">
                            <SelectValue placeholder="Pilih Kelas (A, B, atau C)" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="A">Kelas A</SelectItem>
                            <SelectItem value="B">Kelas B</SelectItem>
                            <SelectItem value="C">Kelas C</SelectItem>
                            <SelectItem value="D">Kelas D</SelectItem>
                            <SelectItem value="E">Kelas E</SelectItem>
                        </SelectContent>
                    </Select>
                    {errors.kelas && <p className="text-sm text-red-500">{errors.kelas}</p>}
                </div>
            )}

            <div className="flex justify-between pt-4">
                <Button type="button" variant="outline" onClick={prevStep}>
                    <ArrowLeft className="w-4 h-4 mr-2" /> Kembali
                </Button>
                <Button 
                    type="button" 
                    onClick={nextStep} 
                    disabled={!data.name || !data.nim_nip || (data.role === 'student' && !data.kelas)}
                >
                    Lanjut <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
            </div>
        </div>
    );

    const checkPasswordStrength = (pass: string) => {
        return {
            length: pass.length >= 8,
            uppercase: /[A-Z]/.test(pass),
            number: /[0-9]/.test(pass),
        };
    };

    const strength = checkPasswordStrength(data.password);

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
                <p className="text-xs text-blue-600 dark:text-blue-400 font-medium">Dianjurkan menggunakan email pribadi</p>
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
                        placeholder="Masukkan password"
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
                
                {/* Password Strength Indicator */}
                <div className="mt-2 p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg border border-gray-100 dark:border-gray-700 space-y-2">
                    <p className="text-xs font-semibold text-gray-700 dark:text-gray-300">Kekuatan Password:</p>
                    <div className="flex flex-col gap-1.5">
                        <div className="flex items-center gap-2">
                            <div className={`w-4 h-4 rounded-full flex items-center justify-center ${strength.length ? 'bg-green-100 text-green-600' : 'bg-gray-200 text-gray-400'}`}>
                                {strength.length && <span className="text-[10px] font-bold">✓</span>}
                            </div>
                            <span className={`text-xs ${strength.length ? 'text-green-600 font-medium' : 'text-gray-500'}`}>Minimal 8 karakter</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className={`w-4 h-4 rounded-full flex items-center justify-center ${strength.uppercase ? 'bg-green-100 text-green-600' : 'bg-gray-200 text-gray-400'}`}>
                                {strength.uppercase && <span className="text-[10px] font-bold">✓</span>}
                            </div>
                            <span className={`text-xs ${strength.uppercase ? 'text-green-600 font-medium' : 'text-gray-500'}`}>Satu huruf besar (A-Z)</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className={`w-4 h-4 rounded-full flex items-center justify-center ${strength.number ? 'bg-green-100 text-green-600' : 'bg-gray-200 text-gray-400'}`}>
                                {strength.number && <span className="text-[10px] font-bold">✓</span>}
                            </div>
                            <span className={`text-xs ${strength.number ? 'text-green-600 font-medium' : 'text-gray-500'}`}>Satu angka (0-9)</span>
                        </div>
                    </div>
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

            <div className="flex justify-between pt-4">
                <Button type="button" variant="outline" onClick={prevStep}>
                    <ArrowLeft className="w-4 h-4 mr-2" /> Kembali
                </Button>
                <Button type="submit" disabled={processing || !strength.length || !strength.uppercase || !strength.number}>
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
                            Mohon maaf, saat ini fitur registrasi untuk peran ini belum tersedia secara otomatis.
                            Silakan hubungi administrator laboratorium.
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
