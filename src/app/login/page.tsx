"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowLeft, LogIn } from "lucide-react";

const demoAccounts = [
  { label: "Mahasiswa", email: "mahasiswa@polban.ac.id", pass: "polban123" },
  { label: "Dosen", email: "dosen@polban.ac.id", pass: "polban123" },
  { label: "Admin", email: "admin@polban.ac.id", pass: "polban123" },
];

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submitLogin(loginEmail: string, loginPass: string) {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: loginEmail, password: loginPass }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Gagal masuk.");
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

  function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault();
    submitLogin(email, password);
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
                  Masuk K3 LMS Polban
                </h1>
                <p className="text-xs text-slate-600">
                  Gunakan akun Mahasiswa, Dosen, atau Admin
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

          <form onSubmit={handleFormSubmit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="login-email"
                className="block text-xs font-semibold text-slate-700"
              >
                Email Polban
              </label>
              <input
                id="login-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@polban.ac.id"
                className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 px-3.5 text-sm text-slate-900 focus:border-red-500 focus:ring-2 focus:ring-red-100"
              />
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="block text-xs font-semibold text-slate-700"
              >
                Password
              </label>
              <input
                id="login-password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 px-3.5 text-sm text-slate-900 focus:border-red-500 focus:ring-2 focus:ring-red-100"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-red-700 disabled:opacity-60"
            >
              <LogIn className="h-4 w-4" aria-hidden="true" />
              {loading ? "Memproses..." : "Masuk ke LMS"}
            </button>
          </form>

          {/* Demo Role Quick Fill */}
          <div className="mt-6 border-t border-slate-100 pt-5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-600">
              Akses Cepat Demo (Password: polban123)
            </p>
            <div className="mt-2.5 grid grid-cols-3 gap-2">
              {demoAccounts.map((acc) => (
                <button
                  key={acc.label}
                  type="button"
                  disabled={loading}
                  onClick={() => {
                    setEmail(acc.email);
                    setPassword(acc.pass);
                    submitLogin(acc.email, acc.pass);
                  }}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-200 bg-slate-50 px-2 text-xs font-semibold text-slate-700 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-700"
                >
                  {acc.label}
                </button>
              ))}
            </div>
          </div>

          <p className="mt-5 text-center text-xs text-slate-600">
            Mahasiswa baru?{" "}
            <Link
              href="/register"
              className="inline-flex min-h-[44px] items-center font-semibold text-red-600 hover:text-red-700"
            >
              Daftar Akun Mahasiswa
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
