import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  PlayCircle,
} from "lucide-react";
import { getSession } from "@/lib/auth";
import { getPublicHomeData } from "@/lib/public-data";
import { formatShortDateId } from "@/lib/utils";
import { PublicNavbar } from "@/components/PublicNavbar";
import { PublicFooter } from "@/components/PublicFooter";

export const dynamic = "force-dynamic";

const workflowPhases = [
  {
    phase: "Pra-Praktikum",
    steps: [
      {
        step: "01",
        title: "Tonton Video Safety",
        desc: "Pahami prosedur darurat, jalur evakuasi, dan aturan LOTO laboratorium.",
      },
      {
        step: "02",
        title: "Lulus Pre-Test (> 90)",
        desc: "Kerjakan kuis K3 sebelum praktikum hingga mencapai skor di atas 90.",
      },
      {
        step: "03",
        title: "Terbit Access Card",
        desc: "Kartu izin masuk laboratorium (PDF) terbit otomatis setelah lulus.",
      },
    ],
  },
  {
    phase: "Izin Kerja & Pelaksanaan",
    steps: [
      {
        step: "04",
        title: "Pelajari JSA",
        desc: "Tinjau identifikasi bahaya tegangan, mekanik, dan langkah pengendaliannya.",
      },
      {
        step: "05",
        title: "Work Permit & Ceklis",
        desc: "Lengkapi ceklis APD dan alat ukur untuk menerbitkan izin kerja lab.",
      },
      {
        step: "06",
        title: "Isi & Kumpul Logbook",
        desc: "Catat observasi praktikum (Simpan Draft) lalu kumpulkan untuk dinilai dosen.",
      },
    ],
  },
];

