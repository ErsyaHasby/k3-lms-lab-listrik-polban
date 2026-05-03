import ApplicationLogo from '@/Components/ApplicationLogo';
import { Link } from '@inertiajs/react';
import DarkVeil from '@/spa/components/backgrounds/DarkVeil';

export default function GuestLayout({ children }) {
    return (
        <div className="relative min-h-screen flex items-center justify-center p-4 bg-background overflow-hidden">
            {/* Background pattern */}
            <div className="absolute inset-0 -z-10">
                <DarkVeil hueShift={234} className="w-full h-full opacity-40 mix-blend-multiply" />
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 via-transparent to-primary/5" />
            </div>

            <div className="w-full max-w-md">
                <div className="flex justify-center mb-8">
                    <Link href="/" className="flex items-center gap-4 transition-transform hover:scale-105 active:scale-95">
                        <img src="/images/MASTER-LOGO-POLBAN.png" alt="Polban Logo" className="h-16 w-auto object-contain" />
                        <img src="/images/LOGO_JTE.png" alt="JTE Logo" className="h-16 w-auto object-contain" />
                    </Link>
                </div>

                <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border border-white/20 dark:border-gray-800 shadow-2xl rounded-3xl overflow-hidden transition-all">
                    <div className="p-8">
                        {children}
                    </div>
                </div>

                <p className="mt-8 text-center text-xs text-muted-foreground/60 uppercase tracking-[0.2em] font-medium">
                    Sistem Instruksi K3 Laboratorium
                </p>
            </div>
        </div>
    );
}
