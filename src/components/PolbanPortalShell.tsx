"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  BookOpen,
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  FileText,
  HelpCircle,
  Home,
  Info,
  LayoutDashboard,
  LogIn,
  LogOut,
  Menu,
  PlayCircle,
  SlidersHorizontal,
  User as UserIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { SessionPayload } from "@/lib/auth";

interface PolbanPortalShellProps {
  session: SessionPayload | null;
  pageTitle: string;
  breadcrumb: string;
  children: React.ReactNode;
}

export function PolbanPortalShell({
  session,
  pageTitle,
  breadcrumb,
  children,
}: PolbanPortalShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  const isAuth = Boolean(session);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const publicNav = [
    { href: "/", label: "Beranda", icon: Home },
    { href: "/video-safety", label: "Video Safety", icon: PlayCircle },
    { href: "/dokumentasi", label: "Download Dokumen", icon: FileText },
    { href: "/pusat-bantuan", label: "Pusat Bantuan", icon: HelpCircle },
    { href: "/tentang", label: "Tentang Lab", icon: Info },
  ];

  const lmsNav = session
    ? [
        ...(session.role === "ADMIN"
          ? [{ href: "/admin", label: "Panel Admin LMS", icon: SlidersHorizontal }]
          : []),
        {
          href: "/dashboard",
          label:
            session.role === "LECTURER"
              ? "Gradebook Dosen"
              : "Dashboard Mahasiswa",
          icon: LayoutDashboard,
        },
        { href: "/kelas-pembelajaran", label: "Kelas Pembelajaran", icon: BookOpen },
        { href: "/kalender", label: "Jadwal Praktikum", icon: CalendarDays },
        { href: "/video-safety", label: "Video Safety", icon: PlayCircle },
        { href: "/dokumentasi", label: "Download Dokumen", icon: FileText },
        { href: "/pusat-bantuan", label: "Pusat Bantuan", icon: HelpCircle },
      ]
    : publicNav;

  async function handleLogout() {
    setProfileMenuOpen(false);
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  const dashboardHref = session?.role === "ADMIN" ? "/admin" : "/dashboard";
  const dashboardLabel =
    session?.role === "ADMIN"
      ? "Dashboard Admin"
      : session?.role === "LECTURER"
        ? "Dashboard Dosen"
        : "Dashboard Mahasiswa";

  return (
    <div className="flex min-h-screen flex-col bg-[#ECF0F5] text-slate-900">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 flex h-14 w-full items-stretch shadow-sm">
        {/* Top-Left White Brand Box */}
        <Link
          href="/"
          className={cn(
            "flex shrink-0 items-center gap-2.5 border-b border-slate-200 bg-white px-4 transition-all",
            sidebarOpen ? "w-60" : "w-16 justify-center lg:w-60 lg:justify-start"
          )}
        >
          <img
            src="/images/MASTER-LOGO-POLBAN.png"
            alt="Logo Polban"
            className="h-8 w-8 shrink-0 object-contain"
          />
          <div className="hidden leading-tight sm:block">
            <span className="block font-heading text-xs font-bold uppercase tracking-tight text-slate-900">
              Politeknik Negeri Bandung
            </span>
            <span className="block text-[10px] font-semibold text-red-600">
              K3 LMS Teknik Elektro
            </span>
          </div>
        </Link>

        {/* Top-Right K3 Red Header Strip */}
        <div className="flex flex-1 items-center justify-between bg-red-600 px-4 text-white">
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Toggle Sidebar"
              onClick={() => {
                if (window.innerWidth < 1024) {
                  setMobileDrawerOpen(!mobileDrawerOpen);
                } else {
                  setSidebarOpen(!sidebarOpen);
                }
              }}
              className="inline-flex h-10 w-10 items-center justify-center rounded text-white/90 hover:bg-red-700 hover:text-white"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>

          <div className="flex items-center gap-3" ref={profileRef}>
            {isAuth && session ? (
              <div className="relative">
                <button
                  type="button"
                  aria-label="Menu Akun"
                  onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                  className="flex items-center gap-2.5 rounded-full border border-white/30 bg-white px-3 py-1.5 text-left text-slate-800 shadow-sm transition-colors hover:bg-red-50"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-600">
                    <UserIcon className="h-4 w-4" />
                  </span>
                  <div className="hidden leading-tight sm:block">
                    <span className="block max-w-[140px] truncate text-xs font-semibold text-slate-900">
                      {session.name}
                    </span>
                    <span className="block max-w-[140px] truncate text-[11px] text-slate-500">
                      {session.email}
                    </span>
                  </div>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 text-slate-400 transition-transform",
                      profileMenuOpen && "rotate-180"
                    )}
                  />
                </button>

                {profileMenuOpen && (
                  <div className="absolute right-0 mt-2 w-64 overflow-hidden rounded-xl border border-slate-200 bg-white text-slate-800 shadow-lg">
                    <div className="border-b border-slate-100 px-4 py-3">
                      <p className="truncate text-sm font-semibold text-slate-900">
                        {session.name}
                      </p>
                      <p className="truncate text-xs text-slate-500">
                        {session.email}
                      </p>
                    </div>

                    <div className="py-1.5">
                      <Link
                        href={dashboardHref}
                        onClick={() => setProfileMenuOpen(false)}
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50"
                      >
                        <Home className="h-4 w-4 text-slate-500" />
                        {dashboardLabel}
                      </Link>
                      <Link
                        href="/dashboard"
                        onClick={() => setProfileMenuOpen(false)}
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50"
                      >
                        <UserIcon className="h-4 w-4 text-slate-500" />
                        Profil
                      </Link>
                    </div>

                    <div className="border-t border-slate-100 py-1.5">
                      <button
                        type="button"
                        onClick={handleLogout}
                        className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-slate-600 hover:bg-red-50 hover:text-red-700"
                      >
                        <LogOut className="h-4 w-4 text-slate-400" />
                        Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                href="/login"
                className="inline-flex h-9 items-center gap-1.5 rounded bg-white px-4 text-xs font-bold text-red-700 shadow-sm hover:bg-red-50"
              >
                <LogIn className="h-3.5 w-3.5" />
                Login
              </Link>
            )}
          </div>
        </div>
      </header>

      <div className="relative flex flex-1">
        {/* Mobile Backdrop */}
        {mobileDrawerOpen && (
          <div
            onClick={() => setMobileDrawerOpen(false)}
            className="fixed inset-0 z-30 bg-slate-900/50 lg:hidden"
          />
        )}

        {/* Dark Charcoal AdminLTE Sidebar */}
        <aside
          className={cn(
            "fixed bottom-0 left-0 top-14 z-30 flex w-60 flex-col bg-[#222D32] text-[#B8C7CE] transition-transform duration-200 lg:static lg:translate-x-0",
            mobileDrawerOpen ? "translate-x-0" : "-translate-x-full",
            !sidebarOpen && "lg:hidden"
          )}
        >
          <div className="bg-[#1A2226] px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-[#4B646F]">
            NAVIGASI
          </div>

          <nav className="flex-1 overflow-y-auto py-1">
            {lmsNav.map((item) => {
              const Icon = item.icon;
              const active =
                pathname === item.href ||
                (item.href === "/dashboard" && pathname.startsWith("/praktikum"));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileDrawerOpen(false)}
                  className={cn(
                    "flex min-h-[44px] items-center justify-between border-l-4 px-4 text-[13px] transition-colors",
                    active
                      ? "border-red-600 bg-[#1E282C] font-semibold text-white"
                      : "border-transparent hover:bg-[#1E282C] hover:text-white"
                  )}
                >
                  <span className="flex items-center gap-3">
                    <Icon className="h-4 w-4 shrink-0" />
                    {item.label}
                  </span>
                  <ChevronLeft className="h-3.5 w-3.5 opacity-60" />
                </Link>
              );
            })}

            {isAuth ? (
              <button
                type="button"
                onClick={handleLogout}
                className="flex min-h-[44px] w-full items-center justify-between border-l-4 border-transparent px-4 text-[13px] text-[#B8C7CE] transition-colors hover:bg-[#1E282C] hover:text-white"
              >
                <span className="flex items-center gap-3">
                  <LogOut className="h-4 w-4 shrink-0" />
                  Sign Out
                </span>
                <ChevronLeft className="h-3.5 w-3.5 opacity-60" />
              </button>
            ) : (
              <Link
                href="/login"
                onClick={() => setMobileDrawerOpen(false)}
                className="flex min-h-[44px] items-center justify-between border-l-4 border-transparent px-4 text-[13px] text-[#B8C7CE] transition-colors hover:bg-[#1E282C] hover:text-white"
              >
                <span className="flex items-center gap-3">
                  <LogIn className="h-4 w-4 shrink-0" />
                  Login
                </span>
                <ChevronLeft className="h-3.5 w-3.5 opacity-60" />
              </Link>
            )}
          </nav>
        </aside>

        {/* Main Content + Footer */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Page Header + Breadcrumb */}
          <div className="flex flex-col justify-between gap-2 px-5 pt-5 sm:flex-row sm:items-center">
            <h1 className="font-heading text-xl font-medium text-slate-800 sm:text-2xl">
              {pageTitle}
            </h1>
            <div className="flex items-center gap-1.5 text-xs text-slate-500">
              <Home className="h-3.5 w-3.5 text-slate-600" />
              <Link href="/" className="hover:text-red-600">
                Home
              </Link>
              <ChevronRight className="h-3 w-3" />
              <span className="font-medium text-slate-700">{breadcrumb}</span>
            </div>
          </div>

          <main className="flex-1 p-5">{children}</main>

          <footer className="flex flex-col items-center justify-between gap-2 border-t border-slate-200 bg-white px-5 py-3.5 text-xs text-slate-500 sm:flex-row">
            <p>
              <strong className="text-slate-700">
                Copyright © 2026 K3 LMS Lab Listrik Polban.
              </strong>{" "}
              All rights reserved.
            </p>
            <span className="font-mono text-slate-500">Version 2.0</span>
          </footer>
        </div>
      </div>
    </div>
  );
}
