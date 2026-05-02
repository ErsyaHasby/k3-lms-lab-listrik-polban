import DashboardLayout from '@/Layouts/AuthenticatedLayout';
import { PageProps } from '@/types';
import { Head } from '@inertiajs/react';
import UpdatePasswordForm from './Partials/UpdatePasswordForm';
import UpdateProfileInformationForm from './Partials/UpdateProfileInformationForm';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/Components/ui/card';
import { User, Lock } from 'lucide-react';

export default function Edit({
    auth,
    mustVerifyEmail,
    status,
}: PageProps<{ mustVerifyEmail: boolean; status?: string }>) {
    return (
        <DashboardLayout user={auth.user}>
            <Head title="Pengaturan Profil" />

            <div className="max-w-4xl mx-auto space-y-10 py-6">
                <div className="px-4 sm:px-0">
                    <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">Pengaturan Profil</h1>
                    <p className="text-muted-foreground mt-2">Kelola informasi akun, email, dan keamanan password Anda</p>
                </div>

                <div className="space-y-8">
                    <Card className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-white/20 dark:border-white/10 shadow-2xl rounded-[2rem] overflow-hidden">
                        <CardHeader className="flex flex-row items-center gap-5 p-8 border-b border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/50">
                            <div className="p-4 rounded-2xl bg-primary text-white shadow-xl shadow-primary/20">
                                <User className="h-7 w-7" />
                            </div>
                            <div>
                                <CardTitle className="text-2xl font-bold">Informasi Profil</CardTitle>
                                <CardDescription className="text-base">Perbarui informasi profil dan alamat email akun Anda</CardDescription>
                            </div>
                        </CardHeader>
                        <CardContent className="p-8">
                            <UpdateProfileInformationForm
                                mustVerifyEmail={mustVerifyEmail}
                                status={status}
                                className="max-w-2xl"
                            />
                        </CardContent>
                    </Card>

                    <Card className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-white/20 dark:border-white/10 shadow-2xl rounded-[2rem] overflow-hidden">
                        <CardHeader className="flex flex-row items-center gap-5 p-8 border-b border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/50">
                            <div className="p-4 rounded-2xl bg-amber-500 text-white shadow-xl shadow-amber-500/20">
                                <Lock className="h-7 w-7" />
                            </div>
                            <div>
                                <CardTitle className="text-2xl font-bold">Ubah Password</CardTitle>
                                <CardDescription className="text-base">Pastikan akun Anda menggunakan password yang kuat dan unik</CardDescription>
                            </div>
                        </CardHeader>
                        <CardContent className="p-8">
                            <UpdatePasswordForm className="max-w-2xl" />
                        </CardContent>
                    </Card>
                </div>
            </div>
        </DashboardLayout>
    );
}
