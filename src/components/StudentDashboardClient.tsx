"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  Bell,
  CalendarDays,
  FlaskConical,
  ShieldCheck,
  X,
} from "lucide-react";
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

      {/* Quick Action to Lab Praktikum */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center">
        <div className="flex items-start gap-3.5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
            <FlaskConical className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-heading text-base font-bold text-slate-900">
              Mulai Praktikum &amp; Persiapan K3
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Pilih laboratorium dan modul praktikum untuk mengerjakan Pre-Test (&gt; 90), Work Permit, dan Logbook.
            </p>
          </div>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2">
          <Link
            href="/lab-praktikum"
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-red-600 px-4 text-xs font-semibold text-white hover:bg-red-700"
          >
            Buka Lab Praktikum
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <Link
            href="/kelas-pembelajaran"
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            Materi Pembelajaran
          </Link>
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
