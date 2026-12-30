"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, ClipboardCheck, Search, X } from "lucide-react";

interface GradebookRow {
  studentId: string;
  studentName: string;
  nimNip: string;
  kelas: string;
  practicumId: string;
  practicumTitle: string;
  bestPretestScore: number | null;
  hasAccessCard: boolean;
  hasWorkPermit: boolean;
  logbookId: string | null;
  logbookStatus: string | null;
  logbookScore: number | null;
  lecturerNotes: string | null;
  logbookSummary: string | null;
  logbookObservations: string | null;
}

interface LecturerDashboardClientProps {
  rows: GradebookRow[];
  totalStudents: number;
}

export function LecturerDashboardClient({
  rows,
  totalStudents,
}: LecturerDashboardClientProps) {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [selectedRow, setSelectedRow] = useState<GradebookRow | null>(null);
  const [score, setScore] = useState<string>("85");
  const [notes, setNotes] = useState<string>("");
  const [saving, setSaving] = useState(false);

  const filtered = rows.filter(
    (r) =>
      r.studentName.toLowerCase().includes(search.toLowerCase()) ||
      r.nimNip.toLowerCase().includes(search.toLowerCase()) ||
      r.practicumTitle.toLowerCase().includes(search.toLowerCase())
  );

  const passedAccessCards = rows.filter((r) => r.hasAccessCard).length;
  const submittedLogbooks = rows.filter(
    (r) => r.logbookStatus === "SUBMITTED" || r.logbookStatus === "GRADED"
  ).length;

  useEffect(() => {
    if (!selectedRow) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setSelectedRow(null);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [selectedRow]);

  function openGradeModal(row: GradebookRow) {
    setSelectedRow(row);
    setScore(row.logbookScore !== null ? String(row.logbookScore) : "85");
    setNotes(row.lecturerNotes || "");
  }

  async function handleSaveGrade(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedRow?.logbookId) return;
    setSaving(true);
    try {
      const res = await fetch("/api/logbook", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          logbookId: selectedRow.logbookId,
          score: Number(score),
          lecturerNotes: notes,
        }),
      });
      if (res.ok) {
        setSelectedRow(null);
        router.refresh();
      }
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-medium text-slate-500">Total Mahasiswa</p>
          <p className="mt-1.5 font-mono text-2xl font-bold text-slate-900">
            {totalStudents}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-medium text-slate-500">
            Access Card Terbit (Pre-Test &gt; 90)
          </p>
          <p className="mt-1.5 font-mono text-2xl font-bold text-green-700">
            {passedAccessCards}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-medium text-slate-500">
            Logbook Siap / Dinilai
          </p>
          <p className="mt-1.5 font-mono text-2xl font-bold text-red-600">
            {submittedLogbooks}
          </p>
        </div>
      </div>

      {/* LMS Gradebook */}
      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-heading text-base font-bold text-slate-900">
              Gradebook Kesiapan K3 &amp; Logbook Mahasiswa
            </h2>
            <p className="text-xs text-slate-500">
              Pantau status Pre-Test (&gt; 90), Access Card, Work Permit, dan
              beri nilai Logbook.
            </p>
          </div>
          <div className="relative w-full sm:w-64">
            <label htmlFor="gradebook-search" className="sr-only">
              Cari mahasiswa atau praktikum
            </label>
            <Search className="absolute left-3 top-3.5 h-4 w-4 text-slate-500" aria-hidden="true" />
            <input
              id="gradebook-search"
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari nama, NIM, praktikum..."
              className="h-11 w-full rounded-xl border border-slate-200 pl-9 pr-3 text-xs focus:border-red-500"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-100 bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-5 py-3.5">Mahasiswa</th>
                <th className="px-4 py-3.5">Modul Praktikum</th>
                <th className="px-4 py-3.5">Pre-Test</th>
                <th className="px-4 py-3.5">Access Card</th>
                <th className="px-4 py-3.5">Work Permit</th>
                <th className="px-4 py-3.5">Status Logbook</th>
                <th className="px-5 py-3.5 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((row) => (
                <tr key={`${row.studentId}-${row.practicumId}`} className="hover:bg-slate-50/70">
                  <td className="px-5 py-3.5">
                    <p className="font-semibold text-slate-900">{row.studentName}</p>
                    <p className="font-mono text-[11px] text-slate-500">
                      {row.nimNip} · {row.kelas}
                    </p>
                  </td>
                  <td className="px-4 py-3.5 font-medium text-slate-700">
                    {row.practicumTitle}
                  </td>
                  <td className="px-4 py-3.5 font-mono font-semibold">
                    {row.bestPretestScore !== null ? `${row.bestPretestScore}/100` : "-"}
                  </td>
                  <td className="px-4 py-3.5">
                    {row.hasAccessCard ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-2.5 py-0.5 font-semibold text-green-700">
                        <CheckCircle2 className="h-3 w-3" />
                        Aktif
                      </span>
                    ) : (
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-slate-500">
                        Belum
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3.5">
                    {row.hasWorkPermit ? (
                      <span className="rounded-full bg-green-50 px-2.5 py-0.5 font-semibold text-green-700">
                        Terbit
                      </span>
                    ) : (
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-slate-500">
                        Belum
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3.5">
                    {row.logbookStatus === "GRADED" ? (
                      <span className="rounded-full bg-green-50 px-2.5 py-0.5 font-semibold text-green-700">
                        Dinilai ({row.logbookScore})
                      </span>
                    ) : row.logbookStatus === "SUBMITTED" ? (
                      <span className="rounded-full bg-red-50 px-2.5 py-0.5 font-semibold text-red-700">
                        Perlu Dinilai
                      </span>
                    ) : row.logbookStatus === "DRAFT" ? (
                      <span className="rounded-full bg-amber-50 px-2.5 py-0.5 font-semibold text-amber-800">
                        Draft
                      </span>
                    ) : (
                      <span className="text-slate-400">Belum Mengisi</span>
                    )}
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    {row.logbookId ? (
                      <button
                        type="button"
                        onClick={() => openGradeModal(row)}
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-red-600 px-3.5 text-xs font-semibold text-white hover:bg-red-700"
                      >
                        <ClipboardCheck className="h-3.5 w-3.5" aria-hidden="true" />
                        {row.logbookStatus === "GRADED" ? "Edit Nilai" : "Nilai"}
                      </button>
                    ) : (
                      <span className="text-[11px] text-slate-600">-</span>
                    )}
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-5 py-8 text-center text-slate-500">
                    Tidak ada data mahasiswa yang cocok.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Grading Modal */}
      {selectedRow && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="grade-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3
                  id="grade-modal-title"
                  className="font-heading text-base font-bold text-slate-900"
                >
                  Penilaian Logbook Praktikum
                </h3>
                <p className="text-xs text-slate-600">
                  {selectedRow.studentName} ({selectedRow.nimNip})
                </p>
              </div>
              <button
                type="button"
                aria-label="Tutup modal penilaian"
                onClick={() => setSelectedRow(null)}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs">
              <div>
                <p className="font-semibold text-slate-700">Ringkasan Kegiatan:</p>
                <p className="mt-1 text-slate-600">{selectedRow.logbookSummary || "-"}</p>
              </div>
              <div>
                <p className="font-semibold text-slate-700">Hasil Pengamatan:</p>
                <p className="mt-1 text-slate-600">{selectedRow.logbookObservations || "-"}</p>
              </div>
            </div>

            <form onSubmit={handleSaveGrade} className="mt-4 space-y-4">
              <div>
                <label
                  htmlFor="grade-score-input"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Nilai Logbook (0 - 100)
                </label>
                <input
                  id="grade-score-input"
                  type="number"
                  min={0}
                  max={100}
                  required
                  value={score}
                  onChange={(e) => setScore(e.target.value)}
                  className="mt-1 h-11 w-full rounded-xl border border-slate-200 px-3.5 font-mono text-sm focus:border-red-500"
                />
              </div>

              <div>
                <label
                  htmlFor="grade-notes-input"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Catatan / Feedback Dosen
                </label>
                <textarea
                  id="grade-notes-input"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Catatan evaluasi praktikum atau K3..."
                  className="mt-1 w-full rounded-xl border border-slate-200 p-3 text-sm focus:border-red-500"
                />
              </div>

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedRow(null)}
                  className="min-h-[44px] rounded-xl border border-slate-200 px-4 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="min-h-[44px] rounded-xl bg-red-600 px-5 text-xs font-semibold text-white hover:bg-red-700 disabled:opacity-60"
                >
                  {saving ? "Menyimpan..." : "Simpan Nilai"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
