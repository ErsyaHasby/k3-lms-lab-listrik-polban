"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  BookOpen,
  CalendarDays,
  ChevronDown,
  ClipboardList,
  FileSpreadsheet,
  FlaskConical,
  HelpCircle,
  Home,
  LogOut,
  Menu,
  Moon,
  PlayCircle,
  Search,
  Sun,
  User as UserIcon,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { SessionPayload } from "@/lib/auth";

interface LmsShellProps {
  user: SessionPayload;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

interface NavItem {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  matchPrefix?: string;
}

const primaryItems: NavItem[] = [
  { href: "/dashboard", label: "Beranda", icon: Home },
  { href: "/logbook", label: "Logbook", icon: FileSpreadsheet },
];

const learningItems: NavItem[] = [
  {
    href: "/lab-praktikum",
    label: "Lab Praktikum",
    icon: FlaskConical,
    matchPrefix: "/praktikum",
  },
  {
    href: "/kelas-pembelajaran",
    label: "Kelas Pembelajaran",
    icon: BookOpen,
  },
  {
    href: "/tugas",
    label: "Tugas",
    icon: ClipboardList,
  },
  { href: "/kalender", label: "Kalender Praktikum", icon: CalendarDays },
  { href: "/dashboard/video-safety", label: "Video Safety", icon: PlayCircle },
];

const accountItems: NavItem[] = [
  { href: "/profil", label: "Profil", icon: UserIcon },
  { href: "/dashboard/pusat-bantuan", label: "Pusat Bantuan", icon: HelpCircle },
];

export function LmsShell({ user, title, subtitle, children }: LmsShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const profileRef = useRef<HTMLDivElement>(null);
  const profileButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark-lms"));
  }, []);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && profileOpen) {
        setProfileOpen(false);
        profileButtonRef.current?.focus();
      }
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [profileOpen]);

  function toggleTheme() {
    const nextDark = !isDark;
    setIsDark(nextDark);
    localStorage.setItem("k3_lms_theme", nextDark ? "dark" : "light");
    if (nextDark) {
      document.documentElement.classList.add("dark-lms");
    } else {
      document.documentElement.classList.remove("dark-lms");
    }
  }

  async function handleLogout() {
    setProfileOpen(false);
    setMobileDrawerOpen(false);
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (!trimmed) return;
    setMobileDrawerOpen(false);
    router.push(`/kelas-pembelajaran?q=${encodeURIComponent(trimmed)}`);
  }

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filterBySearch = (items: NavItem[]) =>
    normalizedQuery
      ? items.filter((item) =>
          item.label.toLowerCase().includes(normalizedQuery)
        )
      : items;

  const isItemActive = (item: NavItem) => {
    if (pathname === item.href) return true;
    if (item.matchPrefix && pathname.startsWith(item.matchPrefix)) return true;
    return false;
  };

  const roleLabel =
    user.role === "ADMIN"
      ? "Admin"
      : user.role === "LECTURER"
        ? "Dosen"
        : "Mahasiswa";

  const renderNavItem = (item: NavItem) => {
    const Icon = item.icon;
    const active = isItemActive(item);
    return (
      <Link
        key={item.href}
        href={item.href}
        aria-current={active ? "page" : undefined}
        onClick={() => setMobileDrawerOpen(false)}
        className={cn(
          "group flex min-h-[42px] items-center gap-3 rounded-xl px-3 text-[13.5px] transition-colors",
          active
            ? "bg-red-50/90 font-semibold text-red-700"
            : "font-medium text-slate-600 hover:bg-slate-100/80 hover:text-slate-900"
        )}
      >
        <Icon
          aria-hidden="true"
          className={cn(
            "h-[18px] w-[18px] shrink-0 transition-colors",
            active
              ? "text-red-600"
              : "text-slate-400 group-hover:text-slate-700"
          )}
        />
        <span className="truncate">{item.label}</span>
      </Link>
    );
  };

  const sidebarContent = (
    <div className="flex h-full flex-col bg-white">
      {/* Brand Header (Gradient style) */}
      <div className="flex items-center justify-between px-5 pb-3 pt-5">
        <Link
          href="/dashboard"
          onClick={() => setMobileDrawerOpen(false)}
          className="flex items-center gap-2.5"
        >
          <span className="font-heading text-xl font-extrabold tracking-tight text-slate-900">
            K3 Lab
          </span>
          <img
            src="/images/MASTER-LOGO-POLBAN.png"
            alt="Logo Polban"
            width={28}
            height={28}
            className="h-7 w-7 shrink-0 object-contain"
          />
        </Link>
        <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
          {roleLabel}
          <ChevronDown className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
        </span>
      </div>

      {/* Search Bar */}
      <form onSubmit={handleSearchSubmit} className="px-4 pb-4">
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari topik, materi, menu"
            aria-label="Cari topik, materi, atau menu"
            className="h-9 w-full rounded-xl border border-slate-200/80 bg-slate-100/80 pl-8 pr-3 text-xs text-slate-800 placeholder:text-slate-400 focus:border-red-300 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-100"
          />
        </div>
      </form>

      {/* Scrollable Navigation */}
      <nav
        aria-label="Navigasi LMS"
        className="flex-1 space-y-5 overflow-y-auto px-3 pb-4"
      >
        <div className="space-y-1">
          {filterBySearch(primaryItems).map(renderNavItem)}
        </div>

        {filterBySearch(learningItems).length > 0 && (
          <div>
            <p className="mb-1.5 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Belajar
            </p>
            <div className="space-y-1">
              {filterBySearch(learningItems).map(renderNavItem)}
            </div>
          </div>
        )}

        {filterBySearch(accountItems).length > 0 && (
          <div>
            <p className="mb-1.5 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Akun
            </p>
            <div className="space-y-1">
              {filterBySearch(accountItems).map(renderNavItem)}
            </div>
          </div>
        )}
      </nav>

      {/* Bottom Pinned Logout Button (Gradient CTA style) */}
      <div className="border-t border-slate-100 p-4">
        <button
          type="button"
          onClick={handleLogout}
          className="flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 px-4 text-sm font-semibold text-white shadow-sm transition-all hover:from-red-700 hover:to-rose-700"
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
          Logout
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Desktop Fixed Left Sidebar */}
      <aside
        className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-slate-200/80 bg-white lg:block"
        aria-label="Sidebar LMS"
      >
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileDrawerOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs"
            onClick={() => setMobileDrawerOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 flex h-full w-72 max-w-[85vw] flex-col border-r border-slate-200 bg-white shadow-xl">
            <button
              type="button"
              onClick={() => setMobileDrawerOpen(false)}
              aria-label="Tutup menu"
              className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-h-screen flex-col lg:pl-64">
        {/* Top Bar */}
        <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/95 backdrop-blur-sm">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
            <div className="flex min-w-0 items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(true)}
                aria-label="Buka menu navigasi"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 lg:hidden"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
              <div className="min-w-0">
                <h1 className="truncate font-heading text-lg font-bold text-slate-900 sm:text-xl">
                  {title}
                </h1>
                {subtitle && (
                  <p className="truncate text-xs text-slate-500">{subtitle}</p>
                )}
              </div>
            </div>

            <div className="hidden shrink-0 items-center gap-2 sm:flex" ref={profileRef}>
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={isDark ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
                aria-pressed={isDark}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900"
              >
                {isDark ? (
                  <Sun className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Moon className="h-4 w-4" aria-hidden="true" />
                )}
              </button>

              <div className="relative">
                <button
                  ref={profileButtonRef}
                  type="button"
                  aria-label="Menu akun pengguna"
                  aria-expanded={profileOpen}
                  aria-haspopup="menu"
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex min-h-[44px] items-center gap-2.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-left shadow-sm transition-colors hover:border-red-200 hover:bg-red-50/40"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-600">
                    <UserIcon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="leading-tight">
                    <span className="block max-w-[140px] truncate text-xs font-semibold text-slate-900">
                      {user.name || "Pengguna"}
                    </span>
                    <span className="block max-w-[140px] truncate text-[11px] text-slate-600">
                      {user.email || ""}
                    </span>
                  </div>
                  <ChevronDown
                    aria-hidden="true"
                    className={cn(
                      "h-4 w-4 text-slate-500 transition-transform",
                      profileOpen && "rotate-180"
                    )}
                  />
                </button>

                {profileOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 mt-2 w-64 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg"
                  >
                    <div className="border-b border-slate-100 px-4 py-3">
                      <p className="truncate text-sm font-semibold text-slate-900">
                        {user.name || "Pengguna"}
                      </p>
                      <p className="truncate text-xs text-slate-600">
                        {user.email || ""}
                      </p>
                    </div>
                    <div className="py-1.5">
                      <Link
                        role="menuitem"
                        href="/"
                        onClick={() => setProfileOpen(false)}
                        className="flex min-h-[44px] items-center gap-3 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
                      >
                        <Home className="h-4 w-4 text-slate-500" aria-hidden="true" />
                        Kembali ke Beranda
                      </Link>
                      <Link
                        role="menuitem"
                        href="/profil"
                        onClick={() => setProfileOpen(false)}
                        className="flex min-h-[44px] items-center gap-3 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
                      >
                        <UserIcon className="h-4 w-4 text-slate-500" aria-hidden="true" />
                        Profil
                      </Link>
                    </div>
                    <div className="border-t border-slate-100 py-1.5">
                      <button
                        role="menuitem"
                        type="button"
                        onClick={handleLogout}
                        className="flex min-h-[44px] w-full items-center gap-3 px-4 py-2 text-left text-sm text-slate-700 hover:bg-red-50 hover:text-red-700"
                      >
                        <LogOut className="h-4 w-4 text-slate-500" aria-hidden="true" />
                        Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        <main id="main-content" className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}
