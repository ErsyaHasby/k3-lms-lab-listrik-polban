import { useState } from 'react';
import { Home, Video, QrCode, HelpCircle, LayoutDashboard, LogIn, ClipboardList } from 'lucide-react';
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
                className="fixed inset-x-0 bottom-0 z-40 border-t border-zinc-800 bg-zinc-950/95 text-zinc-400 backdrop-blur-md lg:hidden pb-[env(safe-area-inset-bottom)]"
            >
                <div className="mx-auto grid max-w-md grid-cols-5 items-end px-2 py-1.5">
                    <a
                        href={user ? '/dashboard' : '/'}
                        className={cn(
                            "flex min-h-[44px] flex-col items-center justify-center gap-1 rounded-lg px-1 py-1 text-[11px] font-medium transition-colors",
                            (user ? isActive('/dashboard') : isActive('/'))
                                ? "text-white font-semibold"
                                : "text-zinc-400 hover:text-white"
                        )}
                    >
                        {user ? (
                            <>
                                <LayoutDashboard className={cn("h-5 w-5", isActive('/dashboard') && "text-red-500")} aria-hidden="true" />
                                <span>Dashboard</span>
                            </>
                        ) : (
                            <>
                                <Home className={cn("h-5 w-5", isActive('/') && "text-red-500")} aria-hidden="true" />
                                <span>Beranda</span>
                            </>
                        )}
                    </a>

                    <a
                        href="/video-safety"
                        className={cn(
                            "flex min-h-[44px] flex-col items-center justify-center gap-1 rounded-lg px-1 py-1 text-[11px] font-medium transition-colors",
                            isActive('/video-safety') ? "text-white font-semibold" : "text-zinc-400 hover:text-white"
                        )}
                    >
                        <Video className={cn("h-5 w-5", isActive('/video-safety') && "text-red-500")} aria-hidden="true" />
                        <span>Video</span>
                    </a>

                    <div className="flex flex-col items-center justify-center -mt-4">
                        <button
                            type="button"
                            onClick={handleScanClick}
                            aria-label="Scan QR Lab"
                            className="flex h-12 w-12 items-center justify-center rounded-full bg-red-600 text-white shadow-md ring-4 ring-zinc-950 transition-colors hover:bg-red-700 active:bg-red-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
                        >
                            <QrCode className="h-5 w-5" aria-hidden="true" />
                        </button>
                        <span className="mt-1 text-[10px] font-semibold text-white">Scan QR</span>
                    </div>

                    <a
                        href={user ? '/practicums' : '/pusat-bantuan'}
                        className={cn(
                            "flex min-h-[44px] flex-col items-center justify-center gap-1 rounded-lg px-1 py-1 text-[11px] font-medium transition-colors",
                            (user ? isActive('/practicums') || isActive('/practicum') : isActive('/pusat-bantuan'))
                                ? "text-white font-semibold"
                                : "text-zinc-400 hover:text-white"
                        )}
                    >
                        {user ? (
                            <>
                                <ClipboardList className={cn("h-5 w-5", (isActive('/practicums') || isActive('/practicum')) && "text-red-500")} aria-hidden="true" />
                                <span>Praktikum</span>
                            </>
                        ) : (
                            <>
                                <HelpCircle className={cn("h-5 w-5", isActive('/pusat-bantuan') && "text-red-500")} aria-hidden="true" />
                                <span>Bantuan</span>
                            </>
                        )}
                    </a>

                    <a
                        href={user ? '/profile' : '/login'}
                        className={cn(
                            "flex min-h-[44px] flex-col items-center justify-center gap-1 rounded-lg px-1 py-1 text-[11px] font-medium transition-colors",
                            (user ? isActive('/profile') : isActive('/login'))
                                ? "text-white font-semibold"
                                : "text-zinc-400 hover:text-white"
                        )}
                    >
                        <LogIn className={cn("h-5 w-5", (user ? isActive('/profile') : isActive('/login')) && "text-red-500")} aria-hidden="true" />
                        <span>{user ? 'Profil' : 'Masuk'}</span>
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
