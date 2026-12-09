import { ArrowLeft } from 'lucide-react';

export default function GuestLayout({ children }) {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-[#F4F4F5] text-zinc-950">
            <div className="w-full max-w-md">
                <div className="flex justify-center mb-6">
                    <a href="/" className="flex items-center gap-3 transition-transform hover:scale-105">
                        <img
                            src="/images/MASTER-LOGO-POLBAN.png"
                            alt="Logo Polban"
                            width={56}
                            height={56}
                            className="h-14 w-auto object-contain"
                        />
                        <img
                            src="/images/LOGO_JTE.png"
                            alt="Logo Jurusan Teknik Elektro"
                            width={56}
                            height={56}
                            className="h-14 w-auto object-contain"
                        />
                    </a>
                </div>

                <div className="bg-white border border-zinc-200 shadow-sm rounded-2xl overflow-hidden">
                    <div className="h-1.5 w-full bg-red-600" />
                    <div className="p-6 sm:p-8">
                        {children}
                    </div>
                </div>

                <div className="mt-5 flex flex-col items-center gap-2">
                    <a
                        href="/"
                        className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-zinc-600 hover:text-red-600 transition-colors"
                    >
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                        Kembali ke Beranda
                    </a>
                    <p className="text-center text-xs text-zinc-500">
                        Sistem K3 Laboratorium Teknik Listrik Polban
                    </p>
                </div>
            </div>
        </div>
    );
}
