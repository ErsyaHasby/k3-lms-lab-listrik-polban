"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowLeft, UserPlus } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [nimNip, setNimNip] = useState("");
  const [kelas, setKelas] = useState("2A-TLI");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, nimNip, kelas, email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Pendaftaran gagal.");
        setLoading(false);
        return;
      }
      router.push("/dashboard");
      router.refresh();
    } catch {
      setError("Gagal terhubung ke server.");
      setLoading(false);
    }
  }

  return (
    <main
      id="main-content"
      className="flex min-h-screen flex-col justify-center bg-slate-50 px-4 py-10 sm:px-6 lg:px-8"
    >
      <div className="mx-auto w-full max-w-md">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-slate-700 hover:text-red-600"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Kembali ke Beranda
        </Link>

        <div className="mt-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <img
                src="/images/LOGO_JTE.png"
                alt="Logo JTE Polban"
                width={44}
                height={44}
                className="h-11 w-11 rounded-xl border border-slate-200 bg-white object-contain p-1"
              />
              <div>
                <h1 className="font-heading text-xl font-bold text-slate-900">
                  Daftar Akun Mahasiswa
                </h1>
                <p className="text-xs text-slate-600">
                  Akses modul K3, Pre-Test, dan Logbook praktikum
                </p>
              </div>
            </div>
            <img
              src="/images/MASTER-LOGO-POLBAN.png"
              alt="Logo Polban"
              width={40}
              height={40}
              className="h-10 w-10 object-contain"
            />
          </div>

          {error && (
            <div
              role="alert"
              className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-medium text-red-700"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-3.5">
            <div>
              <label
                htmlFor="reg-name"
                className="block text-xs font-semibold text-slate-700"
              >
                Nama Lengkap
              </label>
              <input
                id="reg-name"
                type="text"
                required
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Andi Pratama"
                className="mt-1 h-11 w-full rounded-xl border border-slate-200 px-3.5 text-sm text-slate-900 focus:border-red-500 focus:ring-2 focus:ring-red-100"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="reg-nim"
                  className="block text-xs font-semibold text-slate-700"
                >
                  NIM
                </label>
                <input
                  id="reg-nim"
                  type="text"
                  required
                  value={nimNip}
                  onChange={(e) => setNimNip(e.target.value)}
                  placeholder="221311001"
                  className="mt-1 h-11 w-full rounded-xl border border-slate-200 px-3.5 text-sm text-slate-900 focus:border-red-500 focus:ring-2 focus:ring-red-100"
                />
              </div>
              <div>
                <label
                  htmlFor="reg-kelas"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Kelas
                </label>
                <input
                  id="reg-kelas"
                  type="text"
                  value={kelas}
                  onChange={(e) => setKelas(e.target.value)}
                  placeholder="2A-TLI"
                  className="mt-1 h-11 w-full rounded-xl border border-slate-200 px-3.5 text-sm text-slate-900 focus:border-red-500 focus:ring-2 focus:ring-red-100"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="reg-email"
                className="block text-xs font-semibold text-slate-700"
              >
                Email Polban
              </label>
              <input
                id="reg-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@polban.ac.id"
                className="mt-1 h-11 w-full rounded-xl border border-slate-200 px-3.5 text-sm text-slate-900 focus:border-red-500 focus:ring-2 focus:ring-red-100"
              />
            </div>

            <div>
              <label
                htmlFor="reg-password"
                className="block text-xs font-semibold text-slate-700"
              >
                Password
              </label>
              <input
                id="reg-password"
                type="password"
                required
                minLength={6}
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimal 6 karakter"
                className="mt-1 h-11 w-full rounded-xl border border-slate-200 px-3.5 text-sm text-slate-900 focus:border-red-500 focus:ring-2 focus:ring-red-100"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-2 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-4 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60"
            >
              <UserPlus className="h-4 w-4" aria-hidden="true" />
              {loading ? "Mendaftarkan..." : "Daftar Sekarang"}
            </button>
          </form>

          <p className="mt-5 text-center text-xs text-slate-600">
            Sudah punya akun?{" "}
            <Link
              href="/login"
              className="inline-flex min-h-[44px] items-center font-semibold text-red-600 hover:text-red-700"
            >
              Masuk di sini
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