export default async function HomePage() {
  const session = await getSession();
  const { labs, practicums, upcomingSchedules } = await getPublicHomeData();

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <PublicNavbar
        isAuthenticated={Boolean(session)}
        userName={session?.name ?? null}
        userEmail={session?.email ?? null}
        userRole={session?.role ?? null}
      />

      <main id="main-content" className="flex-1">
        {/* Academic Hero + Live Schedule */}
        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8 lg:py-16">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-wide text-red-700">
                Jurusan Teknik Elektro · Politeknik Negeri Bandung
              </p>

              <h1 className="mt-3 font-heading text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.6rem] lg:leading-[1.15]">
                Learning Management System{" "}
                <span className="text-red-600">K3 Lab Listrik</span> Polban
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
                Portal pembelajaran keselamatan kerja, ujian Pre-Test K3,
                penerbitan Access Card &amp; Work Permit, serta pengelolaan Logbook
                praktikum terpadu untuk mahasiswa, dosen, dan admin lab.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href={session ? "/dashboard" : "/login"}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-red-600 px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-red-700"
                >
                  {session ? "Buka Ruang LMS" : "Masuk ke Portal LMS"}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/video-safety"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900"
                >
                  <PlayCircle className="h-4 w-4 text-red-600" aria-hidden="true" />
                  Tonton Video Safety
                </Link>
                <Link
                  href="/dokumentasi"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl px-4 text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                >
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  SOP &amp; Panduan
                </Link>
              </div>
            </div>

            {/* Right: LMS Quick Schedule */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                  <div className="flex items-center gap-2">
                    <CalendarDays className="h-4 w-4 text-red-600" aria-hidden="true" />
                    <h2 className="font-heading text-sm font-semibold text-slate-900">
                      Jadwal Praktikum Terdekat
                    </h2>
                  </div>
                  <span className="rounded-md bg-red-50 px-2 py-0.5 font-mono text-[11px] font-semibold text-red-700">
                    TERKINI
                  </span>
                </div>

                <div className="mt-3 space-y-2.5">
                  {upcomingSchedules.length > 0 ? (
                    upcomingSchedules.map((sch) => (
                      <div
                        key={sch.id}
                        className="rounded-xl border border-slate-200 bg-white p-3.5"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-sm font-semibold text-slate-900">
                            {sch.title}
                          </p>
                          <span className="shrink-0 rounded bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700">
                            {sch.startTime} - {sch.endTime}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-600">
                          {sch.lab.name} · {formatShortDateId(sch.scheduleDate)}
                        </p>
                      </div>
                    ))
                  ) : (
                    <div className="rounded-xl border border-dashed border-slate-300 bg-white p-4 text-center text-xs text-slate-600">
                      Masuk ke portal LMS untuk melihat kalender praktikum dan
                      status K3 Anda.
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Course / Lab Catalog */}
        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-red-700">
                Katalog Laboratorium
              </p>
              <h2 className="mt-1 font-heading text-2xl font-bold text-slate-900">
                Daftar Lab &amp; Modul Praktikum K3
              </h2>
            </div>
            <Link
              href={session ? "/dashboard" : "/login"}
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-red-600 hover:text-red-700"
            >
              Akses Semua Kelas di LMS
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {labs.map((lab, index) => {
              const practicumCount = lab.courses.reduce(
                (acc, c) => acc + c.practicums.length,
                0
              );
              return (
                <div
                  key={lab.id}
                  className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md"
                >
                  {lab.imageUrl && (
                    <div className="aspect-[16/9] w-full overflow-hidden border-b border-slate-100 bg-slate-100">
                      <img
                        src={lab.imageUrl}
                        alt={lab.name}
                        width={640}
                        height={360}
                        fetchPriority={index === 0 ? "high" : "auto"}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-lg bg-red-50 px-2.5 py-1 font-mono text-xs font-semibold text-red-700">
                          {lab.code}
                        </span>
                        <span className="text-xs font-medium text-slate-600">
                          Kapasitas {lab.capacity} Mahasiswa
                        </span>
                      </div>

                      <h3 className="mt-3 font-heading text-lg font-bold text-slate-900">
                        {lab.name}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-slate-600">
                        {lab.location}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-slate-600">
                        {lab.description}
                      </p>

                      {lab.courses.length > 0 && (
                        <div className="mt-4 space-y-1.5 border-t border-slate-100 pt-3">
                          {lab.courses.map((course) => (
                            <div
                              key={course.id}
                              className="flex items-center justify-between gap-2 text-xs text-slate-700"
                            >
                              <span className="font-medium">
                                {course.code} · {course.title}
                              </span>
                              <span className="shrink-0 rounded bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-slate-700">
                                {course.practicums.length} Modul
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                      <span className="text-xs font-medium text-slate-600">
                        {practicumCount} Modul Praktikum Aktif
                      </span>
                      <Link
                        href={session ? "/dashboard" : "/login"}
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-slate-900 px-4 text-xs font-semibold text-white transition-colors hover:bg-red-600"
                      >
                        Buka Kelas
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Practicum Modules Grid */}
          {practicums.length > 0 && (
            <div className="mt-12">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-red-700">
                    Modul Praktikum
                  </p>
                  <h2 className="mt-1 font-heading text-2xl font-bold text-slate-900">
                    Praktikum Terbaru
                  </h2>
                </div>
                <Link
                  href={session ? "/dashboard" : "/login"}
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-red-600 hover:text-red-700"
                >
                  Lihat Semua
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {practicums.map((prac) => (
                  <div
                    key={prac.id}
                    className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-md bg-red-50 px-2.5 py-1 font-mono text-[11px] font-semibold text-red-700">
                          {prac.code}
                        </span>
                        <span className="truncate rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
                          {prac.course.lab.name}
                        </span>
                      </div>

                      <h3 className="mt-3 font-heading text-base font-bold text-slate-900">
                        {prac.title}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600">
                        {prac.description}
                      </p>
                    </div>

                    <div className="mt-4 border-t border-slate-100 pt-3">
                      <Link
                        href={session ? `/praktikum/${prac.id}` : "/login"}
                        className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-red-600 hover:text-red-700"
                      >
                        Mulai Praktikum
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* 6-Step K3 Learning Path — Structured 2-Phase Sequential Flow */}
        <section className="border-t border-slate-200 bg-white py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-red-700">
                Alur Pembelajaran &amp; Kepatuhan K3
              </p>
              <h2 className="mt-1 font-heading text-2xl font-bold text-slate-900">
                6 Tahap Wajib Sebelum &amp; Selama Praktikum
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Setiap tahapan dikunci secara berurutan agar mahasiswa memahami
                risiko listrik sebelum mengoperasikan peralatan laboratorium.
              </p>
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              {workflowPhases.map((group, groupIdx) => (
                <div
                  key={group.phase}
                  className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6"
                >
                  <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                    <h3 className="font-heading text-base font-bold text-slate-900">
                      Fase {groupIdx + 1}: {group.phase}
                    </h3>
                    <span className="font-mono text-xs font-semibold text-red-700">
                      Tahap {group.steps[0].step}–{group.steps[group.steps.length - 1].step}
                    </span>
                  </div>

                  <ol className="mt-4 space-y-4">
                    {group.steps.map((item) => (
                      <li
                        key={item.step}
                        className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-4"
                      >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-50 font-mono text-xs font-bold text-red-700">
                          {item.step}
                        </span>
                        <div>
                          <h4 className="font-heading text-sm font-semibold text-slate-900">
                            {item.title}
                          </h4>
                          <p className="mt-1 text-xs leading-relaxed text-slate-600">
                            {item.desc}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}
