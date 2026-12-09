import { useState } from 'react';
import { Home, FlaskConical, QrCode, ClipboardList, LayoutDashboard, LogIn } from 'lucide-react';
import QRScannerModal from '@/Components/QRScannerModal';
import { cn } from '@/lib/utils';

interface K3MobileBottomNavProps {
    user?: any;
    onOpenScanner?: () => void;
}

export function K3MobileBottomNav({ user, onOpenScanner }: K3MobileBottomNavProps) {
    const [isScannerOpen, setIsScannerOpen] = useState(false);
    const pathname = typeof window !== 'undefined' ? window.location.pathname : '/';

    const handleScanClick = () => {
        if (onOpenScanner) {
            onOpenScanner();
            return;
        }
        setIsScannerOpen(true);
    };

    const isActive = (path: string) => {
        if (path === '/') return pathname === '/';
        return pathname.startsWith(path);
    };

    return (
        <>
            <nav
                aria-label="Navigasi Mobile K3"
                className="fixed inset-x-0 bottom-0 z-40 border-t border-zinc-200 bg-white/95 backdrop-blur-md lg:hidden pb-[env(safe-area-inset-bottom)]"
            >
                <div className="mx-auto grid max-w-md grid-cols-5 items-end px-2 py-1.5">
                    <a
                        href="/"
                        className={cn(
                            "flex min-h-[44px] flex-col items-center justify-center gap-1 rounded-lg px-1 py-1 text-[11px] font-medium transition-colors",
                            isActive('/') ? "text-red-600 font-semibold" : "text-zinc-600 hover:text-red-600"
                        )}
                    >
                        <Home className="h-5 w-5" aria-hidden="true" />
                        <span>Beranda</span>
                    </a>

                    <a
                        href="/#labs"
                        className="flex min-h-[44px] flex-col items-center justify-center gap-1 rounded-lg px-1 py-1 text-[11px] font-medium text-zinc-600 transition-colors hover:text-red-600"
                    >
                        <FlaskConical className="h-5 w-5" aria-hidden="true" />
                        <span>Lab</span>
                    </a>

                    <div className="flex flex-col items-center justify-center -mt-4">
                        <button
                            type="button"
                            onClick={handleScanClick}
                            aria-label="Scan QR Lab"
                            className="flex h-12 w-12 items-center justify-center rounded-full bg-red-600 text-white shadow-md ring-4 ring-white transition-colors hover:bg-red-700 active:bg-red-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2"
                        >
                            <QrCode className="h-5 w-5" aria-hidden="true" />
                        </button>
                        <span className="mt-1 text-[10px] font-semibold text-red-700">Scan QR</span>
                    </div>

                    <a
                        href="/practicums"
                        className={cn(
                            "flex min-h-[44px] flex-col items-center justify-center gap-1 rounded-lg px-1 py-1 text-[11px] font-medium transition-colors",
                            isActive('/practicums') || isActive('/practicum')
                                ? "text-red-600 font-semibold"
                                : "text-zinc-600 hover:text-red-600"
                        )}
                    >
                        <ClipboardList className="h-5 w-5" aria-hidden="true" />
                        <span>Praktikum</span>
                    </a>

                    <a
                        href={user ? "/dashboard" : "/login"}
                        className={cn(
                            "flex min-h-[44px] flex-col items-center justify-center gap-1 rounded-lg px-1 py-1 text-[11px] font-medium transition-colors",
                            isActive('/dashboard') || isActive('/profile') || isActive('/login')
                                ? "text-red-600 font-semibold"
                                : "text-zinc-600 hover:text-red-600"
                        )}
                    >
                        {user ? (
                            <>
                                <LayoutDashboard className="h-5 w-5" aria-hidden="true" />
                                <span>Dashboard</span>
                            </>
                        ) : (
                            <>
                                <LogIn className="h-5 w-5" aria-hidden="true" />
                                <span>Masuk</span>
                            </>
                        )}
                    </a>
                </div>
            </nav>

            {!onOpenScanner && (
                <QRScannerModal isOpen={isScannerOpen} onClose={() => setIsScannerOpen(false)} />
            )}
        </>
    );
}
export default K3MobileBottomNav;
