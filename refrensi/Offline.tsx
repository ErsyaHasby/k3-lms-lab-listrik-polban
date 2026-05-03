import { Head } from '@inertiajs/react';
import { WifiOff, RefreshCw } from 'lucide-react';
import { Button } from '@/Components/ui/button';

export default function Offline() {
    return (
        <>
            <Head title="Offline" />

            <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 dark:bg-gray-900 p-4">
                <div className="text-center max-w-md">
                    {/* Offline Icon */}
                    <div className="mx-auto w-24 h-24 rounded-full bg-amber-100 dark:bg-amber-900/20 flex items-center justify-center mb-6">
                        <WifiOff className="h-12 w-12 text-amber-500 dark:text-amber-400" />
                    </div>

                    {/* Title */}
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Anda Sedang Offline</h1>

                    {/* Description */}
                    <p className="text-gray-500 dark:text-gray-400 mb-8">
                        Sepertinya Anda tidak terhubung ke internet. Periksa koneksi Anda dan coba lagi.
                    </p>

                    {/* Actions */}
                    <Button
                        onClick={() => window.location.reload()}
                        className="w-full sm:w-auto"
                    >
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Coba Lagi
                    </Button>
                </div>

                {/* Footer */}
                <p className="mt-12 text-sm text-gray-400 dark:text-gray-500">
                    © {new Date().getFullYear()} BeFaraday
                </p>
            </div>
        </>
    );
}
