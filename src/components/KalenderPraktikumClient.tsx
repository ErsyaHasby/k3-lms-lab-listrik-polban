"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Bell,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { formatShortDateId } from "@/lib/utils";

export interface DbScheduleItem {
  id: string;
  title: string;
  scheduleDate: string;
  startTime: string;
  endTime: string;
  kelas: string | null;
  labName: string;
  practicumId: string;
  practicumCode: string;
  practicumTitle: string;
}

export interface PracticumLookup {
  id: string;
  code: string;
  title: string;
  courseTitle: string;
}

interface KalenderEvent {
  id: string;
  dateKey: string; // YYYY-MM-DD
  title: string;
  courseName: string;
  meetingLabel: string;
  startTime: string;
  endTime: string;
  labName: string;
  kelas: string;
  href: string;
  imageUrl: string;
  tone: "green" | "blue" | "amber";
}

interface KalenderPraktikumClientProps {
  userName: string;
  dbSchedules: DbScheduleItem[];
  practicums: PracticumLookup[];
}

const DAY_HEADERS = [
  "SENIN",
  "SELASA",
  "RABU",
  "KAMIS",
  "JUMAT",
  "SABTU",
  "MINGGU",
];

const MONTH_NAMES_ID = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

const SEMESTER_COURSES = [
  {
    courseName: "Rangkaian Listrik",
    keywords: ["rangkaian"],
    startTime: "08:00",
    endTime: "10:30",
    labName: "Lab Dasar Teknik Elektro",
    kelas: "2A-TLI",
    imageUrl: "/images/labs/instalasi.jpeg",
  },
  {
    courseName: "Pengukuran Listrik",
    keywords: ["pengukuran", "alat ukur"],
    startTime: "13:00",
    endTime: "15:30",
    labName: "Lab Pengukuran & Instrumentasi",
    kelas: "2A-TLI",
    imageUrl: "/images/labs/instalasi.jpeg",
  },
  {
    courseName: "Gambar Teknik/CAD",
    keywords: ["gambar", "cad"],
    startTime: "08:00",
    endTime: "10:30",
    labName: "Lab Komputasi & CAD",
    kelas: "2A-TLI",
    imageUrl: "/images/labs/distribusi.jpeg",
  },
  {
    courseName: "Instalasi Listrik Tegangan Rendah & Menengah",
    keywords: ["instalasi", "panel", "tegangan"],
    startTime: "13:00",
    endTime: "16:00",
    labName: "Lab Instalasi & Sistem Tenaga Listrik",
    kelas: "2A-TLI",
    imageUrl: "/images/labs/instalasi.jpeg",
  },
  {
    courseName: "Mesin Listrik",
    keywords: ["mesin", "motor", "pengendalian daya"],
    startTime: "08:00",
    endTime: "11:30",
    labName: "Lab Mesin Listrik & Pengendalian Daya",
    kelas: "2A-TLI",
    imageUrl: "/images/labs/distribusi.jpeg",
  },
  {
    courseName: "Transformator",
    keywords: ["transformator", "trafo"],
    startTime: "13:00",
    endTime: "15:30",
    labName: "Lab Mesin Listrik & Pengendalian Daya",
    kelas: "2B-TLI",
    imageUrl: "/images/labs/distribusi.jpeg",
  },
  {
    courseName: "Sistem Distribusi Tenaga Listrik",
    keywords: ["distribusi"],
    startTime: "08:00",
    endTime: "10:30",
    labName: "Lab Distribusi & Sistem Tenaga",
    kelas: "2A-TLI",
    imageUrl: "/images/labs/distribusi.jpeg",
  },
  {
    courseName: "Elektronika Daya",
    keywords: ["elektronika"],
    startTime: "13:00",
    endTime: "15:30",
    labName: "Lab Elektronika Daya",
    kelas: "2A-TLI",
    imageUrl: "/images/labs/instalasi.jpeg",
  },
  {
    courseName: "Sistem Proteksi",
    keywords: ["proteksi"],
    startTime: "08:00",
    endTime: "10:30",
    labName: "Lab Proteksi Tenaga Listrik",
    kelas: "2A-TLI",
    imageUrl: "/images/labs/distribusi.jpeg",
  },
] as const;

// 3 weekday slots per week (Senin, Rabu, Jumat)
const WEEKLY_SLOTS = [
  { weekdayOffset: 0, tone: "green" as const }, // Senin
  { weekdayOffset: 2, tone: "blue" as const },  // Rabu
  { weekdayOffset: 4, tone: "amber" as const }, // Jumat
];

