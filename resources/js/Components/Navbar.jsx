import { useState, useEffect } from 'react';
import { Link as InertiaLink, usePage } from '@inertiajs/react';
import { 
    LayoutDashboard, 
    Settings, 
    LogOut, 
    User as UserIcon,
    Shield,
    Menu,
    X,
    ChevronDown,
    Info,
    HelpCircle as HelpIcon,
    BookOpen as AboutIcon
} from 'lucide-react';
import { Button } from '@/Components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/Components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/Components/ui/avatar';
import { cn } from '@/lib/utils';

/**
 * Navbar Content - The "Dumb" component that just renders the UI
 */
const NavbarContent = ({ user, isScrolled, isSPA, onScrollToId, mobileMenuOpen, setMobileMenuOpen }) => {
    const navLinks = [
        { name: 'Beranda', href: '/' },
        { name: 'Video Safety', href: '/video-safety' },
        { name: 'Dokumentasi', href: '/dokumentasi' },
        { name: 'Pusat Bantuan', href: '/pusat-bantuan' },
        { name: 'Tentang', href: '/about' },
    ];

    const handleNavClick = () => {
        setMobileMenuOpen(false);
    };

    const pathname = typeof window !== 'undefined' ? window.location.pathname : '/';

    return (
        <nav
            aria-label="Navigasi Utama"
            className={cn(
                "fixed top-0 z-50 w-full border-b border-zinc-800 bg-zinc-950/95 text-white backdrop-blur-md transition-all duration-300",
                isScrolled ? "py-2 shadow-md" : "py-3"
            )}
        >
            <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
                <div className="flex items-center justify-between gap-4">
                    {/* Logo Section */}
                    <a href="/" className="flex items-center gap-2.5 md:gap-3 group">
                        <img
                            src="/images/LOGO_JTE.png"
                            alt="Logo Jurusan Teknik Elektro Polban"
                            width={48}
                            height={48}
                            className="h-10 w-auto md:h-11 object-contain rounded-md bg-white p-0.5 transition-transform duration-200 group-hover:scale-105"
                        />
                        <div className="flex flex-col leading-tight sm:flex-row sm:items-center sm:gap-1.5">
                            <span className="font-heading font-bold text-xs sm:text-sm md:text-base tracking-tight text-white">
                                K3 Lab Listrik
                            </span>
                            <span className="font-medium text-[11px] sm:text-sm text-zinc-400">
                                Polban
                            </span>
                        </div>
                    </a>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center gap-6 text-sm font-medium">
                        {navLinks.map((link) => {
                            const active = link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
                            return (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    onClick={handleNavClick}
                                    className={cn(
                                        "relative py-2 transition-colors",
                                        active
                                            ? "font-semibold text-white"
                                            : "text-zinc-300 hover:text-white"
                                    )}
                                >
                                    {link.name}
                                    {active && (
                                        <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-red-600" />
                                    )}
                                </a>
                            );
                        })}
                    </div>

                    {/* User Actions */}
                    <div className="flex items-center gap-3 md:gap-4">
                        {user ? (
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <button className="flex items-center gap-2 p-1 pr-3 rounded-full border border-zinc-700 bg-zinc-900 hover:border-red-500 transition-all group">
                                        <Avatar className="h-8 w-8 md:h-9 md:w-9 border border-zinc-700">
                                            <AvatarImage src={user.profile_photo_url} alt={user.name} />
                                            <AvatarFallback className="bg-red-600 text-white font-bold text-xs">
                                                {user.name?.split(' ').map((n) => n[0]).join('').toUpperCase().substring(0, 2) || 'U'}
                                            </AvatarFallback>
                                        </Avatar>
                                        <div className="hidden sm:flex flex-col items-start leading-none">
                                            <span className="text-[11px] font-bold text-white">{user.name?.split(' ')[0]}</span>
                                            <span className="text-[9px] font-medium text-zinc-400 uppercase tracking-wider">
                                                {user.role === 'student' ? 'Mahasiswa' : 
                                                 user.role === 'lecturer' ? 'Dosen' : 
                                                 user.role === 'admin' ? 'Admin' : user.role}
                                            </span>
                                        </div>
                                        <ChevronDown className="h-3 w-3 text-zinc-400 group-hover:text-white transition-colors" />
                                    </button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent className="w-64 mt-2 p-2 rounded-2xl shadow-2xl border-border/50 bg-background/95 backdrop-blur-xl" align="end">
                                    <DropdownMenuLabel className="font-normal p-4">
                                        <div className="flex flex-col space-y-1">
                                            <p className="text-sm font-black leading-none text-foreground">{user.name}</p>
                                            <p className="text-[10px] leading-none text-muted-foreground font-bold uppercase tracking-widest">
                                                {user.nim_nip}
                                            </p>
                                        </div>
                                    </DropdownMenuLabel>
                                    <DropdownMenuSeparator className="opacity-50" />
                                    <div className="p-1.5 space-y-1">
                                        <DropdownMenuItem asChild className="rounded-xl cursor-pointer py-2.5 focus:bg-primary/5 focus:text-primary transition-all">
                                            {isSPA ? (
                                                <a href="/dashboard" className="flex items-center w-full">
                                                    <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center mr-3">
                                                        <LayoutDashboard className="h-4 w-4" />
                                                    </div>
                                                    <span className="font-bold text-sm">Dashboard</span>
                                                </a>
                                            ) : (
                                                <InertiaLink href="/dashboard" className="flex items-center w-full">
                                                    <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center mr-3">
                                                        <LayoutDashboard className="h-4 w-4" />
                                                    </div>
                                                    <span className="font-bold text-sm">Dashboard</span>
                                                </InertiaLink>
                                            )}
                                        </DropdownMenuItem>
                                        <DropdownMenuItem asChild className="rounded-xl cursor-pointer py-2.5 focus:bg-primary/5 focus:text-primary transition-all">
                                            {isSPA ? (
                                                <a href="/profile" className="flex items-center w-full">
                                                    <div className="h-8 w-8 rounded-lg bg-secondary flex items-center justify-center mr-3">
                                                        <Settings className="h-4 w-4" />
                                                    </div>
                                                    <span className="font-bold text-sm">Pengaturan Profil</span>
                                                </a>
                                            ) : (
                                                <InertiaLink href="/profile" className="flex items-center w-full">
                                                    <div className="h-8 w-8 rounded-lg bg-secondary flex items-center justify-center mr-3">
                                                        <Settings className="h-4 w-4" />
                                                    </div>
                                                    <span className="font-bold text-sm">Pengaturan Profil</span>
                                                </InertiaLink>
                                            )}
                                        </DropdownMenuItem>
                                    </div>
                                    <DropdownMenuSeparator className="opacity-50" />
                                    <div className="p-1.5">
                                        {isSPA ? (
                                            <a href="/logout" className="w-full flex items-center text-destructive focus:text-destructive focus:bg-destructive/5 rounded-xl cursor-pointer py-2.5 transition-all">
                                                <div className="h-8 w-8 rounded-lg bg-destructive/10 flex items-center justify-center mr-3">
                                                    <LogOut className="h-4 w-4" />
                                                </div>
                                                <span className="font-black text-sm">Keluar Akun</span>
                                            </a>
                                        ) : (
                                            <DropdownMenuItem 
                                                className="text-destructive focus:text-destructive focus:bg-destructive/5 rounded-xl cursor-pointer py-2.5 transition-all"
                                                asChild
                                            >
                                                <InertiaLink href="/logout" method="post" as="button" className="w-full flex items-center">
                                                    <div className="h-8 w-8 rounded-lg bg-destructive/10 flex items-center justify-center mr-3">
                                                        <LogOut className="h-4 w-4" />
                                                    </div>
                                                    <span className="font-black text-sm">Keluar Akun</span>
                                                </InertiaLink>
                                            </DropdownMenuItem>
                                        )}
                                    </div>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        ) : (
                            <a href="/login">
                                <Button 
                                    size="sm" 
                                    className="font-semibold px-4 sm:px-5 rounded-lg bg-red-600 text-white hover:bg-red-700 transition-colors text-xs h-10"
                                >
                                    Masuk
                                </Button>
                            </a>
                        )}
                        
                        <img
                            src="/images/MASTER-LOGO-POLBAN.png"
                            alt="Logo Polban"
                            width={36}
                            height={36}
                            className="hidden sm:block w-8 h-8 md:w-9 md:h-9 object-contain ml-1 rounded-md bg-white p-0.5"
                        />

                        {/* Mobile Menu Toggle */}
                        <Button 
                            type="button"
                            variant="ghost" 
                            size="icon" 
                            aria-label={mobileMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
                            aria-expanded={mobileMenuOpen}
                            className="lg:hidden h-11 w-11 text-white hover:bg-zinc-800 hover:text-white"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        >
                            {mobileMenuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
                        </Button>
                    </div>
                </div>
            </div>

            {/* Mobile Navigation Menu */}
            <div className={cn(
                "fixed inset-x-0 top-[61px] md:top-[65px] bg-zinc-950 border-b border-zinc-800 shadow-xl p-5 lg:hidden transition-all duration-200 origin-top",
                mobileMenuOpen ? "scale-y-100 opacity-100" : "scale-y-0 opacity-0 pointer-events-none"
            )}>
                <div className="flex flex-col gap-1.5">
                    {navLinks.map((link) => {
                        const active = link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
                        return (
                            <a
                                key={link.name}
                                href={link.href}
                                onClick={handleNavClick}
                                className={cn(
                                    "min-h-[44px] flex items-center text-base font-semibold transition-colors px-3 py-2.5 rounded-lg",
                                    active
                                        ? "bg-red-600 text-white"
                                        : "text-zinc-200 hover:text-white hover:bg-zinc-900"
                                )}
                            >
                                {link.name}
                            </a>
                        );
                    })}
                    {!user && (
                        <a href="/login" className="mt-3">
                            <Button className="w-full font-semibold rounded-lg h-11 bg-red-600 hover:bg-red-700 text-white">Masuk / Daftar</Button>
                        </a>
                    )}
                </div>
            </div>
        </nav>
    );
};

/**
 * Main Navbar Component - Safely handles context switching
 */
export function Navbar({ isSPA = false, onScrollToId = null, user: propUser = null }) {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 24);
        };
        window.addEventListener('scroll', handleScroll);
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // If we are in SPA, we don't call usePage() at all to prevent crash
    if (isSPA) {
        return (
            <NavbarContent 
                user={propUser || window.auth?.user} 
                isScrolled={isScrolled} 
                isSPA={true} 
                onScrollToId={onScrollToId} 
                mobileMenuOpen={mobileMenuOpen}
                setMobileMenuOpen={setMobileMenuOpen}
            />
        );
    }

    // Wrap in a sub-component to safely call usePage() inside Inertia context
    return <InertiaNavbarWrapper 
        isScrolled={isScrolled} 
        mobileMenuOpen={mobileMenuOpen} 
        setMobileMenuOpen={setMobileMenuOpen} 
    />;
}

/**
 * Specifically for Inertia pages to safely use usePage()
 */
const InertiaNavbarWrapper = ({ isScrolled, mobileMenuOpen, setMobileMenuOpen }) => {
    // This hook will only be called in Inertia contexts
    const props = usePage().props;
    const auth = props?.auth;
    
    return (
        <NavbarContent 
            user={auth?.user} 
            isScrolled={isScrolled} 
            isSPA={false} 
            mobileMenuOpen={mobileMenuOpen}
            setMobileMenuOpen={setMobileMenuOpen}
        />
    );
};
