"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  ChevronLeft,
  ClipboardCheck,
  Clock,
  Download,
  FileText,
  ListChecks,
  Lock,
  Play,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import { cn, formatShortDateId } from "@/lib/utils";
import {
  downloadAccessCardPdf,
  downloadLogbookPdf,
  downloadWorkPermitPdf,
} from "@/lib/pdf-export";
import { PretestFullscreenModal } from "./PretestFullscreenModal";

interface HazardItem {
  hazard: string;
  risk: string;
  control: string;
}

interface QuestionItem {
  id: string;
  question: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
}

interface PracticumWorkspaceClientProps {
  studentName: string;
  nimNip: string;
  kelas: string | null;
  practicum: {
    id: string;
    code: string;
    title: string;
    description: string;
    sopSummary: string | null;
    hazards: HazardItem[];
    components: string[];
    instructions: string[];
  };
  questions: QuestionItem[];
  bestAttempt: {
    score: number;
    passed: boolean;
    createdAt: string;
  } | null;
  latestPermit: {
    permitNumber: string;
    apdChecked: string[];
    toolsChecked: string[];
    createdAt: string;
  } | null;
  logbook: {
    status: string;
    summary: string;
    observations: string;
    conclusion: string;
    score: number | null;
    lecturerNotes: string | null;
  } | null;
}

const apdOptions = [
  "Jas Laboratorium / Wearpack",
  "Sepatu Safety Berisolasi",
  "Kacamata Pelindung (Safety Glasses)",
  "Sarung Tangan Isolasi (jika diperlukan)",
];

const toolOptions = [
  "MCB Sumber Utama dalam posisi OFF",
  "Kabel Jumper & Probe dalam kondisi terisolasi baik",
  "Multimeter Digital berfungsi normal",
  "Tombol Emergency Stop bebas hambatan",
];

