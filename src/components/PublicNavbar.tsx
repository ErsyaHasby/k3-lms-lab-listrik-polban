"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  ChevronDown,
  Home,
  LogIn,
  LogOut,
  Menu,
  Moon,
  Sun,
  User as UserIcon,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface PublicNavbarProps {
  isAuthenticated?: boolean;
  userName?: string | null;
  userEmail?: string | null;
  userRole?: string | null;
}

const navLinks = [
  { href: "/", label: "Beranda" },
  { href: "/video-safety", label: "Video Safety" },
  { href: "/dokumentasi", label: "Dokumentasi" },
  { href: "/pusat-bantuan", label: "Pusat Bantuan" },
  { href: "/tentang", label: "Tentang" },
];

export function PublicNavbar({
  isAuthenticated = false,
  userName,
  userEmail,
  userRole,
}: PublicNavbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);
  const profileButtonRef = useRef<HTMLButtonElement>(null);
  const mobileButtonRef = useRef<HTMLButtonElement>(null);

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
      if (e.key === "Escape") {
        if (profileOpen) {
          setProfileOpen(false);
          profileButtonRef.current?.focus();
        }
        if (mobileOpen) {
          setMobileOpen(false);
          mobileButtonRef.current?.focus();
        }
      }
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [profileOpen, mobileOpen]);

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
    setMobileOpen(false);
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  const isInsideLms =
    pathname.startsWith("/dashboard") ||
    pathname.startsWith("/praktikum") ||
    pathname.startsWith("/kelas-pembelajaran") ||
    pathname.startsWith("/kalender") ||
    pathname.startsWith("/admin");

  const dashboardHref = userRole === "ADMIN" ? "/admin" : "/dashboard";
  const dashboardLabel =
    userRole === "ADMIN"
      ? "Dashboard Admin"
      : userRole === "LECTURER"
        ? "Dashboard Dosen"
        : "Dashboard Mahasiswa";

  const primaryMenuHref = isInsideLms ? "/" : dashboardHref;
  const primaryMenuLabel = isInsideLms ? "Kembali ke Beranda" : dashboardLabel;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-red-600 focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Lewati ke konten utama
      </a>

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex min-h-[44px] items-center gap-3">
          <img
            src="/images/LOGO_JTE.png"
            alt="Logo JTE Polban"
            width={40}
            height={40}
            className="h-10 w-10 rounded-xl border border-slate-200 bg-white object-contain p-1"
          />
          <div className="leading-tight">
            <span className="block font-heading text-sm font-bold tracking-tight text-slate-900">
              K3 LMS Polban
            </span>
            <span className="block text-xs text-slate-600">
              Lab Teknik Elektro
            </span>
          </div>
        </Link>

        <nav
          aria-label="Navigasi Utama"
          className="hidden items-center gap-1 md:flex"
        >
          {navLinks.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex min-h-[44px] items-center rounded-lg px-3.5 text-sm font-medium transition-colors",
                  active
                    ? "bg-red-50 font-semibold text-red-700"
                    : "text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 md:flex" ref={profileRef}>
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

          {isAuthenticated ? (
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
                    {userName || "Pengguna"}
                  </span>
                  <span className="block max-w-[140px] truncate text-[11px] text-slate-600">
                    {userEmail || ""}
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
                      {userName || "Pengguna"}
                    </p>
                    <p className="truncate text-xs text-slate-600">
                      {userEmail || ""}
                    </p>
                  </div>
                  <div className="py-1.5">
                    <Link
                      role="menuitem"
                      href={primaryMenuHref}
                      onClick={() => setProfileOpen(false)}
                      className="flex min-h-[44px] items-center gap-3 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
                    >
                      <Home className="h-4 w-4 text-slate-500" aria-hidden="true" />
                      {primaryMenuLabel}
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
          ) : (
            <Link
              href="/login"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-red-600 px-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-red-700"
            >
              <LogIn className="h-4 w-4" aria-hidden="true" />
              Login
            </Link>
          )}
          <img
            src="/images/MASTER-LOGO-POLBAN.png"
            alt="Logo Polban"
            width={36}
            height={36}
            className="h-9 w-9 object-contain"
          />
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
            aria-pressed={isDark}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700"
          >
            {isDark ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            ref={mobileButtonRef}
            type="button"
            aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-primary-nav"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-lg border border-slate-200 px-2.5 text-xs font-semibold text-slate-700"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
            <span>Menu</span>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-primary-nav"
          aria-label="Navigasi Mobile"
          className="border-t border-slate-200 bg-white px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium",
                    active
                      ? "bg-red-50 font-semibold text-red-700"
                      : "text-slate-700 hover:bg-slate-100"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="mt-2 flex flex-col gap-2 border-t border-slate-100 pt-3">
              <Link
                href={isAuthenticated ? dashboardHref : "/login"}
                onClick={() => setMobileOpen(false)}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-red-600 text-sm font-semibold text-white hover:bg-red-700"
              >
                {isAuthenticated ? dashboardLabel : "Login"}
              </Link>
              {isAuthenticated && (
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-slate-200 text-sm font-medium text-slate-700 hover:bg-red-50 hover:text-red-700"
                >
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                  Logout
                </button>
              )}
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
