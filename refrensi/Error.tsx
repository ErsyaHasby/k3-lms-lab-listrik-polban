import { Head, Link } from '@inertiajs/react';
import { AlertTriangle, Home, RefreshCw, ArrowLeft, ShieldX, Clock, WifiOff, ServerCrash, Ban, FileQuestion } from 'lucide-react';
import { Button } from '@/Components/ui/button';

interface ErrorPageProps {
    status: number;
}

const errorConfig: Record<number, { title: string; description: string; icon: any }> = {
    403: {
        title: 'Akses Ditolak',
        description: 'Maaf, Anda tidak memiliki izin untuk mengakses halaman ini.',
        icon: ShieldX,
    },
    404: {
        title: 'Halaman Tidak Ditemukan',
        description: 'Halaman yang Anda cari tidak ada atau telah dipindahkan.',
        icon: FileQuestion,
    },
    419: {
        title: 'Halaman Kedaluwarsa',
        description: 'Sesi Anda telah kedaluwarsa. Silakan muat ulang halaman dan coba lagi.',
        icon: Clock,
    },
    429: {
        title: 'Terlalu Banyak Permintaan',
        description: 'Anda telah mengirim terlalu banyak permintaan. Silakan tunggu beberapa saat.',
        icon: Ban,
    },
    500: {
        title: 'Kesalahan Server',
        description: 'Terjadi kesalahan pada server kami. Tim teknis telah diberitahu.',
        icon: ServerCrash,
    },
    503: {
        title: 'Layanan Tidak Tersedia',
        description: 'Server sedang dalam pemeliharaan atau kelebihan beban. Silakan coba lagi nanti.',
        icon: AlertTriangle,
    },
};

export default function Error({ status }: ErrorPageProps) {
    const config = errorConfig[status] || {
        title: 'Terjadi Kesalahan',
        description: 'Terjadi kesalahan yang tidak terduga.',
        icon: AlertTriangle,
    };

    const Icon = config.icon;

    return (
        <>
            <Head title={`${status} - ${config.title}`} />

            <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 dark:bg-gray-900 p-4">
                <div className="text-center max-w-md">
                    {/* Error Icon */}
                    <div className="mx-auto w-24 h-24 rounded-full bg-red-100 dark:bg-red-900/20 flex items-center justify-center mb-6">
                        <Icon className="h-12 w-12 text-red-500 dark:text-red-400" />
                    </div>

                    {/* Error Code */}
                    <h1 className="text-8xl font-bold text-gray-300 dark:text-gray-700 mb-4">{status}</h1>

                    {/* Title */}
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{config.title}</h2>

                    {/* Description */}
                    <p className="text-gray-500 dark:text-gray-400 mb-8">{config.description}</p>

                    {/* Actions */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                        <Button
                            variant="outline"
                            onClick={() => window.history.back()}
                            className="w-full sm:w-auto"
                        >
                            <ArrowLeft className="h-4 w-4 mr-2" />
                            Kembali
                        </Button>

                        {status === 419 || status === 503 ? (
                            <Button
                                onClick={() => window.location.reload()}
                                className="w-full sm:w-auto"
                            >
                                <RefreshCw className="h-4 w-4 mr-2" />
                                Muat Ulang
                            </Button>
                        ) : (
                            <Link href="/">
                                <Button className="w-full sm:w-auto">
                                    <Home className="h-4 w-4 mr-2" />
                                    Ke Beranda
                                </Button>
                            </Link>
                        )}
                    </div>
                </div>

                {/* Footer */}
                <p className="mt-12 text-sm text-gray-400 dark:text-gray-500">
                    © {new Date().getFullYear()} BeFaraday
                </p>
            </div>
        </>
    );
}
