import Link from "next/link";
import { ShieldCheck } from "lucide-react";

export function PublicFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div className="flex items-start gap-3">
          <img
            src="/images/LOGO_JTE.png"
            alt="Logo JTE Polban"
            className="h-9 w-9 shrink-0 rounded-lg border border-slate-200 bg-white object-contain p-1"
          />
          <div>
            <p className="font-heading text-sm font-semibold text-slate-900">
              K3 LMS Laboratorium Listrik Polban
            </p>
            <p className="mt-0.5 text-xs text-slate-500">
              Jurusan Teknik Elektro, Politeknik Negeri Bandung. Jl. Gegerkalong Hilir, Bandung Barat.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-slate-600">
          <Link href="/video-safety" className="hover:text-red-600">
            Video Safety
          </Link>
          <Link href="/dokumentasi" className="hover:text-red-600">
            Dokumentasi SOP
          </Link>
          <Link href="/pusat-bantuan" className="hover:text-red-600">
            Pusat Bantuan
          </Link>
          <Link href="/tentang" className="hover:text-red-600">
            Tentang
          </Link>
          <Link href="/login" className="text-red-600 hover:text-red-700">
            Masuk Portal
          </Link>
        </div>
      </div>
    </footer>
  );
}
