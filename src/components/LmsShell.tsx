"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  BookOpen,
  CalendarDays,
  ChevronDown,
  HelpCircle,
  LayoutDashboard,
  LogOut,
  PlayCircle,
  SlidersHorizontal,
  User as UserIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { SessionPayload } from "@/lib/auth";
import { PublicNavbar } from "./PublicNavbar";

interface LmsShellProps {
  user: SessionPayload;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export function LmsShell({ user, title, subtitle, children }: LmsShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const menuItems = [
    ...(user.role === "ADMIN"
      ? [{ href: "/admin", label: "Panel Admin LMS", icon: SlidersHorizontal }]
      : []),
    {
      href: "/dashboard",
      label: user.role === "LECTURER" ? "Gradebook Dosen" : "Beranda LMS",
      icon: LayoutDashboard,
    },
    { href: "/kelas-pembelajaran", label: "Kelas Pembelajaran", icon: BookOpen },
    { href: "/kalender", label: "Kalender Praktikum", icon: CalendarDays },
    { href: "/dashboard/video-safety", label: "Video Safety", icon: PlayCircle },
    { href: "/profil", label: "Profil", icon: UserIcon },
    { href: "/dashboard/pusat-bantuan", label: "Pusat Bantuan", icon: HelpCircle },
  ];

  const activeItem =
    menuItems.find(
      (item) =>
        pathname === item.href ||
        (item.href === "/dashboard" && pathname.startsWith("/praktikum"))
    ) ?? menuItems[0];

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  const roleLabel =
    user.role === "ADMIN"
      ? "ADMIN"
      : user.role === "LECTURER"
        ? "DOSEN"
        : "MAHASISWA";

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <PublicNavbar
        isAuthenticated={true}
        userName={user.name}
        userEmail={user.email}
        userRole={user.role}
      />

      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-6 sm:px-6 lg:flex-row lg:gap-6 lg:px-8">
        {/* Sidebar: compact collapsible on mobile, persistent card on desktop */}
        <aside className="w-full shrink-0 lg:w-64" aria-label="Menu Ruang LMS">
          <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-controls="lms-sidebar-nav"
              className="flex min-h-[44px] w-full items-center justify-between rounded-xl px-3 text-left lg:hidden"
            >
              <div>
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-600">
                  Menu {roleLabel}
                </span>
                <span className="block text-sm font-semibold text-slate-900">
                  {activeItem?.label}
                </span>
              </div>
              <ChevronDown
                aria-hidden="true"
                className={cn(
                  "h-4 w-4 text-slate-600 transition-transform",
                  mobileMenuOpen && "rotate-180"
                )}
              />
            </button>

            <p className="hidden px-3 pb-2 pt-1 text-[11px] font-semibold uppercase tracking-wider text-slate-600 lg:block">
              Menu {roleLabel}
            </p>

            <nav
              id="lms-sidebar-nav"
              aria-label="Navigasi LMS"
              className={cn(
                "mt-2 space-y-1 lg:mt-0 lg:block",
                mobileMenuOpen ? "block" : "hidden"
              )}
            >
              {menuItems.map((item) => {
                const Icon = item.icon;
                const active =
                  pathname === item.href ||
                  (item.href === "/dashboard" &&
                    pathname.startsWith("/praktikum"));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "flex min-h-[44px] items-center gap-3 rounded-xl px-3 text-sm transition-colors",
                      active
                        ? "border-l-4 border-red-600 bg-red-50 font-semibold text-red-700"
                        : "font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                    )}
                  >
                    <Icon
                      aria-hidden="true"
                      className={cn(
                        "h-4 w-4 shrink-0",
                        active ? "text-red-600" : "text-slate-500"
                      )}
                    />
                    {item.label}
                  </Link>
                );
              })}

              <div className="mt-3 border-t border-slate-100 pt-2">
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex min-h-[44px] w-full items-center gap-3 rounded-xl px-3 text-sm font-medium text-slate-700 transition-colors hover:bg-red-50 hover:text-red-700"
                >
                  <LogOut className="h-4 w-4 text-slate-500" aria-hidden="true" />
                  Logout
                </button>
              </div>
            </nav>
          </div>
        </aside>

        {/* Main LMS Content */}
        <main id="main-content" className="min-w-0 flex-1 space-y-5">
          <div className="rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm sm:px-6">
            <h1 className="font-heading text-lg font-bold text-slate-900 sm:text-xl">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-0.5 text-xs text-slate-600">{subtitle}</p>
            )}
          </div>

          {children}
        </main>
      </div>
    </div>
  );
}
