import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';
import { Button } from '@/Components/ui/button';
import { MailCheck, RefreshCw, LogOut } from 'lucide-react';

export default function VerifyEmail({ status, email }: { status?: string, email?: string }) {
    const { post, processing } = useForm({});

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('verification.send'));
    };

    return (
        <GuestLayout>
            <Head title="Verifikasi Email" />

            <div className="text-center mb-6">
                <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <MailCheck className="h-8 w-8 text-primary" />
                </div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Verifikasi Email Anda</h1>
                <p className="text-gray-500 dark:text-gray-400 mt-2">
                    Terima kasih telah mendaftar! Sebelum melanjutkan, silakan verifikasi alamat email Anda dengan mengklik link yang telah kami kirim.
                </p>
                {email && (
                    <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 rounded-lg inline-block">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Email verifikasi telah dikirim ke:</span>
                        <p className="font-semibold text-blue-700 dark:text-blue-400 mt-1">{email}</p>
                    </div>
                )}
            </div>

            {status === 'verification-link-sent' && (
                <div className="mb-4 p-3 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 text-green-700 dark:text-green-400 text-sm text-center">
                    Link verifikasi baru telah dikirim ke alamat email Anda.
                </div>
            )}

            <form onSubmit={submit} className="space-y-4">
                <Button type="submit" disabled={processing} className="w-full h-11">
                    {processing ? (
                        <span className="flex items-center gap-2">
                            <RefreshCw className="h-4 w-4 animate-spin" />
                            Mengirim...
                        </span>
                    ) : (
                        <span className="flex items-center gap-2">
                            <RefreshCw className="h-4 w-4" />
                            Kirim Ulang Email Verifikasi
                        </span>
                    )}
                </Button>

                <Link
                    href={route('logout')}
                    method="post"
                    as="button"
                    className="w-full flex items-center justify-center gap-2 h-11 px-4 rounded-md border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                    <LogOut className="h-4 w-4" />
                    Keluar
                </Link>
            </form>
        </GuestLayout>
    );
}
