"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  Bell,
  CalendarDays,
  CheckCircle2,
  Download,
  ShieldCheck,
  X,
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
  const [alertVisible, setAlertVisible] = useState(true);
  const firstName = studentName.split(" ")[0];
  const passedCount = practicums.filter((p) => p.passedPretest).length;
  const submittedCount = practicums.filter(
    (p) => p.logbookStatus === "SUBMITTED" || p.logbookStatus === "GRADED"
  ).length;

  return (
    <div className="space-y-5">
      {/* KarirNex-style Today Schedule Alert Card */}
      {alertVisible && todaySchedules.length > 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
                <Bell className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  Halo {firstName}, ada {todaySchedules.length} jadwal praktikum
                  berlangsung hari ini!
                </p>
                <p className="text-xs text-slate-500">
                  Pastikan Anda sudah lulus Pre-Test (&gt; 90) sebelum memasuki
                  laboratorium.
                </p>
              </div>
            </div>
            <button
              type="button"
              aria-label="Tutup pengingat"
              onClick={() => setAlertVisible(false)}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {todaySchedules.map((sch) => (
              <div
                key={sch.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded bg-red-600 px-2 py-0.5 text-[10px] font-bold uppercase text-white">
                      HARI INI
                    </span>
                    <span className="font-mono text-[11px] font-medium text-slate-600">
                      {sch.startTime} - {sch.endTime}
                    </span>
                  </div>
                  <p className="mt-2 text-sm font-bold text-slate-900">
                    {sch.title}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">{sch.labName}</p>
                </div>

                <Link
                  href={`/praktikum/${sch.practicumId}`}
                  className="mt-3 inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-red-600 px-4 text-xs font-semibold text-white hover:bg-red-700"
                >
                  Isi Pre-Test &amp; Masuk
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* KPI Summary Strip */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-medium text-slate-500">Modul Praktikum</p>
          <p className="mt-1.5 font-mono text-2xl font-bold text-slate-900">
            {practicums.length}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-medium text-slate-500">Access Card Aktif</p>
          <p className="mt-1.5 font-mono text-2xl font-bold text-green-700">
            {passedCount} / {practicums.length}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-medium text-slate-500">Logbook Terkumpul</p>
          <p className="mt-1.5 font-mono text-2xl font-bold text-red-600">
            {submittedCount} / {practicums.length}
          </p>
        </div>
      </div>

      {/* Practicum Courses Grid */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h2 className="font-heading text-base font-bold text-slate-900">
            Kelas &amp; Modul Praktikum K3
          </h2>
          <Link
            href="/kelas-pembelajaran"
            className="inline-flex min-h-[44px] items-center text-xs font-semibold text-red-600 hover:text-red-700"
          >
            Materi Pembelajaran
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
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/50 p-4"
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
                        Pre-Test (&gt; 90)
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2.5 font-heading text-sm font-bold text-slate-900">
                    {prac.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {prac.courseTitle} · {prac.labName}
                  </p>

                  <div className="mt-3">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-medium text-slate-600">Progres K3</span>
                      <span className="font-mono font-bold text-slate-900">
                        {progressPct}%
                      </span>
                    </div>
                    <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                      <div
                        className="h-full rounded-full bg-red-600"
                        style={{ width: `${progressPct}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-200/70 pt-3">
                  <Link
                    href={`/praktikum/${prac.id}`}
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-red-600 px-3 text-xs font-semibold text-white hover:bg-red-700"
                  >
                    Buka Ruang Praktikum
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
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
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 hover:border-red-200 hover:text-red-700"
                    >
                      <Download className="h-3.5 w-3.5 text-red-600" aria-hidden="true" />
                      Card
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Upcoming Schedule Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-50 text-red-600">
              <CalendarDays className="h-4 w-4" />
            </span>
            <div>
              <h2 className="font-heading text-sm font-bold text-slate-900">
                Kalender &amp; Agenda Praktikum
              </h2>
              <p className="text-[11px] text-slate-500">
                Jadwal praktikum laboratorium terdekat
              </p>
            </div>
          </div>
          <Link
            href="/kalender"
            className="inline-flex min-h-[44px] items-center text-xs font-semibold text-red-600 hover:text-red-700"
          >
            Semua Jadwal
          </Link>
        </div>

        <div className="mt-3 divide-y divide-slate-100">
          {upcomingSchedules.map((sch) => (
            <div
              key={sch.id}
              className="flex flex-col justify-between gap-2 py-3 sm:flex-row sm:items-center"
            >
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  {sch.title}
                </p>
                <p className="text-xs text-slate-500">
                  {sch.labName} · {formatShortDateId(sch.scheduleDate)} ·{" "}
                  {sch.startTime} - {sch.endTime}
                </p>
              </div>
              <Link
                href={`/praktikum/${sch.practicumId}`}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-200 px-3 text-xs font-semibold text-slate-700 hover:border-red-200 hover:bg-red-50 hover:text-red-700"
              >
                <ShieldCheck className="h-3.5 w-3.5 text-red-600" aria-hidden="true" />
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
      </div>
    </div>
  );
}
