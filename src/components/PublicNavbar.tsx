"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  ShieldCheck,
  QrCode,
  Menu,
  X,
  LogIn,
  LayoutDashboard,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { QrScannerModal } from "./QrScannerModal";

interface PublicNavbarProps {
  isAuthenticated?: boolean;
  userName?: string | null;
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
}: PublicNavbarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <img
              src="/images/LOGO_JTE.png"
              alt="Logo JTE Polban"
              className="h-10 w-10 rounded-xl border border-slate-200 bg-white object-contain p-1"
            />
            <div className="leading-tight">
              <span className="block font-heading text-sm font-bold tracking-tight text-slate-900">
                K3 LMS Polban
              </span>
              <span className="block text-xs text-slate-500">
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
                  className={cn(
                    "inline-flex min-h-[44px] items-center rounded-lg px-3.5 text-sm font-medium transition-colors",
                    active
                      ? "bg-red-50 text-red-700"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-2.5 md:flex">
            <button
              type="button"
              onClick={() => setQrOpen(true)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 text-sm font-medium text-slate-700 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-700"
            >
              <QrCode className="h-4 w-4 text-red-600" />
              Scan QR
            </button>

            {isAuthenticated ? (
              <Link
                href="/dashboard"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-red-600 px-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-red-700"
              >
                <LayoutDashboard className="h-4 w-4" />
                <span>{userName ? `LMS (${userName.split(" ")[0]})` : "Buka LMS"}</span>
              </Link>
            ) : (
              <Link
                href="/login"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-red-600 px-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-red-700"
              >
                <LogIn className="h-4 w-4" />
                Masuk LMS
              </Link>
            )}
            <img
              src="/images/MASTER-LOGO-POLBAN.png"
              alt="Logo Polban"
              className="h-9 w-9 object-contain"
            />
          </div>

          <button
            type="button"
            aria-label="Toggle Menu"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-slate-200 text-slate-700 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-3 md:hidden">
            <div className="flex flex-col gap-1">
              {navLinks.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium",
                      active
                        ? "bg-red-50 text-red-700"
                        : "text-slate-700 hover:bg-slate-100"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <div className="mt-2 grid grid-cols-2 gap-2 border-t border-slate-100 pt-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    setQrOpen(true);
                  }}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-200 text-sm font-medium text-slate-700"
                >
                  <QrCode className="h-4 w-4 text-red-600" />
                  Scan QR
                </button>
                <Link
                  href={isAuthenticated ? "/dashboard" : "/login"}
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-red-600 text-sm font-semibold text-white"
                >
                  {isAuthenticated ? "Buka LMS" : "Masuk LMS"}
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      <QrScannerModal open={qrOpen} onClose={() => setQrOpen(false)} />
    </>
  );
}
