"use client";

import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Award,
  CalendarDays,
  CheckCircle2,
  Download,
  FileText,
  ShieldCheck,
} from "lucide-react";
import { downloadAccessCardPdf } from "@/lib/pdf-export";
import { formatShortDateId } from "@/lib/utils";

interface PracticumCardItem {
  id: string;
  code: string;
  title: string;
  courseTitle: string;
  labName: string;
  passedPretest: boolean;
  bestScore: number | null;
  hasPermit: boolean;
  logbookStatus: string | null;
  logbookScore: number | null;
  lastAttemptAt: string | null;
}

interface ScheduleItem {
  id: string;
  title: string;
  practicumId: string;
  labName: string;
  scheduleDate: string;
  startTime: string;
  endTime: string;
  kelas: string | null;
  isToday: boolean;
}

interface StudentDashboardClientProps {
  studentName: string;
  nimNip: string;
  kelas: string | null;
  todaySchedules: ScheduleItem[];
  upcomingSchedules: ScheduleItem[];
  practicums: PracticumCardItem[];
}

export function StudentDashboardClient({
  studentName,
  nimNip,
  kelas,
  todaySchedules,
  upcomingSchedules,
  practicums,
}: StudentDashboardClientProps) {
  const passedCount = practicums.filter((p) => p.passedPretest).length;
  const submittedCount = practicums.filter(
    (p) => p.logbookStatus === "SUBMITTED" || p.logbookStatus === "GRADED"
  ).length;

  return (
    <div className="space-y-6">
      {/* Alert Jadwal Hari Ini */}
      {todaySchedules.length > 0 && (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-5">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-600 text-white">
                <AlertTriangle className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-red-700">
                  Jadwal Praktikum Hari Ini
                </p>
                <h2 className="mt-0.5 font-heading text-base font-bold text-slate-900">
                  {todaySchedules[0].title}
                </h2>
                <p className="mt-0.5 text-xs text-slate-700">
                  {todaySchedules[0].labName} · Pukul{" "}
                  <span className="font-mono font-semibold">
                    {todaySchedules[0].startTime} - {todaySchedules[0].endTime}
                  </span>
                </p>
              </div>
            </div>
            <Link
              href={`/praktikum/${todaySchedules[0].practicumId}`}
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl bg-red-600 px-4 text-sm font-semibold text-white shadow-sm hover:bg-red-700"
            >
              Isi Pre-Test & Masuk Kelas
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}

      {/* Summary KPIs */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Modul Praktikum Aktif</p>
          <p className="mt-2 font-mono text-2xl font-bold text-slate-900">
            {practicums.length}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Access Card Terbit</p>
          <p className="mt-2 font-mono text-2xl font-bold text-green-700">
            {passedCount} / {practicums.length}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Logbook Dikumpulkan</p>
          <p className="mt-2 font-mono text-2xl font-bold text-slate-900">
            {submittedCount} / {practicums.length}
          </p>
        </div>
      </div>

      {/* Course / Practicum Progress Cards */}
      <section>
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-lg font-bold text-slate-900">
            Kelas & Modul Praktikum K3 Anda
          </h2>
          <Link
            href="/kelas-pembelajaran"
            className="text-xs font-semibold text-red-600 hover:text-red-700"
          >
            Lihat Semua Materi →
          </Link>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {practicums.map((prac) => {
            const completedSteps =
              (prac.passedPretest ? 2 : 0) +
              (prac.hasPermit ? 2 : 0) +
              (prac.logbookStatus === "SUBMITTED" || prac.logbookStatus === "GRADED"
                ? 1
                : 0);
            const progressPct = Math.round((completedSteps / 5) * 100);

            return (
              <div
                key={prac.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-red-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-red-700">
                      {prac.code}
                    </span>
                    {prac.passedPretest ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-2.5 py-0.5 text-[11px] font-semibold text-green-700">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Access Card Aktif
                      </span>
                    ) : (
                      <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800">
                        Perlu Pre-Test (&gt; 90)
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 font-heading text-base font-bold text-slate-900">
                    {prac.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    {prac.courseTitle} · {prac.labName}
                  </p>

                  {/* Progress Bar */}
                  <div className="mt-4">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-slate-600">
                        Progres K3 & Logbook
                      </span>
                      <span className="font-mono font-bold text-slate-900">
                        {progressPct}%
                      </span>
                    </div>
                    <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-red-600 transition-all"
                        style={{ width: `${progressPct}%` }}
                      />
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2 text-[11px]">
                    <span className="rounded bg-slate-100 px-2 py-1 font-medium text-slate-700">
                      Pre-Test:{" "}
                      <strong className="font-mono">
                        {prac.bestScore !== null ? `${prac.bestScore}/100` : "Belum"}
                      </strong>
                    </span>
                    <span className="rounded bg-slate-100 px-2 py-1 font-medium text-slate-700">
                      Work Permit: <strong>{prac.hasPermit ? "Terbit" : "Belum"}</strong>
                    </span>
                    <span className="rounded bg-slate-100 px-2 py-1 font-medium text-slate-700">
                      Logbook:{" "}
                      <strong>
                        {prac.logbookStatus === "GRADED"
                          ? `Dinilai (${prac.logbookScore ?? 0})`
                          : prac.logbookStatus === "SUBMITTED"
                            ? "Dikumpulkan"
                            : prac.logbookStatus === "DRAFT"
                              ? "Draft"
                              : "Belum"}
                      </strong>
                    </span>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
                  <Link
                    href={`/praktikum/${prac.id}`}
                    className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-red-600 px-4 text-xs font-semibold text-white hover:bg-red-700"
                  >
                    Buka Ruang Praktikum
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  {prac.passedPretest && (
                    <button
                      type="button"
                      onClick={() =>
                        downloadAccessCardPdf({
                          studentName,
                          nim: nimNip,
                          kelas: kelas || "-",
                          practicumTitle: prac.title,
                          practicumCode: prac.code,
                          score: prac.bestScore ?? 100,
                          issuedAt: prac.lastAttemptAt
                            ? formatShortDateId(prac.lastAttemptAt)
                            : formatShortDateId(new Date()),
                        })
                      }
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 hover:border-red-200 hover:bg-red-50 hover:text-red-700"
                    >
                      <Download className="h-3.5 w-3.5 text-red-600" />
                      Access Card
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Upcoming Schedule Preview */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <CalendarDays className="h-4 w-4 text-red-600" />
            <h2 className="font-heading text-sm font-bold text-slate-900">
              Agenda Kalender Akademik Terdekat
            </h2>
          </div>
          <Link
            href="/kalender"
            className="text-xs font-semibold text-red-600 hover:text-red-700"
          >
            Buka Kalender Penuh →
          </Link>
        </div>

        <div className="mt-3 divide-y divide-slate-100">
          {upcomingSchedules.map((sch) => (
            <div
              key={sch.id}
              className="flex flex-col justify-between gap-2 py-3 sm:flex-row sm:items-center"
            >
              <div>
                <p className="text-sm font-semibold text-slate-900">{sch.title}</p>
                <p className="text-xs text-slate-500">
                  {sch.labName} · {formatShortDateId(sch.scheduleDate)} ·{" "}
                  {sch.startTime} - {sch.endTime}
                </p>
              </div>
              <Link
                href={`/praktikum/${sch.practicumId}`}
                className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-slate-200 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <ShieldCheck className="h-3.5 w-3.5 text-red-600" />
                Siapkan K3
              </Link>
            </div>
          ))}
          {upcomingSchedules.length === 0 && (
            <p className="py-4 text-center text-xs text-slate-500">
              Belum ada jadwal praktikum aktif.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
