"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BookOpen,
  CalendarDays,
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

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <PublicNavbar
        isAuthenticated={true}
        userName={user.name}
        userEmail={user.email}
        userRole={user.role}
      />

      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:flex-row lg:px-8">
        {/* Clean White Card Sidebar (KarirNex / Light Academic LMS style) */}
        <aside className="w-full shrink-0 lg:w-64">
          <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
            <p className="px-3 pb-2 pt-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              MENU{" "}
              {user.role === "ADMIN"
                ? "ADMIN"
                : user.role === "LECTURER"
                  ? "DOSEN"
                  : "MAHASISWA"}
            </p>

            <nav className="space-y-1">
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
                    className={cn(
                      "flex min-h-[42px] items-center gap-3 rounded-xl px-3 text-sm font-medium transition-colors",
                      active
                        ? "bg-red-50 font-semibold text-red-700"
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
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

            <div className="mt-3 border-t border-slate-100 pt-2">
              <button
                type="button"
                onClick={handleLogout}
                className="flex min-h-[42px] w-full items-center gap-3 rounded-xl px-3 text-sm font-medium text-slate-600 transition-colors hover:bg-red-50 hover:text-red-700"
              >
                <LogOut className="h-4 w-4 text-slate-400" />
                Logout
              </button>
            </div>
          </div>
        </aside>

        {/* Main LMS Content */}
        <main className="min-w-0 flex-1 space-y-5">
          <div className="rounded-2xl border border-slate-200 bg-white px-6 py-4 shadow-sm">
            <h1 className="font-heading text-lg font-bold text-slate-900 sm:text-xl">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-0.5 text-xs text-slate-500">{subtitle}</p>
            )}
          </div>

          {children}
        </main>
      </div>
    </div>
  );
}
