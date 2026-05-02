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
    const [infoOpen, setInfoOpen] = useState(false);
    
    const navLinks = [
        { name: 'Beranda', id: 'hero', href: '/' },
        { name: 'Cara Kerja', id: 'how-it-works', href: '/#how-it-works' },
        { name: 'Video Safety', id: 'videos', href: '/#videos' },
        { name: 'Laboratorium', id: 'labs', href: '/#labs' },
    ];

    const infoLinks = [
        { name: 'Tentang', href: '/about', icon: Info },
        { name: 'Pusat Bantuan', href: '/dokumentasi', icon: HelpIcon },
    ];

    const handleNavClick = (e, link) => {
        if (isSPA && onScrollToId && link.id) {
            e.preventDefault();
            onScrollToId(link.id);
            setMobileMenuOpen(false);
        }
    };

    return (
        <nav
            className={cn(
                "fixed top-0 z-50 w-full transition-all duration-500",
                isScrolled
                    ? "bg-background/80 backdrop-blur-xl border-b border-border shadow-sm py-2"
                    : "bg-transparent border-transparent py-4"
            )}
        >
            <div className="container mx-auto max-w-7xl px-4">
                <div className="flex items-center justify-between">
                    {/* Logo Section */}
                    <a href="/" className="flex items-center space-x-2 md:space-x-3 group">
                        <img
                            src="/images/LOGO_JTE.png"
                            alt="Logo JTE"
                            className="w-auto h-10 md:h-14 lg:h-16 object-contain transition-transform duration-300 group-hover:scale-105"
                        />
                        <div className="flex flex-col leading-tight sm:flex-row sm:items-center sm:gap-1.5">
                            <span className="font-black text-[11px] sm:text-sm md:text-base lg:text-lg tracking-tight text-foreground">
                                Electrical Engineering
                            </span>
                            <span className="font-medium sm:font-bold text-[10px] sm:text-sm md:text-base lg:text-lg text-muted-foreground sm:text-foreground uppercase sm:normal-case tracking-[0.1em] sm:tracking-tight">
                                Department
                            </span>
                        </div>
                    </a>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center gap-8 text-sm font-bold">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                onClick={(e) => handleNavClick(e, link)}
                                className="text-muted-foreground hover:text-primary transition-all duration-300 relative group py-2"
                            >
                                {link.name}
                                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
                            </a>
                        ))}

                        {/* Information Dropdown */}
                        <div 
                            className="relative"
                            onMouseEnter={() => setInfoOpen(true)}
                            onMouseLeave={() => setInfoOpen(false)}
                        >
                            <DropdownMenu open={infoOpen} onOpenChange={setInfoOpen} modal={false}>
                                <DropdownMenuTrigger asChild>
                                    <button className="text-muted-foreground hover:text-primary transition-all duration-300 flex items-center gap-1 group py-2 focus:outline-none">
                                        Informasi
                                        <ChevronDown className={cn("h-3.5 w-3.5 transition-transform duration-300", infoOpen && "rotate-180")} />
                                    </button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent className="w-56 mt-0 p-2 rounded-2xl shadow-2xl border-border/50 bg-background/95 backdrop-blur-xl animate-in fade-in zoom-in-95 duration-200" align="start">
                                    <DropdownMenuLabel className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] px-4 py-2">
                                        Pusat Informasi
                                    </DropdownMenuLabel>
                                    <DropdownMenuSeparator className="opacity-50" />
                                    <div className="p-1 space-y-1">
                                        {infoLinks.map((link) => (
                                            <DropdownMenuItem key={link.name} asChild className="rounded-xl cursor-pointer py-2.5 focus:bg-primary/5 focus:text-primary transition-all">
                                                <a href={link.href} className="flex items-center w-full">
                                                    <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center mr-3">
                                                        <link.icon className="h-4 w-4" />
                                                    </div>
                                                    <span className="font-bold text-sm">{link.name}</span>
                                                </a>
                                            </DropdownMenuItem>
                                        ))}
                                    </div>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>
                    </div>

                    {/* User Actions */}
                    <div className="flex items-center gap-3 md:gap-4">
                        {user ? (
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <button className="flex items-center gap-2 p-1 pr-3 rounded-full border border-border/50 bg-background/50 backdrop-blur-sm hover:border-primary/30 transition-all shadow-sm group">
                                        <Avatar className="h-8 w-8 md:h-9 md:w-9 border border-primary/10">
                                            <AvatarImage src={user.profile_photo_url} alt={user.name} />
                                            <AvatarFallback className="bg-primary/10 text-primary font-bold text-xs">
                                                {user.name?.split(' ').map((n) => n[0]).join('').toUpperCase().substring(0, 2) || 'U'}
                                            </AvatarFallback>
                                        </Avatar>
                                        <div className="hidden sm:flex flex-col items-start leading-none">
                                            <span className="text-[11px] font-black text-foreground">{user.name?.split(' ')[0]}</span>
                                            <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider">
                                                {user.role === 'student' ? 'Mahasiswa Aktif' : 
                                                 user.role === 'lecturer' ? 'Dosen Pengampu' : 
                                                 user.role === 'admin' ? 'Admin Sistem' : user.role}
                                            </span>
                                        </div>
                                        <ChevronDown className="h-3 w-3 text-muted-foreground group-hover:text-primary transition-colors" />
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
                                    variant="outline" 
                                    size="sm" 
                                    className="font-black px-4 sm:px-6 rounded-full border-primary/20 text-primary bg-primary/5 hover:bg-primary hover:text-white shadow-sm hover:shadow-primary/20 transition-all duration-300 text-[10px] sm:text-xs h-9"
                                >
                                    Login / Register
                                </Button>
                            </a>
                        )}
                        
                        <img
                            src="/images/MASTER-LOGO-POLBAN.png"
                            alt="Logo Polban"
                            className="hidden sm:block w-8 h-8 md:w-10 md:h-10 object-contain ml-1"
                        />

                        {/* Mobile Menu Toggle */}
                        <Button 
                            variant="ghost" 
                            size="icon" 
                            className="lg:hidden text-foreground"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        >
                            {mobileMenuOpen ? <X /> : <Menu />}
                        </Button>
                    </div>
                </div>
            </div>

            {/* Mobile Navigation Menu */}
            <div className={cn(
                "fixed inset-x-0 top-[64px] md:top-[80px] bg-background/95 backdrop-blur-xl border-b border-border p-6 lg:hidden transition-all duration-300 origin-top",
                mobileMenuOpen ? "scale-y-100 opacity-100" : "scale-y-0 opacity-0 pointer-events-none"
            )}>
                <div className="flex flex-col gap-4">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            onClick={(e) => handleNavClick(e, link)}
                            className="text-lg font-bold text-foreground hover:text-primary transition-colors px-4 py-2 rounded-xl hover:bg-primary/5"
                        >
                            {link.name}
                        </a>
                    ))}
                    
                    <div className="pt-2 mt-2 border-t border-border/50">
                        <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest px-4 mb-2">Informasi</p>
                        {infoLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="flex items-center gap-3 text-lg font-bold text-foreground hover:text-primary transition-colors px-4 py-3 rounded-xl hover:bg-primary/5"
                            >
                                <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
                                    <link.icon className="h-4 w-4" />
                                </div>
                                {link.name}
                            </a>
                        ))}
                    </div>
                    {!user && (
                        <a href="/login" className="mt-4">
                            <Button className="w-full font-black rounded-xl h-12">Login / Register</Button>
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
