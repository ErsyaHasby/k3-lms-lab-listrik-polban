import DashboardLayout from '@/Layouts/DashboardLayout';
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

            <div className="space-y-6">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Pengaturan Profil</h1>
                    <p className="text-muted-foreground">Kelola informasi akun dan keamanan Anda</p>
                </div>

                <div className="grid gap-6">
                    <Card>
                        <CardHeader className="flex flex-row items-center gap-4 pb-2">
                            <div className="p-2 rounded-lg bg-primary/10">
                                <User className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                                <CardTitle className="text-lg">Informasi Profil</CardTitle>
                                <CardDescription>Perbarui informasi profil dan alamat email akun Anda</CardDescription>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <UpdateProfileInformationForm
                                mustVerifyEmail={mustVerifyEmail}
                                status={status}
                                className="max-w-xl"
                            />
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center gap-4 pb-2">
                            <div className="p-2 rounded-lg bg-amber-500/10">
                                <Lock className="h-5 w-5 text-amber-500" />
                            </div>
                            <div>
                                <CardTitle className="text-lg">Ubah Password</CardTitle>
                                <CardDescription>Pastikan akun Anda menggunakan password yang kuat</CardDescription>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <UpdatePasswordForm className="max-w-xl" />
                        </CardContent>
                    </Card>
                </div>
            </div>
        </DashboardLayout>
    );
}
