"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Download,
  FlaskConical,
  MapPin,
  Users,
} from "lucide-react";
import { downloadAccessCardPdf } from "@/lib/pdf-export";
import { formatShortDateId } from "@/lib/utils";

export interface LabPracticumModule {
  id: string;
  code: string;
  title: string;
  description: string;
  courseTitle: string;
  passedPretest: boolean;
  bestScore: number | null;
  hasPermit: boolean;
  logbookStatus: string | null;
  lastAttemptAt: string | null;
}

export interface LabCatalogItem {
  id: string;
  code: string;
  name: string;
  location: string;
  description: string;
  capacity: number;
  imageUrl: string | null;
  practicums: LabPracticumModule[];
}

interface LabPracticumClientProps {
  studentName: string;
  nimNip: string;
  kelas: string | null;
  labs: LabCatalogItem[];
}

export function LabPracticumClient({
  studentName,
  nimNip,
  kelas,
  labs,
}: LabPracticumClientProps) {
  const [selectedLabId, setSelectedLabId] = useState<string | null>(null);

  const selectedLab = useMemo(
    () => labs.find((l) => l.id === selectedLabId) ?? null,
    [labs, selectedLabId]
  );

  if (selectedLab) {
    return (
      <div className="space-y-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center">
            <div>
              <button
                type="button"
                onClick={() => setSelectedLabId(null)}
                className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-red-600 hover:text-red-700"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Kembali ke Katalog Lab
              </button>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-red-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-red-700">
                  {selectedLab.code}
                </span>
                <h2 className="font-heading text-lg font-bold text-slate-900">
                  {selectedLab.name}
                </h2>
              </div>
              <p className="mt-1 text-xs text-slate-500">
                {selectedLab.location} · Pilih modul praktikum untuk mulai Pre-Test, Work Permit, dan Logbook.
              </p>
            </div>
            <span className="shrink-0 rounded-full bg-slate-100 px-3 py-1 font-mono text-xs font-semibold text-slate-700">
              {selectedLab.practicums.length} Modul
            </span>
          </div>

          {selectedLab.practicums.length > 0 ? (
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {selectedLab.practicums.map((prac) => {
                const completedSteps =
                  (prac.passedPretest ? 2 : 0) +
                  (prac.hasPermit ? 2 : 0) +
                  (prac.logbookStatus === "SUBMITTED" ||
                  prac.logbookStatus === "GRADED"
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
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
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
                        {prac.courseTitle}
                      </p>
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600">
                        {prac.description}
                      </p>

                      <div className="mt-3">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="font-medium text-slate-600">
                            Progres K3
                          </span>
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
                          <Download
                            className="h-3.5 w-3.5 text-red-600"
                            aria-hidden="true"
                          />
                          Card
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="mt-6 rounded-xl border border-dashed border-slate-200 bg-slate-50/50 p-8 text-center">
              <FlaskConical
                className="mx-auto h-9 w-9 text-red-600"
                aria-hidden="true"
              />
              <p className="mt-2 text-sm font-medium text-slate-700">
                Belum ada modul praktikum aktif di laboratorium ini.
              </p>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="border-b border-slate-100 pb-3">
          <h2 className="font-heading text-base font-bold text-slate-900">
            Katalog Laboratorium Listrik
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Pilih laboratorium untuk melihat daftar modul praktikum, mengerjakan Pre-Test K3, Work Permit, dan Logbook.
          </p>
        </div>

        <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {labs.map((lab) => (
            <article
              key={lab.id}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md"
            >
              <div>
                <div className="aspect-[16/9] w-full overflow-hidden border-b border-slate-100 bg-slate-100">
                  <img
                    src={lab.imageUrl || "/images/labs/instalasi.jpeg"}
                    alt={lab.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-red-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-red-700">
                      {lab.code}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500">
                      <Users className="h-3.5 w-3.5" aria-hidden="true" />
                      {lab.capacity} Mahasiswa
                    </span>
                  </div>

                  <h3 className="mt-3 font-heading text-base font-bold text-slate-900">
                    {lab.name}
                  </h3>
                  <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                    <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span className="truncate">{lab.location}</span>
                  </p>
                  <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-slate-600">
                    {lab.description}
                  </p>
                </div>
              </div>

              <div className="border-t border-slate-100 px-5 py-3.5">
                <button
                  type="button"
                  onClick={() => setSelectedLabId(lab.id)}
                  className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-4 text-xs font-semibold text-white transition-colors hover:bg-red-700"
                >
                  <span>Lihat {lab.practicums.length} Modul Praktikum</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