export function PracticumWorkspaceClient({
  studentName,
  nimNip,
  kelas,
  practicum,
  questions,
  bestAttempt,
  latestPermit,
  logbook,
}: PracticumWorkspaceClientProps) {
  const router = useRouter();
  const [activeStep, setActiveStep] = useState<number>(
    bestAttempt?.passed ? (latestPermit ? 5 : 3) : 1
  );

  // Pretest state
  const [pretestModalOpen, setPretestModalOpen] = useState(false);
  const [pretestSubmitting, setPretestSubmitting] = useState(false);
  const [pretestFeedback, setPretestFeedback] = useState<string | null>(null);

  // Work permit state
  const [apdChecked, setApdChecked] = useState<string[]>(apdOptions.slice(0, 3));
  const [toolsChecked, setToolsChecked] = useState<string[]>(toolOptions);
  const [hazardAck, setHazardAck] = useState(true);
  const [permitSaving, setPermitSaving] = useState(false);

  // Logbook state
  const [summary, setSummary] = useState(logbook?.summary || "");
  const [observations, setObservations] = useState(logbook?.observations || "");
  const [conclusion, setConclusion] = useState(logbook?.conclusion || "");
  const [logbookSaving, setLogbookSaving] = useState(false);
  const [logbookMsg, setLogbookMsg] = useState<string | null>(null);

  const passedPretest = Boolean(bestAttempt?.passed);
  const hasPermit = Boolean(latestPermit);

  const steps = [
    {
      num: 1,
      title: "Pre-Test K3 (> 90)",
      done: passedPretest,
      locked: false,
      icon: CheckCircle2,
    },
    {
      num: 2,
      title: "Access Card K3",
      done: passedPretest,
      locked: !passedPretest,
      icon: ShieldCheck,
    },
    {
      num: 3,
      title: "Job Safety Analysis",
      done: passedPretest,
      locked: !passedPretest,
      icon: ShieldAlert,
    },
    {
      num: 4,
      title: "Work Permit & Ceklis",
      done: hasPermit,
      locked: !passedPretest,
      icon: ClipboardCheck,
    },
    {
      num: 5,
      title: "Logbook Praktikum",
      done: logbook?.status === "SUBMITTED" || logbook?.status === "GRADED",
      locked: !hasPermit,
      icon: FileText,
    },
  ];

  async function handleSubmitPretest(submittedAnswers: Record<string, string>) {
    setPretestSubmitting(true);
    setPretestFeedback(null);
    try {
      const res = await fetch("/api/pretest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          practicumId: practicum.id,
          answers: submittedAnswers,
        }),
      });
      const data = await res.json();
      if (res.ok && data.attempt) {
        setPretestModalOpen(false);
        if (data.attempt.passed) {
          setPretestFeedback(
            `Selamat! Skor Anda ${data.attempt.score}/100. Access Card K3 otomatis diterbitkan.`
          );
          router.refresh();
          setActiveStep(2);
        } else {
          setPretestFeedback(
            `Skor Anda ${data.attempt.score}/100. Nilai harus lebih dari 90 (> 90) untuk lulus. Silakan coba lagi.`
          );
          router.refresh();
        }
      }
    } finally {
      setPretestSubmitting(false);
    }
  }

  async function handleSubmitPermit(e: React.FormEvent) {
    e.preventDefault();
    setPermitSaving(true);
    try {
      const res = await fetch("/api/work-permit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          practicumId: practicum.id,
          apdChecked,
          toolsChecked,
          hazardAcknowledged: hazardAck,
        }),
      });
      if (res.ok) {
        router.refresh();
        setActiveStep(5);
      }
    } finally {
      setPermitSaving(false);
    }
  }

  async function handleSaveLogbook(status: "DRAFT" | "SUBMITTED") {
    setLogbookSaving(true);
    setLogbookMsg(null);
    try {
      const res = await fetch("/api/logbook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          practicumId: practicum.id,
          summary,
          observations,
          conclusion,
          status,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setLogbookMsg(
          status === "SUBMITTED"
            ? "Logbook berhasil dikumpulkan untuk dinilai dosen."
            : "Draft logbook berhasil disimpan."
        );
        router.refresh();
      } else {
        setLogbookMsg(data.error || "Gagal menyimpan logbook.");
      }
    } finally {
      setLogbookSaving(false);
    }
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Full-Screen Minimal Top Bar (No Sidebar) */}
      <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <Link
            href="/lab-praktikum"
            aria-label="Kembali ke Lab Praktikum"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </Link>

          <nav
            aria-label="Tahapan Praktikum"
            className="flex flex-1 items-center gap-1.5 overflow-x-auto py-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {steps.map((st) => {
              const Icon = st.locked ? Lock : st.icon;
              const isActive = activeStep === st.num;
              return (
                <button
                  key={st.num}
                  type="button"
                  disabled={st.locked}
                  onClick={() => setActiveStep(st.num)}
                  className={cn(
                    "inline-flex min-h-[38px] shrink-0 items-center gap-2 rounded-full border px-3.5 text-xs font-semibold transition-colors",
                    isActive
                      ? "border-red-200 bg-red-50 text-red-700"
                      : st.locked
                        ? "cursor-not-allowed border-slate-100 bg-slate-50 text-slate-400"
                        : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  )}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    {st.num}. {st.title}
                  </span>
                  {st.done && (
                    <span className="rounded-full bg-green-100 px-1.5 py-0.5 text-[10px] font-bold text-green-700">
                      OK
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Full-Screen Workspace Content */}
      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <div className="mb-6">
          <span className="rounded-md bg-red-50 px-2.5 py-1 font-mono text-xs font-semibold text-red-700">
            {practicum.code}
          </span>
          <h1 className="mt-2.5 font-heading text-2xl font-bold text-slate-900 sm:text-3xl">
            {practicum.title}
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-slate-500">
            {practicum.description}
          </p>
        </div>

        <section>
          <div
            key={activeStep}
            className="animate-page-enter rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
          {/* STEP 1: PRE-TEST */}
          {activeStep === 1 && (
            <div>
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <h3 className="font-heading text-lg font-bold text-slate-900">
                    1. Pre-Test Keselamatan Kerja (K3)
                  </h3>
                  <p className="text-xs text-slate-500">
                    Syarat lulus: skor lebih dari 90 (&gt; 90) untuk membuka
                    Access Card dan JSA.
                  </p>
                </div>
                {bestAttempt && (
                  <span
                    className={cn(
                      "rounded-lg px-3 py-1 font-mono text-xs font-bold",
                      bestAttempt.passed
                        ? "bg-green-50 text-green-700"
                        : "bg-amber-50 text-amber-800"
                    )}
                  >
                    Skor Terbaik: {bestAttempt.score}/100
                  </span>
                )}
              </div>

              {pretestFeedback && (
                <div
                  className={cn(
                    "mt-4 rounded-xl border p-3.5 text-xs font-medium",
                    passedPretest
                      ? "border-green-200 bg-green-50 text-green-800"
                      : "border-amber-200 bg-amber-50 text-amber-800"
                  )}
                >
                  {pretestFeedback}
                </div>
              )}

              <div className="mt-5 grid gap-5 lg:grid-cols-12 lg:items-center">
                <div className="space-y-4 lg:col-span-7">
                  <div className="grid grid-cols-3 gap-3">
                    <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3 text-center">
                      <ShieldCheck
                        className="mx-auto h-4 w-4 text-red-600"
                        aria-hidden="true"
                      />
                      <p className="mt-1.5 text-xs font-semibold text-slate-700">
                        Pre-Test K3
                      </p>
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3 text-center">
                      <ListChecks
                        className="mx-auto h-4 w-4 text-red-600"
                        aria-hidden="true"
                      />
                      <p className="mt-1.5 text-xs font-semibold text-slate-700">
                        {questions.length} Soal
                      </p>
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3 text-center">
                      <Clock
                        className="mx-auto h-4 w-4 text-red-600"
                        aria-hidden="true"
                      />
                      <p className="mt-1.5 text-xs font-semibold text-slate-700">
                        15 Menit
                      </p>
                    </div>
                  </div>

                  <p className="text-xs leading-relaxed text-slate-600">
                    Kerjakan Pre-Test K3 dalam mode layar penuh tanpa gangguan.
                    Jika nilai belum mencapai di atas 90, Anda dapat mengulang
                    kembali sebelum memulai praktikum.
                  </p>
                </div>

                <div className="rounded-2xl border border-red-100 bg-gradient-to-br from-red-50/80 via-white to-rose-50/70 p-5 text-center lg:col-span-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-red-700">
                    Siap Mengerjakan?
                  </p>
                  <p className="mt-1 text-sm font-bold text-slate-900">
                    {practicum.title}
                  </p>
                  <p className="mt-1.5 text-xs text-slate-500">
                    Dengan menekan tombol di bawah, Anda akan masuk ke mode
                    layar penuh Pre-Test K3.
                  </p>
                  <button
                    type="button"
                    disabled={questions.length === 0}
                    onClick={() => setPretestModalOpen(true)}
                    className="mt-4 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 px-5 text-sm font-semibold text-white shadow-sm transition-all hover:from-red-700 hover:to-rose-700 disabled:opacity-60"
                  >
                    <Play className="h-4 w-4" aria-hidden="true" />
                    {bestAttempt ? "Ulangi Pre-Test" : "Mulai Pre-Test"}
                  </button>
                </div>
              </div>

              <PretestFullscreenModal
                isOpen={pretestModalOpen}
                practicumTitle={practicum.title}
                practicumCode={practicum.code}
                questions={questions}
                submitting={pretestSubmitting}
                onClose={() => setPretestModalOpen(false)}
                onSubmit={handleSubmitPretest}
              />
            </div>
          )}

          {/* STEP 2: ACCESS CARD */}
          {activeStep === 2 && (
            <div className="space-y-5">
              <div className="border-b border-slate-100 pb-4">
                <h3 className="font-heading text-lg font-bold text-slate-900">
                  2. Access Card K3 Laboratorium
                </h3>
                <p className="text-xs text-slate-500">
                  Kartu izin masuk laboratorium resmi setelah lulus Pre-Test K3.
                </p>
              </div>

              <div className="rounded-2xl border-2 border-red-600 bg-white p-6 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-red-600">
                      Access Card K3 Resmi
                    </p>
                    <h4 className="mt-1 font-heading text-lg font-bold text-slate-900">
                      {studentName}
                    </h4>
                    <p className="font-mono text-xs text-slate-500">
                      NIM: {nimNip} · Kelas: {kelas || "-"}
                    </p>
                  </div>
                  <span className="rounded-xl bg-green-50 px-3.5 py-2 font-mono text-xs font-bold text-green-700">
                    LULUS ({bestAttempt?.score}/100)
                  </span>
                </div>
                <p className="mt-4 text-xs text-slate-600">
                  Modul: <strong>{practicum.code}</strong> · {practicum.title}
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() =>
                    downloadAccessCardPdf({
                      studentName,
                      nim: nimNip,
                      kelas: kelas || "-",
                      practicumTitle: practicum.title,
                      practicumCode: practicum.code,
                      score: bestAttempt?.score ?? 100,
                      issuedAt: bestAttempt?.createdAt
                        ? formatShortDateId(bestAttempt.createdAt)
                        : formatShortDateId(new Date()),
                    })
                  }
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-red-600 px-5 text-xs font-semibold text-white hover:bg-red-700"
                >
                  <Download className="h-4 w-4" />
                  Unduh Access Card (PDF)
                </button>
                <button
                  type="button"
                  onClick={() => setActiveStep(3)}
                  className="inline-flex min-h-[44px] items-center rounded-xl border border-slate-200 px-5 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                >
                  Lanjut ke JSA
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: JSA */}
          {activeStep === 3 && (
            <div className="space-y-5">
              <div className="border-b border-slate-100 pb-4">
                <h3 className="font-heading text-lg font-bold text-slate-900">
                  3. Job Safety Analysis (JSA) & Komponen
                </h3>
                <p className="text-xs text-slate-500">
                  Pahami potensi bahaya dan langkah pengendalian sebelum mengisi
                  Work Permit.
                </p>
              </div>

              {practicum.sopSummary && (
                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-xs leading-relaxed text-red-900">
                  <strong>Ringkasan SOP K3:</strong> {practicum.sopSummary}
                </div>
              )}

              <div className="space-y-3">
                {practicum.hazards.map((hz, i) => (
                  <div
                    key={i}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <p className="font-bold text-slate-900">{hz.hazard}</p>
                      <span className="rounded bg-red-100 px-2 py-0.5 font-semibold text-red-700">
                        Risiko {hz.risk}
                      </span>
                    </div>
                    <p className="mt-1.5 text-slate-600">
                      <strong>Pengendalian:</strong> {hz.control}
                    </p>
                  </div>
                ))}
              </div>

              {practicum.components.length > 0 && (
                <div>
                  <h4 className="font-heading text-sm font-bold text-slate-900">
                    Daftar Komponen & Peralatan
                  </h4>
                  <ul className="mt-2 grid gap-1.5 text-xs text-slate-700 sm:grid-cols-2">
                    {practicum.components.map((comp, idx) => (
                      <li
                        key={idx}
                        className="rounded-lg border border-slate-200 bg-white px-3 py-2"
                      >
                        • {comp}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <button
                type="button"
                onClick={() => setActiveStep(4)}
                className="inline-flex min-h-[44px] items-center rounded-xl bg-red-600 px-5 text-xs font-semibold text-white hover:bg-red-700"
              >
                Lanjut ke Work Permit &amp; Ceklis
              </button>
            </div>
          )}

          {/* STEP 4: WORK PERMIT & CEKLIS */}
          {activeStep === 4 && (
            <div className="space-y-5">
              <div className="border-b border-slate-100 pb-4">
                <h3 className="font-heading text-lg font-bold text-slate-900">
                  4. Work Permit & Ceklis Peralatan
                </h3>
                <p className="text-xs text-slate-500">
                  Pastikan seluruh APD dan kesiapan peralatan telah diperiksa
                  sebelum praktik.
                </p>
              </div>

              {latestPermit && (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-xs text-green-800">
                  <div>
                    <strong>Work Permit Aktif:</strong> {latestPermit.permitNumber}
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      downloadWorkPermitPdf({
                        permitNumber: latestPermit.permitNumber,
                        studentName,
                        nim: nimNip,
                        practicumTitle: practicum.title,
                        apdList: latestPermit.apdChecked,
                        toolsList: latestPermit.toolsChecked,
                        createdAt: formatShortDateId(latestPermit.createdAt),
                      })
                    }
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-white px-3 font-semibold text-green-800 shadow-sm"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Unduh Work Permit PDF
                  </button>
                </div>
              )}

              <form onSubmit={handleSubmitPermit} className="space-y-5 text-xs">
                <div>
                  <p className="font-semibold text-slate-900">
                    Ceklis Alat Pelindung Diri (APD)
                  </p>
                  <div className="mt-2 space-y-2">
                    {apdOptions.map((item) => (
                      <label
                        key={item}
                        className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-slate-200 p-3"
                      >
                        <input
                          type="checkbox"
                          checked={apdChecked.includes(item)}
                          onChange={(e) =>
                            setApdChecked((prev) =>
                              e.target.checked
                                ? [...prev, item]
                                : prev.filter((x) => x !== item)
                            )
                          }
                          className="rounded text-red-600 focus:ring-red-500"
                        />
                        <span>{item}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="font-semibold text-slate-900">
                    Ceklis Kesiapan Panel & Alat Ukur
                  </p>
                  <div className="mt-2 space-y-2">
                    {toolOptions.map((item) => (
                      <label
                        key={item}
                        className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-slate-200 p-3"
                      >
                        <input
                          type="checkbox"
                          checked={toolsChecked.includes(item)}
                          onChange={(e) =>
                            setToolsChecked((prev) =>
                              e.target.checked
                                ? [...prev, item]
                                : prev.filter((x) => x !== item)
                            )
                          }
                          className="rounded text-red-600 focus:ring-red-500"
                        />
                        <span>{item}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 font-medium text-red-900">
                  <input
                    type="checkbox"
                    required
                    checked={hazardAck}
                    onChange={(e) => setHazardAck(e.target.checked)}
                    className="rounded text-red-600"
                  />
                  Saya telah membaca JSA dan siap mematuhi prosedur keselamatan K3.
                </label>

                <button
                  type="submit"
                  disabled={permitSaving}
                  className="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl bg-red-600 px-5 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60"
                >
                  {permitSaving ? "Menerbitkan..." : "Terbitkan Work Permit & Lanjut Logbook"}
                </button>
              </form>
            </div>
          )}

          {/* STEP 5: LOGBOOK */}
          {activeStep === 5 && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
                <div>
                  <h3 className="font-heading text-lg font-bold text-slate-900">
                    5. Logbook Praktikum
                  </h3>
                  <p className="text-xs text-slate-500">
                    Simpan Draft selama praktikum berlangsung, lalu klik Kumpulkan
                    jika sudah selesai.
                  </p>
                </div>
                {logbook && (
                  <span className="rounded-lg bg-slate-100 px-3 py-1 font-mono text-xs font-bold text-slate-800">
                    Status: {logbook.status}
                    {logbook.score !== null ? ` (${logbook.score}/100)` : ""}
                  </span>
                )}
              </div>

              {logbook?.lecturerNotes && (
                <div className="rounded-xl border border-green-200 bg-green-50 p-4 text-xs text-green-900">
                  <strong>Catatan Dosen:</strong> {logbook.lecturerNotes}
                </div>
              )}

              {logbookMsg && (
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs font-medium text-slate-800">
                  {logbookMsg}
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Ringkasan Kegiatan Praktikum
                  </label>
                  <textarea
                    rows={3}
                    value={summary}
                    onChange={(e) => setSummary(e.target.value)}
                    placeholder="Contoh: Merangkai sirkit kontrol DOL & Forward-Reverse..."
                    className="mt-1 w-full rounded-xl border border-slate-200 p-3 text-sm focus:border-red-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Hasil Pengamatan & Pengukuran
                  </label>
                  <textarea
                    rows={4}
                    value={observations}
                    onChange={(e) => setObservations(e.target.value)}
                    placeholder="Catat tegangan, arus start, arus nominal, atau respon proteksi..."
                    className="mt-1 w-full rounded-xl border border-slate-200 p-3 text-sm focus:border-red-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Kesimpulan
                  </label>
                  <textarea
                    rows={2}
                    value={conclusion}
                    onChange={(e) => setConclusion(e.target.value)}
                    placeholder="Kesimpulan hasil percobaan dan kepatuhan K3..."
                    className="mt-1 w-full rounded-xl border border-slate-200 p-3 text-sm focus:border-red-500 focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    disabled={logbookSaving}
                    onClick={() => handleSaveLogbook("DRAFT")}
                    className="inline-flex min-h-[44px] items-center rounded-xl border border-slate-200 bg-white px-5 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                  >
                    Simpan Draft
                  </button>
                  <button
                    type="button"
                    disabled={logbookSaving}
                    onClick={() => handleSaveLogbook("SUBMITTED")}
                    className="inline-flex min-h-[44px] items-center rounded-xl bg-red-600 px-5 text-xs font-semibold text-white hover:bg-red-700"
                  >
                    Kumpulkan Logbook
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      downloadLogbookPdf({
                        studentName,
                        nim: nimNip,
                        practicumTitle: practicum.title,
                        status: logbook?.status || "DRAFT",
                        summary,
                        observations,
                        conclusion,
                        score: logbook?.score,
                        lecturerNotes: logbook?.lecturerNotes,
                      })
                    }
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-200 px-4 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <Download className="h-4 w-4 text-red-600" />
                    Ekspor PDF
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
        </section>
      </main>
    </div>
  );
}
