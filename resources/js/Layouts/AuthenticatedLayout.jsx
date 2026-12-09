import { useState, useEffect, useRef } from 'react';
import { Link, usePage } from '@inertiajs/react';
import {
    LayoutDashboard,
    ClipboardList,
    FlaskConical,
    FileText,
    User as UserIcon,
    Shield,
    LogOut,
    Menu,
    X,
    QrCode,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import K3MobileBottomNav from '@/Components/K3MobileBottomNav';
import QRScannerModal from '@/Components/QRScannerModal';

export default function AuthenticatedLayout({ header, children }) {
    const { auth } = usePage().props;
    const user = auth?.user;
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [isScannerOpen, setIsScannerOpen] = useState(false);
    const triggerRef = useRef(null);

    const pathname = typeof window !== 'undefined' ? window.location.pathname : '/dashboard';

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape' && sidebarOpen) {
                setSidebarOpen(false);
                triggerRef.current?.focus();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [sidebarOpen]);

    const mainNav = [
        { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard, inertia: true },
        { name: 'Daftar Praktikum', href: '/practicums', icon: ClipboardList, inertia: false },
        { name: 'Laboratorium', href: '/#labs', icon: FlaskConical, inertia: false },
        { name: 'Dokumentasi K3', href: '/dokumentasi', icon: FileText, inertia: true },
    ];

    const accountNav = [
        { name: 'Pengaturan Profil', href: '/profile', icon: UserIcon, inertia: true },
        ...(user?.role === 'admin'
            ? [{ name: 'Panel Admin', href: '/admin', icon: Shield, inertia: false }]
            : []),
    ];

    const isActive = (href) => {
        if (href.startsWith('/#')) return false;
        return pathname === href || pathname.startsWith(href + '/');
    };

    const renderNavLink = (item) => {
        const active = isActive(item.href);
        const classes = cn(
            'flex min-h-[44px] items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
            active
                ? 'bg-red-50 text-red-800 font-semibold border border-red-200/80'
                : 'text-zinc-700 hover:bg-zinc-100 hover:text-zinc-900'
        );

        const content = (
            <>
                <item.icon
                    className={cn('h-4 w-4 shrink-0', active ? 'text-red-600' : 'text-zinc-500')}
                    aria-hidden="true"
                />
                <span>{item.name}</span>
                {active && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-red-600" aria-hidden="true" />}
            </>
        );

        if (item.inertia) {
            return (
                <Link key={item.name} href={item.href} className={classes} onClick={() => setSidebarOpen(false)}>
                    {content}
                </Link>
            );
        }

        return (
            <a key={item.name} href={item.href} className={classes} onClick={() => setSidebarOpen(false)}>
                {content}
            </a>
        );
    };

    const SidebarContent = () => (
        <div className="flex h-full flex-col bg-white">
            {/* Brand Header */}
            <div className="flex h-16 items-center justify-between border-b border-zinc-200 px-4">
                <a href="/" className="flex items-center gap-2.5">
                    <img
                        src="/images/LOGO_JTE.png"
                        alt="Logo JTE Polban"
                        width={36}
                        height={36}
                        className="h-9 w-auto object-contain"
                    />
                    <div className="leading-tight">
                        <p className="font-heading text-sm font-bold text-zinc-900">K3 Lab Listrik</p>
                        <p className="text-[11px] font-medium text-zinc-500">Polban</p>
                    </div>
                </a>
                <button
                    type="button"
                    onClick={() => {
                        setSidebarOpen(false);
                        triggerRef.current?.focus();
                    }}
                    aria-label="Tutup menu samping"
                    className="flex h-11 w-11 items-center justify-center rounded-lg text-zinc-600 hover:bg-zinc-100 lg:hidden"
                >
                    <X className="h-5 w-5" aria-hidden="true" />
                </button>
            </div>

            {/* Quick Scan QR Action */}
            <div className="p-4 pb-2">
                <button
                    type="button"
                    onClick={() => {
                        setSidebarOpen(false);
                        setIsScannerOpen(true);
                    }}
                    className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-700 active:bg-red-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2"
                >
                    <QrCode className="h-4 w-4" aria-hidden="true" />
                    <span>Scan QR Lab</span>
                </button>
            </div>

            {/* Navigation Groups */}
            <nav aria-label="Menu Dashboard" className="flex-1 space-y-6 overflow-y-auto px-3 py-4">
                <div>
                    <p className="px-3 pb-1.5 text-xs font-semibold text-zinc-500">Navigasi Utama</p>
                    <div className="space-y-1">{mainNav.map(renderNavLink)}</div>
                </div>

                <div>
                    <p className="px-3 pb-1.5 text-xs font-semibold text-zinc-500">Akun</p>
                    <div className="space-y-1">{accountNav.map(renderNavLink)}</div>
                </div>
            </nav>

            {/* User Footer */}
            {user && (
                <div className="border-t border-zinc-200 p-3">
                    <div className="mb-2 flex items-center gap-3 rounded-lg bg-zinc-50 px-3 py-2.5 border border-zinc-200/70">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-red-50 text-xs font-bold text-red-700 border border-red-200">
                            {user.name?.split(' ').map((n) => n[0]).join('').toUpperCase().substring(0, 2) || 'U'}
                        </div>
                        <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold text-zinc-900">{user.name}</p>
                            <p className="truncate text-xs text-zinc-500">{user.nim_nip || user.email}</p>
                        </div>
                    </div>
                    <Link
                        href="/logout"
                        method="post"
                        as="button"
                        className="flex min-h-[44px] w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-semibold text-red-800 hover:bg-red-50 transition-colors"
                    >
                        <LogOut className="h-4 w-4" aria-hidden="true" />
                        <span>Keluar Akun</span>
                    </Link>
                </div>
            )}
        </div>
    );

    return (
        <div className="min-h-screen bg-[#F8FAFC] text-zinc-900 flex">
            {/* Desktop Sidebar */}
            <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:block lg:w-64 lg:border-r lg:border-zinc-200 lg:bg-white">
                <SidebarContent />
            </aside>

            {/* Mobile Drawer Backdrop & Sheet */}
            {sidebarOpen && (
                <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu Navigasi">
                    <div
                        className="fixed inset-0 bg-zinc-950/40"
                        onClick={() => {
                            setSidebarOpen(false);
                            triggerRef.current?.focus();
                        }}
                    />
                    <aside className="fixed inset-y-0 left-0 w-72 max-w-[85vw] border-r border-zinc-200 bg-white shadow-xl">
                        <SidebarContent />
                    </aside>
                </div>
            )}

            {/* Main Content Area */}
            <div className="flex min-w-0 flex-1 flex-col lg:pl-64">
                {/* Top Bar */}
                <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-zinc-200 bg-white/90 px-4 backdrop-blur-md sm:px-6">
                    <div className="flex items-center gap-3">
                        <button
                            ref={triggerRef}
                            type="button"
                            onClick={() => setSidebarOpen(true)}
                            aria-label="Buka menu samping"
                            aria-expanded={sidebarOpen}
                            className="flex h-11 w-11 items-center justify-center rounded-lg border border-zinc-200 text-zinc-700 hover:bg-zinc-100 lg:hidden"
                        >
                            <Menu className="h-5 w-5" aria-hidden="true" />
                        </button>
                        <div className="min-w-0">
                            {header || <h1 className="font-heading text-lg font-bold text-zinc-900">Dashboard K3</h1>}
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <img
                            src="/images/MASTER-LOGO-POLBAN.png"
                            alt="Logo Polban"
                            width={32}
                            height={32}
                            className="h-8 w-8 object-contain"
                        />
                    </div>
                </header>

                <main className="mx-auto w-full max-w-[1280px] flex-1 px-4 py-6 pb-24 sm:px-6 lg:px-8 lg:pb-10">
                    {children}
                </main>
            </div>

            <K3MobileBottomNav user={user} onOpenScanner={() => setIsScannerOpen(true)} />
            <QRScannerModal isOpen={isScannerOpen} onClose={() => setIsScannerOpen(false)} />
        </div>
    );
}
