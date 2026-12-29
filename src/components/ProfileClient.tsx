"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  KeyRound,
  Lock,
  Mail,
  Moon,
  Palette,
  Save,
  Sun,
  User as UserIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface ProfileClientProps {
  name: string;
  nimNip: string;
  initialEmail: string;
  role: string;
  kelas: string | null;
  programStudi: string | null;
}

type ThemeOption = "light" | "dark";

export function ProfileClient({
  name,
  nimNip,
  initialEmail,
  role,
  kelas,
  programStudi,
}: ProfileClientProps) {
  const router = useRouter();
  const [email, setEmail] = useState(initialEmail);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [theme, setTheme] = useState<ThemeOption>("light");
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("k3_lms_theme") as ThemeOption | null;
    if (saved === "dark" || saved === "light") {
      setTheme(saved);
    }
  }, []);

  function applyTheme(nextTheme: ThemeOption) {
    setTheme(nextTheme);
    localStorage.setItem("k3_lms_theme", nextTheme);
    if (nextTheme === "dark") {
      document.documentElement.classList.add("dark-lms");
    } else {
      document.documentElement.classList.remove("dark-lms");
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFeedback(null);

    if (newPassword && newPassword !== confirmPassword) {
      setFeedback({
        type: "error",
        text: "Konfirmasi password baru tidak cocok.",
      });
      return;
    }

    setSaving(true);
    try {
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          currentPassword: currentPassword || undefined,
          newPassword: newPassword || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback({
          type: "error",
          text: data.error || "Gagal menyimpan profil.",
        });
      } else {
        setFeedback({
          type: "success",
          text: newPassword
            ? "Email dan password berhasil diperbarui."
            : "Profil berhasil diperbarui.",
        });
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
        router.refresh();
      }
    } catch {
      setFeedback({
        type: "error",
        text: "Terjadi gangguan koneksi ke server.",
      });
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-5">
      {feedback && (
        <div
          className={cn(
            "flex items-center gap-2 rounded-2xl border p-4 text-xs font-semibold",
            feedback.type === "success"
              ? "border-green-200 bg-green-50 text-green-800"
              : "border-red-200 bg-red-50 text-red-700"
          )}
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          {feedback.text}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Identitas Akun */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-red-50 text-red-600">
              <UserIcon className="h-4 w-4" />
            </span>
            <div>
              <h2 className="font-heading text-base font-bold text-slate-900">
                Informasi Identitas
              </h2>
              <p className="text-xs text-slate-500">
                Nama lengkap dan NIM/NIP dikelola oleh akademik (tidak dapat
                diubah).
              </p>
            </div>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                Nama Lengkap
                <Lock className="h-3 w-3 text-slate-400" />
              </label>
              <input
                type="text"
                value={name}
                disabled
                readOnly
                className="mt-1.5 h-11 w-full cursor-not-allowed rounded-xl border border-slate-200 bg-slate-100 px-3.5 text-sm font-medium text-slate-600"
              />
            </div>

            <div>
              <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                {role === "STUDENT" ? "NIM" : "NIP / ID"}
                <Lock className="h-3 w-3 text-slate-400" />
              </label>
              <input
                type="text"
                value={nimNip}
                disabled
                readOnly
                className="mt-1.5 h-11 w-full cursor-not-allowed rounded-xl border border-slate-200 bg-slate-100 px-3.5 font-mono text-sm font-medium text-slate-600"
              />
            </div>

            <div>
              <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                <Mail className="h-3.5 w-3.5 text-red-600" />
                Email Polban
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-100"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Program Studi / Kelas
              </label>
              <input
                type="text"
                value={`${programStudi || "Teknik Elektro"}${kelas ? ` · ${kelas}` : ""}`}
                disabled
                readOnly
                className="mt-1.5 h-11 w-full cursor-not-allowed rounded-xl border border-slate-200 bg-slate-100 px-3.5 text-sm text-slate-600"
              />
            </div>
          </div>
        </div>

        {/* Ubah Password */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-red-50 text-red-600">
              <KeyRound className="h-4 w-4" />
            </span>
            <div>
              <h2 className="font-heading text-base font-bold text-slate-900">
                Ubah Password
              </h2>
              <p className="text-xs text-slate-500">
                Kosongkan jika tidak ingin mengganti password saat ini.
              </p>
            </div>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Password Saat Ini
              </label>
              <input
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="••••••••"
                className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 px-3.5 text-sm focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-100"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Password Baru
              </label>
              <input
                type="password"
                minLength={6}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Min. 6 karakter"
                className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 px-3.5 text-sm focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-100"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Konfirmasi Password Baru
              </label>
              <input
                type="password"
                minLength={6}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Ulangi password baru"
                className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 px-3.5 text-sm focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-100"
              />
            </div>
          </div>
        </div>

        {/* Theme */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-red-50 text-red-600">
              <Palette className="h-4 w-4" />
            </span>
            <div>
              <h2 className="font-heading text-base font-bold text-slate-900">
                Tema Tampilan (Theme)
              </h2>
              <p className="text-xs text-slate-500">
                Pilih mode tampilan ruang belajar LMS yang paling nyaman.
              </p>
            </div>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => applyTheme("light")}
              className={cn(
                "flex items-center gap-3 rounded-xl border p-4 text-left transition-colors",
                theme === "light"
                  ? "border-red-500 bg-red-50/60 text-slate-900"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              )}
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-amber-500 shadow-sm">
                <Sun className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-bold">Light Academic (Default)</p>
                <p className="text-xs text-slate-500">
                  Latar terang bersih dengan aksen Merah K3
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => applyTheme("dark")}
              className={cn(
                "flex items-center gap-3 rounded-xl border p-4 text-left transition-colors",
                theme === "dark"
                  ? "border-red-500 bg-red-50/60 text-slate-900"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              )}
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900 text-white shadow-sm">
                <Moon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-bold">Mode Gelap (Dark Mode)</p>
                <p className="text-xs text-slate-500">
                  Mengurangi silau layar saat belajar malam
                </p>
              </div>
            </button>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-red-600 px-6 text-sm font-semibold text-white shadow-sm hover:bg-red-700 disabled:opacity-60"
          >
            <Save className="h-4 w-4" />
            {saving ? "Menyimpan..." : "Simpan Perubahan Profil"}
          </button>
        </div>
      </form>
    </div>
  );
}
