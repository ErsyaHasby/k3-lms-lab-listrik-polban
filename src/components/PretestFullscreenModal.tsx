"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Clock,
  LayoutGrid,
  ListChecks,
  ShieldCheck,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

export interface PretestQuestionItem {
  id: string;
  question: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
}

interface PretestFullscreenModalProps {
  isOpen: boolean;
  practicumTitle: string;
  practicumCode: string;
  questions: PretestQuestionItem[];
  submitting: boolean;
  onClose: () => void;
  onSubmit: (answers: Record<string, string>) => Promise<void>;
}

const DURATION_SECONDS = 15 * 60; // 15 menit

function formatTimer(totalSeconds: number): string {
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;
  return [hrs, mins, secs]
    .map((v) => String(v).padStart(2, "0"))
    .join(" : ");
}

export function PretestFullscreenModal({
  isOpen,
  practicumTitle,
  practicumCode,
  questions,
  submitting,
  onClose,
  onSubmit,
}: PretestFullscreenModalProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [secondsLeft, setSecondsLeft] = useState(DURATION_SECONDS);
  const [gridOpen, setGridOpen] = useState(false);
  const [confirmExitOpen, setConfirmExitOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Reset state whenever modal opens
  useEffect(() => {
    if (isOpen) {
      setCurrentIndex(0);
      setAnswers({});
      setSecondsLeft(DURATION_SECONDS);
      setGridOpen(false);
      setConfirmExitOpen(false);
    }
  }, [isOpen]);

  // Countdown timer
  useEffect(() => {
    if (!isOpen || submitting) return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [isOpen, submitting]);

  // Warn before browser tab close/refresh when progress exists
  useEffect(() => {
    if (!isOpen) return;
    function handleBeforeUnload(e: BeforeUnloadEvent) {
      e.preventDefault();
      e.returnValue = "";
    }
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [isOpen]);

  if (!mounted || !isOpen || questions.length === 0) return null;

  const currentQuestion = questions[currentIndex];
  const answeredCount = Object.keys(answers).length;
  const progressPct = Math.round((answeredCount / questions.length) * 100);
  const isLast = currentIndex === questions.length - 1;
  const allAnswered = answeredCount === questions.length;

  function handleConfirmExit() {
    setConfirmExitOpen(false);
    setAnswers({});
    setCurrentIndex(0);
    onClose();
  }

  async function handleFinish() {
    await onSubmit(answers);
  }

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex flex-col bg-white text-slate-900"
      role="dialog"
      aria-modal="true"
      aria-label={`Pre-Test ${practicumTitle}`}
    >
      {/* Top Bar */}
      <header className="relative border-b border-slate-200 bg-white px-4 py-3 sm:px-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          {/* Left: Exit Button */}
          <button
            type="button"
            onClick={() => setConfirmExitOpen(true)}
            disabled={submitting}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-700"
          >
            <X className="h-4 w-4" aria-hidden="true" />
            <span>Keluar</span>
          </button>

          {/* Center: Timer + Progress Bar */}
          <div className="flex flex-1 flex-col items-center">
            <div className="flex items-center gap-2 font-mono text-sm font-bold text-slate-800 sm:text-base">
              <Clock className="h-4 w-4 text-red-600" aria-hidden="true" />
              <span>{formatTimer(secondsLeft)}</span>
            </div>
            <div className="mt-1.5 h-1.5 w-full max-w-md overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full rounded-full bg-red-600 transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          {/* Right: Question Grid Popover + Prev/Next */}
          <div className="relative flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setGridOpen((prev) => !prev)}
              aria-expanded={gridOpen}
              aria-label="Daftar nomor soal"
              className={cn(
                "inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors",
                gridOpen
                  ? "border-red-600 bg-red-600 text-white"
                  : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
              )}
            >
              <LayoutGrid className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              aria-label="Soal sebelumnya"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              disabled={isLast}
              onClick={() =>
                setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))
              }
              aria-label="Soal selanjutnya"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>

            {/* Question Grid Popover */}
            {gridOpen && (
              <div className="absolute right-0 top-12 z-20 w-72 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl">
                <div className="mb-3 flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-800">
                    Navigasi Soal
                  </span>
                  <span className="font-mono text-slate-500">
                    {answeredCount}/{questions.length} dijawab
                  </span>
                </div>
                <div className="grid grid-cols-5 gap-2">
                  {questions.map((q, idx) => {
                    const isCurrent = idx === currentIndex;
                    const isAnswered = Boolean(answers[q.id]);
                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => {
                          setCurrentIndex(idx);
                          setGridOpen(false);
                        }}
                        className={cn(
                          "flex h-10 w-full items-center justify-center rounded-lg border text-xs font-bold transition-colors",
                          isCurrent
                            ? "border-red-600 bg-red-50 text-red-700 ring-2 ring-red-100"
                            : isAnswered
                              ? "border-green-200 bg-green-50 text-green-700"
                              : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                        )}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Split Content */}
      <main className="flex-1 overflow-y-auto px-4 py-8 sm:px-8">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: Question Prompt */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2">
              <span className="rounded-md bg-red-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-red-700">
                {practicumCode}
              </span>
              <span className="text-xs font-semibold text-slate-500">
                {practicumTitle}
              </span>
            </div>

            <h2 className="mt-4 font-heading text-lg font-bold text-slate-900 sm:text-xl">
              Nomor {currentIndex + 1}
              <span className="font-normal text-slate-400">
                {" "}
                / {questions.length}
              </span>
            </h2>

            <div className="mt-4 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
              <p className="text-base leading-relaxed text-slate-800">
                {currentQuestion.question}
              </p>
            </div>

            <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
              <ShieldCheck className="h-4 w-4 text-red-600" aria-hidden="true" />
              <span>
                Syarat lulus Pre-Test K3 adalah skor lebih dari 90 (&gt; 90).
              </span>
            </div>
          </div>

          {/* Right: Options Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-5">
              <div className="mb-3 flex items-center justify-between text-xs text-slate-500">
                <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700">
                  <ListChecks className="h-4 w-4 text-red-600" aria-hidden="true" />
                  Pilih Jawaban
                </span>
                <span className="font-mono">
                  {answeredCount}/{questions.length} terjawab
                </span>
              </div>

              <div className="space-y-2.5">
                {(["A", "B", "C", "D"] as const).map((opt) => {
                  const text =
                    opt === "A"
                      ? currentQuestion.optionA
                      : opt === "B"
                        ? currentQuestion.optionB
                        : opt === "C"
                          ? currentQuestion.optionC
                          : currentQuestion.optionD;
                  const selected = answers[currentQuestion.id] === opt;

                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() =>
                        setAnswers((prev) => ({
                          ...prev,
                          [currentQuestion.id]: opt,
                        }))
                      }
                      className={cn(
                        "flex min-h-[52px] w-full items-start gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-all",
                        selected
                          ? "border-red-600 bg-red-50 font-semibold text-red-900 shadow-xs"
                          : "border-slate-200 bg-white text-slate-700 hover:border-red-200 hover:bg-slate-50"
                      )}
                    >
                      <span
                        className={cn(
                          "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-bold",
                          selected
                            ? "bg-red-600 text-white"
                            : "bg-slate-100 text-slate-600"
                        )}
                      >
                        {opt}
                      </span>
                      <span className="leading-snug">{text}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 space-y-2.5">
                {!isLast ? (
                  <button
                    type="button"
                    onClick={() =>
                      setCurrentIndex((i) =>
                        Math.min(questions.length - 1, i + 1)
                      )
                    }
                    className="inline-flex min-h-[46px] w-full items-center justify-center rounded-xl bg-red-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-red-700"
                  >
                    Selanjutnya
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={submitting || !allAnswered}
                    onClick={handleFinish}
                    className="inline-flex min-h-[46px] w-full items-center justify-center rounded-xl bg-red-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-red-700 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-600"
                  >
                    {submitting
                      ? "Menilai Jawaban..."
                      : allAnswered
                        ? "Selesai & Kirim Jawaban"
                        : `Jawab Semua Soal (${answeredCount}/${questions.length})`}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Exit Confirmation Modal */}
      {confirmExitOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="exit-pretest-title"
          aria-describedby="exit-pretest-desc"
        >
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                <AlertTriangle className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3
                  id="exit-pretest-title"
                  className="font-heading text-base font-bold text-slate-900"
                >
                  Apakah Anda yakin akan keluar?
                </h3>
                <p
                  id="exit-pretest-desc"
                  className="mt-1.5 text-xs leading-relaxed text-slate-600"
                >
                  Progress Anda akan hilang dan semua jawaban yang sudah dipilih
                  tidak akan tersimpan.
                </p>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setConfirmExitOpen(false)}
                className="inline-flex min-h-[40px] items-center justify-center rounded-xl border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Lanjutkan Pre-Test
              </button>
              <button
                type="button"
                onClick={handleConfirmExit}
                className="inline-flex min-h-[40px] items-center justify-center rounded-xl bg-red-600 px-4 text-xs font-semibold text-white hover:bg-red-700"
              >
                Ya, Keluar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>,
    document.body
  );
}
