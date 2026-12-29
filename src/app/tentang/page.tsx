import { ShieldCheck, Users, Award, Building2 } from "lucide-react";
import { getSession } from "@/lib/auth";
import { PublicNavbar } from "@/components/PublicNavbar";
import { PublicFooter } from "@/components/PublicFooter";

export const dynamic = "force-dynamic";

export default async function TentangPage() {
  const session = await getSession();

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <PublicNavbar
        isAuthenticated={Boolean(session)}
        userName={session?.name ?? null}
        userEmail={session?.email ?? null}
        userRole={session?.role ?? null}
      />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-red-600">
            Tentang Platform
          </p>
          <h1 className="mt-1 font-heading text-2xl font-bold text-slate-900 sm:text-3xl">
            K3 LMS Laboratorium Teknik Elektro Polban
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-slate-600">
            Platform Learning Management System Keselamatan dan Kesehatan Kerja
            (K3) ini dirancang khusus untuk mendukung budaya kerja aman (zero
            accident) di lingkungan Laboratorium Listrik Jurusan Teknik Elektro,
            Politeknik Negeri Bandung.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <Users className="h-5 w-5 text-red-600" />
              <h2 className="mt-2.5 font-heading text-sm font-bold text-slate-900">
                Untuk Mahasiswa
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Akses materi K3, ujian Pre-Test, Access Card otomatis, dokumen JSA,
                Work Permit, serta pencatatan Logbook digital.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <Award className="h-5 w-5 text-red-600" />
              <h2 className="mt-2.5 font-heading text-sm font-bold text-slate-900">
                Untuk Dosen
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Pantau kesiapan K3 mahasiswa per kelas, unggah materi kelas
                pembelajaran, dan beri nilai serta catatan pada Logbook.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <Building2 className="h-5 w-5 text-red-600" />
              <h2 className="mt-2.5 font-heading text-sm font-bold text-slate-900">
                Untuk Admin Lab
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Kelola laboratorium, jadwal kalender praktikum, bank soal Pre-Test,
                dan data pengguna dalam satu panel terintegrasi.
              </p>
            </div>
          </div>

          <div className="mt-8 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-xs font-medium text-red-800">
            <ShieldCheck className="h-5 w-5 shrink-0 text-red-600" />
            <span>
              Standar kelulusan Pre-Test K3 ditetapkan di atas skor 90 sebagai
              syarat penerbitan Access Card sebelum menyalakan peralatan daya
              listrik.
            </span>
          </div>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