function toDateKey(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function KalenderPraktikumClient({
  userName,
  dbSchedules,
  practicums,
}: KalenderPraktikumClientProps) {
  const today = useMemo(() => new Date(), []);
  const todayKey = useMemo(() => toDateKey(today), [today]);

  const [alertVisible, setAlertVisible] = useState(true);
  const [viewMode, setViewMode] = useState<"ALL" | "TODAY">("ALL");
  const [selectedCourse, setSelectedCourse] = useState<string>("ALL");
  const [currentMonth, setCurrentMonth] = useState<Date>(
    () => new Date(today.getFullYear(), today.getMonth(), 1)
  );
  const [activePopoverEventId, setActivePopoverEventId] = useState<string | null>(
    null
  );
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        setActivePopoverEventId(null);
      }
    }
    function handleEsc(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setActivePopoverEventId(null);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  // Iteratively build 16-week semester schedule with 3 practicums/week (Senin, Rabu, Jumat)
  const allEvents = useMemo(() => {
    const events: KalenderEvent[] = [];
    const semesterStartMonday = new Date(2026, 8, 14); // 14 Sep 2026

    for (let week = 1; week <= 16; week++) {
      for (let slotIdx = 0; slotIdx < WEEKLY_SLOTS.length; slotIdx++) {
        const slot = WEEKLY_SLOTS[slotIdx];
        const courseIdx = ((week - 1) * 3 + slotIdx) % SEMESTER_COURSES.length;
        const cfg = SEMESTER_COURSES[courseIdx];

        const matchedPrac = practicums.find((p) =>
          cfg.keywords.some(
            (kw) =>
              p.courseTitle.toLowerCase().includes(kw) ||
              p.title.toLowerCase().includes(kw)
          )
        );
        const href = matchedPrac
          ? `/praktikum/${matchedPrac.id}`
          : "/kelas-pembelajaran";

        const eventDate = new Date(semesterStartMonday);
        eventDate.setDate(
          semesterStartMonday.getDate() + (week - 1) * 7 + slot.weekdayOffset
        );

        const topicSuffix =
          week === 8
            ? "UTS & Evaluasi K3"
            : week === 16
              ? "UAS & Evaluasi Akhir"
              : `Pertemuan ${week}`;

        events.push({
          id: `sem-w${week}-s${slotIdx}`,
          dateKey: toDateKey(eventDate),
          title: `${cfg.courseName} (${topicSuffix})`,
          courseName: cfg.courseName,
          meetingLabel: `Pertemuan ${week}/16`,
          startTime: cfg.startTime,
          endTime: cfg.endTime,
          labName: cfg.labName,
          kelas: cfg.kelas,
          href,
          imageUrl: cfg.imageUrl,
          tone: slot.tone,
        });
      }
    }

    // Merge real DB schedules
    for (const sch of dbSchedules) {
      const d = new Date(sch.scheduleDate);
      events.push({
        id: `db-${sch.id}`,
        dateKey: toDateKey(d),
        title: sch.title,
        courseName: sch.practicumTitle,
        meetingLabel: sch.practicumCode,
        startTime: sch.startTime,
        endTime: sch.endTime,
        labName: sch.labName,
        kelas: sch.kelas || "-",
        href: `/praktikum/${sch.practicumId}`,
        imageUrl: "/images/labs/instalasi.jpeg",
        tone: "blue",
      });
    }

    return events.sort((a, b) =>
      `${a.dateKey} ${a.startTime}`.localeCompare(`${b.dateKey} ${b.startTime}`)
    );
  }, [dbSchedules, practicums]);

  const filteredEvents = useMemo(() => {
    return allEvents.filter((ev) => {
      if (viewMode === "TODAY" && ev.dateKey !== todayKey) return false;
      if (selectedCourse !== "ALL" && ev.courseName !== selectedCourse) {
        return false;
      }
      return true;
    });
  }, [allEvents, viewMode, selectedCourse, todayKey]);

  const eventsByDate = useMemo(() => {
    const map = new Map<string, KalenderEvent[]>();
    for (const ev of filteredEvents) {
      const list = map.get(ev.dateKey) ?? [];
      list.push(ev);
      map.set(ev.dateKey, list);
    }
    return map;
  }, [filteredEvents]);

  const todayEvents = useMemo(
    () => allEvents.filter((ev) => ev.dateKey === todayKey),
    [allEvents, todayKey]
  );

  const calendarCells = useMemo(() => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const startOffset = (firstDay.getDay() + 6) % 7;

    const cells: { day: number | null; dateKey: string | null }[] = [];
    for (let i = 0; i < startOffset; i++) {
      cells.push({ day: null, dateKey: null });
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const dateObj = new Date(year, month, d);
      cells.push({ day: d, dateKey: toDateKey(dateObj) });
    }
    while (cells.length % 7 !== 0) {
      cells.push({ day: null, dateKey: null });
    }
    return cells;
  }, [currentMonth]);

  const firstName = userName.split(" ")[0];

  function prevMonth() {
    setActivePopoverEventId(null);
    setCurrentMonth(
      (prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1)
    );
  }

  function nextMonth() {
    setActivePopoverEventId(null);
    setCurrentMonth(
      (prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1)
    );
  }

  function goToToday() {
    setActivePopoverEventId(null);
    setCurrentMonth(new Date(today.getFullYear(), today.getMonth(), 1));
  }

  return (
    <div className="space-y-5">
      {/* Top Alert Banner */}
      {alertVisible && todayEvents.length > 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
                <Bell className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  Halo {firstName}, ada {todayEvents.length} jadwal praktikum
                  berlangsung hari ini!
                </p>
                <p className="text-xs text-slate-500">
                  Klik modul praktikum di bawah untuk menyiapkan kelengkapan K3
                  Anda.
                </p>
              </div>
            </div>
            <button
              type="button"
              aria-label="Tutup pengingat"
              onClick={() => setAlertVisible(false)}
              className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {todayEvents.map((ev) => (
              <div
                key={ev.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded bg-red-600 px-2 py-0.5 text-[10px] font-bold uppercase text-white">
                      {ev.meetingLabel}
                    </span>
                    <span className="font-mono text-[11px] font-medium text-slate-600">
                      {ev.startTime} - {ev.endTime}
                    </span>
                  </div>
                  <p className="mt-2 text-sm font-bold text-slate-900">
                    {ev.title}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">{ev.labName}</p>
                </div>

                <Link
                  href={ev.href}
                  className="mt-3 inline-flex min-h-[40px] items-center justify-center rounded-xl bg-red-600 px-4 text-xs font-semibold text-white hover:bg-red-700"
                >
                  Buka Modul K3
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main Calendar Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-600 text-white">
            <CalendarDays className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-heading text-lg font-bold text-slate-900">
              Kalender
            </h2>
            <p className="text-xs text-slate-500">
              Jadwal Praktikum Semester (3 Praktikum / Minggu · 16 Pertemuan)
            </p>
          </div>
        </div>

        {/* Filter Pills & Month Controls */}
        <div className="mt-5 flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setViewMode("ALL")}
              className={cn(
                "inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-4 text-xs font-semibold transition-colors",
                viewMode === "ALL"
                  ? "bg-red-600 text-white"
                  : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              )}
            >
              <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
              Semua Praktikum
            </button>

            <button
              type="button"
              onClick={() => {
                setViewMode("TODAY");
                goToToday();
              }}
              className={cn(
                "inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-4 text-xs font-semibold transition-colors",
                viewMode === "TODAY"
                  ? "bg-red-600 text-white"
                  : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              )}
            >
              Hari Ini ({todayEvents.length})
            </button>

            <div>
              <label htmlFor="kalender-mk-filter" className="sr-only">
                Filter Mata Kuliah
              </label>
              <select
                id="kalender-mk-filter"
                value={selectedCourse}
                onChange={(e) => setSelectedCourse(e.target.value)}
                className="h-10 rounded-full border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-700"
              >
                <option value="ALL">Semua Mata Kuliah (9)</option>
                {SEMESTER_COURSES.map((c) => (
                  <option key={c.courseName} value={c.courseName}>
                    {c.courseName}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="inline-flex items-center rounded-full border border-slate-200 bg-white px-1 py-1">
              <button
                type="button"
                aria-label="Bulan sebelumnya"
                onClick={prevMonth}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-600 hover:bg-slate-100"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="min-w-[120px] text-center text-xs font-bold text-slate-900">
                {MONTH_NAMES_ID[currentMonth.getMonth()]}{" "}
                {currentMonth.getFullYear()}
              </span>
              <button
                type="button"
                aria-label="Bulan berikutnya"
                onClick={nextMonth}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-600 hover:bg-slate-100"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              onClick={goToToday}
              className="inline-flex min-h-[40px] items-center rounded-full border border-red-200 bg-red-50 px-4 text-xs font-semibold text-red-700 hover:bg-red-100"
            >
              Hari Ini
            </button>
          </div>
        </div>

        {/* 7-Column Calendar Grid */}
        <div className="mt-5 overflow-x-auto pb-4">
          <div className="min-w-[680px]">
            <div className="grid grid-cols-7 border-b border-slate-200 pb-2 text-center text-[11px] font-bold tracking-wider text-slate-500">
              {DAY_HEADERS.map((day) => (
                <div key={day}>{day}</div>
              ))}
            </div>

            <div className="mt-2 grid grid-cols-7 gap-2">
              {calendarCells.map((cell, idx) => {
                if (!cell.day || !cell.dateKey) {
                  return (
                    <div
                      key={`empty-${idx}`}
                      className="min-h-[104px] rounded-xl bg-slate-50/50"
                    />
                  );
                }

                const dayEvents = eventsByDate.get(cell.dateKey) ?? [];
                const isToday = cell.dateKey === todayKey;
                const colIdx = idx % 7;
                const alignRight = colIdx >= 5;

                return (
                  <div
                    key={cell.dateKey}
                    className={cn(
                      "relative min-h-[104px] rounded-xl border p-2 transition-colors",
                      isToday
                        ? "border-2 border-emerald-500 bg-white"
                        : "border-slate-200 bg-white"
                    )}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span
                        className={cn(
                          "inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold",
                          isToday
                            ? "bg-emerald-600 text-white"
                            : "text-slate-700"
                        )}
                      >
                        {cell.day}
                      </span>
                      {isToday && (
                        <span className="text-[10px] font-bold uppercase text-emerald-700">
                          HARI INI
                        </span>
                      )}
                    </div>

                    <div className="mt-2 space-y-1">
                      {dayEvents.map((ev) => {
                        const isPopoverOpen = activePopoverEventId === ev.id;
                        const pillStyle =
                          ev.tone === "blue"
                            ? "bg-blue-50 text-blue-800 hover:bg-blue-100"
                            : ev.tone === "amber"
                              ? "bg-amber-50 text-amber-800 hover:bg-amber-100"
                              : "bg-emerald-50 text-emerald-800 hover:bg-emerald-100";
                        const dotStyle =
                          ev.tone === "blue"
                            ? "bg-blue-600"
                            : ev.tone === "amber"
                              ? "bg-amber-600"
                              : "bg-emerald-600";

                        return (
                          <div key={ev.id} className="relative">
                            <button
                              type="button"
                              onClick={() =>
                                setActivePopoverEventId(
                                  isPopoverOpen ? null : ev.id
                                )
                              }
                              aria-expanded={isPopoverOpen}
                              className={cn(
                                "flex w-full items-center gap-1.5 rounded-md px-2 py-1 text-left text-[11px] font-semibold transition-colors",
                                pillStyle
                              )}
                            >
                              <span
                                className={cn(
                                  "h-1.5 w-1.5 shrink-0 rounded-full",
                                  dotStyle
                                )}
                              />
                              <span className="truncate">{ev.courseName}</span>
                            </button>

                            {/* Floating Popover Card (KarirNex click-detail style) */}
                            {isPopoverOpen && (
                              <div
                                ref={popoverRef}
                                role="dialog"
                                aria-label={`Detail ${ev.title}`}
                                className={cn(
                                  "absolute bottom-full z-30 mb-2 w-80 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl",
                                  alignRight ? "right-0" : "left-0"
                                )}
                              >
                                <div className="flex items-start gap-3">
                                  <img
                                    src={ev.imageUrl}
                                    alt={ev.labName}
                                    width={48}
                                    height={48}
                                    className="h-12 w-12 shrink-0 rounded-xl border border-slate-200 object-cover"
                                  />
                                  <div className="min-w-0 flex-1">
                                    <div className="flex flex-wrap items-center gap-1.5">
                                      <span className="rounded bg-blue-600 px-2 py-0.5 text-[10px] font-bold uppercase text-white">
                                        {ev.meetingLabel}
                                      </span>
                                      <span className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10px] font-semibold text-slate-700">
                                        Kelas {ev.kelas}
                                      </span>
                                    </div>
                                    <p className="mt-1.5 font-heading text-sm font-bold leading-snug text-slate-900">
                                      {ev.title}
                                    </p>
                                    <p className="mt-1 text-[11px] text-slate-500">
                                      {ev.labName} ·{" "}
                                      {formatShortDateId(ev.dateKey)} ·{" "}
                                      {ev.startTime} - {ev.endTime}
                                    </p>
                                  </div>
                                </div>

                                <Link
                                  href={ev.href}
                                  className="mt-3 inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-4 text-xs font-semibold text-white hover:bg-blue-700"
                                >
                                  Buka Modul K3
                                  <ExternalLink
                                    className="h-3.5 w-3.5"
                                    aria-hidden="true"
                                  />
                                </Link>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
