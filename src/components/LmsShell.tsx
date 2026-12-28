"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  BookOpen,
  CalendarDays,
  LayoutDashboard,
  LogOut,
  PlayCircle,
  QrCode,
  ShieldCheck,
  SlidersHorizontal,
  HelpCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { SessionPayload } from "@/lib/auth";
import { QrScannerModal } from "./QrScannerModal";

interface LmsShellProps {
  user: SessionPayload;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export function LmsShell({ user, title, subtitle, children }: LmsShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [qrOpen, setQrOpen] = useState(false);

  const navItems = [
    {
      href: "/dashboard",
      label: user.role === "LECTURER" ? "Gradebook & Monitoring" : "Beranda LMS",
      icon: LayoutDashboard,
    },
    {
      href: "/kelas-pembelajaran",
      label: "Kelas Pembelajaran",
      icon: BookOpen,
    },
    {
      href: "/kalender",
      label: "Kalender Praktikum",
      icon: CalendarDays,
    },
    {
      href: "/video-safety",
      label: "Video Safety",
      icon: PlayCircle,
    },
    {
      href: "/pusat-bantuan",
      label: "Pusat Bantuan",
      icon: HelpCircle,
    },
  ];

  if (user.role === "ADMIN") {
    navItems.unshift({
      href: "/admin",
      label: "Panel Admin LMS",
      icon: SlidersHorizontal,
    });
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  const roleBadge =
    user.role === "ADMIN"
      ? "Admin Lab"
      : user.role === "LECTURER"
        ? "Dosen Pengampu"
        : `Mahasiswa${user.kelas ? ` · ${user.kelas}` : ""}`;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="flex min-h-screen">
        {/* Desktop Sidebar */}
        <aside className="hidden w-64 shrink-0 flex-col border-r border-slate-200 bg-white lg:flex">
          <div className="flex h-16 items-center gap-3 border-b border-slate-100 px-5">
            <Link href="/" className="flex items-center gap-2.5">
              <img
                src="/images/LOGO_JTE.png"
                alt="Logo JTE Polban"
                className="h-9 w-9 rounded-xl border border-slate-200 bg-white object-contain p-1"
              />
              <div className="leading-tight">
                <span className="block font-heading text-sm font-bold text-slate-900">
                  K3 LMS Polban
                </span>
                <span className="block text-[11px] text-slate-500">
                  Lab Teknik Elektro
                </span>
              </div>
            </Link>
          </div>

          <div className="p-4">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <p className="truncate text-sm font-semibold text-slate-900">
                {user.name}
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-slate-500">
                {user.nimNip}
              </p>
              <span className="mt-2 inline-block rounded-md bg-red-50 px-2 py-0.5 text-[11px] font-semibold text-red-700">
                {roleBadge}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setQrOpen(true)}
              className="mt-3 flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3 text-xs font-semibold text-red-700 transition-colors hover:bg-red-600 hover:text-white"
            >
              <QrCode className="h-4 w-4" />
              Scan QR Meja Lab
            </button>
          </div>

          <nav className="flex-1 space-y-1 px-3">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active =
                pathname === item.href ||
                (item.href === "/dashboard" && pathname.startsWith("/praktikum"));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex min-h-[44px] items-center gap-3 rounded-xl px-3.5 text-sm font-medium transition-colors",
                    active
                      ? "bg-red-50 font-semibold text-red-700"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  )}
                >
                  <Icon
                    className={cn(
                      "h-4 w-4 shrink-0",
                      active ? "text-red-600" : "text-slate-400"
                    )}
                  />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="border-t border-slate-100 p-3">
            <button
              type="button"
              onClick={handleLogout}
              className="flex min-h-[44px] w-full items-center gap-3 rounded-xl px-3.5 text-sm font-medium text-slate-600 transition-colors hover:bg-red-50 hover:text-red-700"
            >
              <LogOut className="h-4 w-4" />
              Keluar
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex flex-1 flex-col pb-20 lg:pb-0">
          <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur sm:px-6 lg:px-8">
            <div>
              <h1 className="font-heading text-base font-bold text-slate-900 sm:text-lg">
                {title}
              </h1>
              {subtitle && (
                <p className="hidden text-xs text-slate-500 sm:block">
                  {subtitle}
                </p>
              )}
            </div>

            <div className="flex items-center gap-2 lg:hidden">
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-200 px-3 text-xs font-medium text-slate-700"
              >
                <LogOut className="h-3.5 w-3.5" />
                Keluar
              </button>
            </div>
          </header>

          <main className="mx-auto w-full max-w-7xl flex-1 p-4 sm:p-6 lg:p-8">
            {children}
          </main>
        </div>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 flex h-16 items-center justify-around border-t border-slate-200 bg-white px-2 lg:hidden">
        <Link
          href="/dashboard"
          className={cn(
            "flex flex-col items-center gap-0.5 px-2 py-1 text-[11px] font-medium",
            pathname === "/dashboard" ? "text-red-600" : "text-slate-500"
          )}
        >
          <LayoutDashboard className="h-5 w-5" />
          LMS
        </Link>
        <Link
          href="/kelas-pembelajaran"
          className={cn(
            "flex flex-col items-center gap-0.5 px-2 py-1 text-[11px] font-medium",
            pathname === "/kelas-pembelajaran" ? "text-red-600" : "text-slate-500"
          )}
        >
          <BookOpen className="h-5 w-5" />
          Materi
        </Link>
        <button
          type="button"
          onClick={() => setQrOpen(true)}
          aria-label="Scan QR Meja Lab"
          className="-mt-5 flex h-12 w-12 items-center justify-center rounded-full bg-red-600 text-white shadow-lg"
        >
          <QrCode className="h-5 w-5" />
        </button>
        <Link
          href="/kalender"
          className={cn(
            "flex flex-col items-center gap-0.5 px-2 py-1 text-[11px] font-medium",
            pathname === "/kalender" ? "text-red-600" : "text-slate-500"
          )}
        >
          <CalendarDays className="h-5 w-5" />
          Jadwal
        </Link>
        <Link
          href={user.role === "ADMIN" ? "/admin" : "/pusat-bantuan"}
          className="flex flex-col items-center gap-0.5 px-2 py-1 text-[11px] font-medium text-slate-500"
        >
          <HelpCircle className="h-5 w-5" />
          {user.role === "ADMIN" ? "Admin" : "Bantuan"}
        </Link>
      </nav>

      <QrScannerModal open={qrOpen} onClose={() => setQrOpen(false)} />
    </div>
  );
}
