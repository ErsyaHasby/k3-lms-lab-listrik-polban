import { useState, useEffect } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { Button } from "@/Components/ui/button";
import { pretestApi } from "@spa/lib/api";
import {
  Shield,
  ShieldAlert,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Loader2,
  RotateCcw,
  ArrowRight,
  AlertTriangle,
} from "lucide-react";

interface Question {
  id: number;
  question: string;
  option_a: string;
  option_b: string;
  option_c: string;
  option_d: string;
  order: number;
}

const Pretest = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const nim = searchParams.get("nim") || "";
  const name = searchParams.get("name") || "";
  const redirectTo = searchParams.get("redirect") || "/";

  // Extract practicum_id from redirect URL (e.g., /practicum/9 -> 9)
  const practicumId = redirectTo.match(/\/practicum\/(\d+)/)?.[1] || null;

  const [questions, setQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<{
    passed: boolean;
    score: number;
    correct_answers: number;
    total_questions: number;
    message: string;
  } | null>(null);

  useEffect(() => {
    if (!nim || !name) {
      navigate("/");
      return;
    }
    loadQuestions();
  }, []);

  const loadQuestions = async () => {
    try {
      const res = await pretestApi.getQuestions(practicumId);
      setQuestions(res.data || []);
    } catch (err) {
      console.error("Failed to load questions:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAnswer = (questionId: number, answer: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: answer }));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const res = await pretestApi.submit({ nim, name, answers, practicum_id: practicumId });
      setResult(res);
      // Save to localStorage if passed so PretestGate auto-verifies next time
      if (res.passed) {
        // Store per practicum - include practicum_id in key
        const storageKey = practicumId
          ? `k3_verified_student_practicum_${practicumId}`
          : 'k3_verified_student';
        localStorage.setItem(storageKey, JSON.stringify({ nim, name, practicum_id: practicumId }));
        // Invalidate user query to force refetch with updated has_completed_pretest
        queryClient.invalidateQueries({ queryKey: ['user'] });
      }
    } catch (err: any) {
      console.error("Failed to submit:", err);
      setResult({
        passed: false,
        score: 0,
        correct_answers: 0,
        total_questions: questions.length,
        message: err.message || "Terjadi kesalahan saat mengirim jawaban.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRetry = () => {
    setAnswers({});
    setCurrentIndex(0);
    setResult(null);
  };

  const handleProceed = async () => {
    // Ensure user query is refetched before navigating
    await queryClient.refetchQueries({ queryKey: ['user'] });
    navigate(redirectTo);
  };

  const currentQuestion = questions[currentIndex];
  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === questions.length;
  const progress = questions.length > 0 ? (answeredCount / questions.length) * 100 : 0;

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-4">
        <div className="text-center space-y-3">
          <Loader2 className="w-9 h-9 animate-spin text-red-600 mx-auto" aria-hidden="true" />
          <p className="text-sm text-zinc-600">Memuat soal pre-test K3...</p>
        </div>
      </div>
    );
  }

  // Empty state
  if (!result && questions.length === 0) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-4">
        <div className="max-w-md w-full rounded-xl border border-zinc-200 bg-white p-6 text-center space-y-4">
          <AlertTriangle className="w-10 h-10 text-amber-600 mx-auto" aria-hidden="true" />
          <div className="space-y-1">
            <h1 className="font-heading text-lg font-bold text-zinc-900">Soal Pre-Test Belum Tersedia</h1>
            <p className="text-sm text-zinc-600">
              Belum ada soal pre-test yang terdaftar untuk praktikum ini. Silakan hubungi instruktur lab.
            </p>
          </div>
          <Link
            to="/"
            className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-zinc-300 px-5 text-sm font-semibold text-zinc-800 hover:bg-zinc-50"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    );
  }

  // Result state
  if (result) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-4">
        <div className="max-w-lg w-full bg-white rounded-2xl border border-zinc-200 shadow-sm p-6 sm:p-8 space-y-6">
          {/* Semantic Status Banner */}
          <div
            className={`rounded-xl border p-5 text-center space-y-3 ${
              result.passed
                ? "bg-[#F0FDF4] border-green-200 text-green-800"
                : "bg-[#FEF2F2] border-red-200 text-red-900"
            }`}
          >
            <div
              className={`mx-auto w-14 h-14 rounded-full flex items-center justify-center ${
                result.passed ? "bg-[#16A34A] text-white" : "bg-[#991B1B] text-white"
              }`}
            >
              {result.passed ? (
                <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
              ) : (
                <ShieldAlert className="w-8 h-8" aria-hidden="true" />
              )}
            </div>
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-wide">
                {result.passed ? "Status Aman" : "Belum Memenuhi Syarat K3"}
              </p>
              <h1 className="font-heading text-2xl font-bold text-zinc-900">
                {result.passed ? "Lulus Pre-Test K3" : "Gagal Pre-Test K3"}
              </h1>
              <p className={`text-sm ${result.passed ? "text-green-700" : "text-red-800"}`}>
                {result.message}
              </p>
            </div>
          </div>

          {/* Score Card */}
          <div className="bg-[#F8FAFC] rounded-xl p-5 border border-zinc-200 space-y-4">
            <div className="text-center">
              <p className="text-xs font-medium text-zinc-500 mb-1">Skor Akhir</p>
              <p
                className={`font-numeric text-5xl font-bold ${
                  result.passed ? "text-green-700" : "text-red-800"
                }`}
              >
                {result.score}
              </p>
              <p className="text-xs text-zinc-500 mt-1">dari 100</p>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="bg-white rounded-lg p-3 text-center border border-zinc-200">
                <p className="font-numeric font-bold text-zinc-900 text-lg">{result.correct_answers}</p>
                <p className="text-zinc-600 text-xs">Jawaban Benar</p>
              </div>
              <div className="bg-white rounded-lg p-3 text-center border border-zinc-200">
                <p className="font-numeric font-bold text-zinc-900 text-lg">
                  {result.total_questions - result.correct_answers}
                </p>
                <p className="text-zinc-600 text-xs">Jawaban Salah</p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-3">
            {result.passed ? (
              <Button
                type="button"
                onClick={handleProceed}
                size="lg"
                className="min-h-[44px] w-full gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold"
              >
                Lanjutkan ke Praktikum
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            ) : (
              <Button
                type="button"
                onClick={handleRetry}
                size="lg"
                className="min-h-[44px] w-full gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                Ulangi Pre-Test
              </Button>
            )}
            <Link
              to="/"
              className="flex min-h-[44px] items-center justify-center text-sm font-medium text-zinc-600 hover:text-red-700 transition-colors"
            >
              Kembali ke Beranda
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Quiz state
  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Top Bar */}
      <div className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-zinc-200">
        <div className="mx-auto max-w-3xl px-4 py-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Shield className="w-5 h-5 text-red-600" aria-hidden="true" />
              <span className="font-heading font-bold text-zinc-900 text-sm md:text-base">Pre-Test K3</span>
            </div>

            <div className="flex items-center gap-2.5 text-xs md:text-sm text-zinc-600">
              <span className="hidden sm:inline font-medium text-zinc-800">{name}</span>
              <span className="font-numeric bg-zinc-100 border border-zinc-200 px-2.5 py-1 rounded-md text-zinc-800">{nim}</span>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-3 relative">
            <div
              role="progressbar"
              aria-valuenow={Math.round(progress)}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Progres pengerjaan pre-test"
              className="h-2 bg-zinc-100 rounded-full overflow-hidden"
            >
              <div
                className="h-full bg-red-600 rounded-full transition-all duration-300 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="flex justify-between mt-1.5">
              <span className="text-xs text-zinc-600 font-numeric">
                {answeredCount} dari {questions.length} terjawab
              </span>
              <span className="text-xs font-semibold text-red-700 font-numeric">
                {Math.round(progress)}%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Question Card */}
      <main className="mx-auto max-w-3xl px-4 py-8 md:py-10">
        {currentQuestion && (
          <div className="space-y-6" key={currentQuestion.id}>
            {/* Question Number Badge */}
            <div className="flex items-center gap-3">
              <span className="font-numeric flex items-center justify-center w-9 h-9 rounded-lg bg-red-50 border border-red-200 text-red-700 font-bold text-sm">
                {currentIndex + 1}
              </span>
              <span className="text-sm text-zinc-600 font-numeric">
                Soal {currentIndex + 1} dari {questions.length}
              </span>
            </div>

            {/* Question Text */}
            <h1 className="font-heading text-xl md:text-2xl font-bold text-zinc-900 leading-snug">
              {currentQuestion.question}
            </h1>

            {/* Options */}
            <div className="space-y-3">
              {(["A", "B", "C", "D"] as const).map((letter) => {
                const optionKey = `option_${letter.toLowerCase()}` as keyof Question;
                const optionText = currentQuestion[optionKey] as string;
                const isSelected = answers[currentQuestion.id] === letter;

                return (
                  <button
                    type="button"
                    key={letter}
                    onClick={() => handleAnswer(currentQuestion.id, letter)}
                    className={`min-h-[48px] w-full flex items-center gap-3.5 p-4 rounded-xl border transition-colors text-left group ${
                      isSelected
                        ? "border-red-600 bg-red-50/70"
                        : "border-zinc-200 bg-white hover:border-red-300 hover:bg-red-50/30"
                    }`}
                  >
                    <span
                      className={`flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-lg font-numeric font-bold text-sm transition-colors ${
                        isSelected
                          ? "bg-red-600 text-white"
                          : "bg-zinc-100 text-zinc-700 group-hover:bg-red-100 group-hover:text-red-700"
                      }`}
                    >
                      {letter}
                    </span>
                    <span
                      className={`text-sm md:text-base leading-relaxed ${
                        isSelected ? "text-zinc-900 font-medium" : "text-zinc-700"
                      }`}
                    >
                      {optionText}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between gap-3 pt-6 border-t border-zinc-200">
              <Button
                type="button"
                variant="outline"
                onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
                disabled={currentIndex === 0}
                className="min-h-[44px] gap-1.5 border-zinc-300 text-zinc-700 hover:border-red-300 hover:text-red-700"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                Sebelumnya
              </Button>

              <div className="hidden sm:flex items-center gap-1.5 flex-wrap justify-center">
                {questions.map((q, idx) => (
                  <button
                    type="button"
                    key={q.id}
                    aria-label={`Soal nomor ${idx + 1}`}
                    onClick={() => setCurrentIndex(idx)}
                    className={`w-9 h-9 rounded-lg font-numeric text-xs font-semibold transition-colors ${
                      idx === currentIndex
                        ? "bg-red-600 text-white"
                        : answers[q.id]
                        ? "bg-red-50 text-red-700 border border-red-200"
                        : "bg-zinc-100 text-zinc-600 hover:bg-red-50 hover:text-red-700"
                    }`}
                  >
                    {idx + 1}
                  </button>
                ))}
              </div>

              {currentIndex === questions.length - 1 ? (
                <Button
                  type="button"
                  onClick={handleSubmit}
                  disabled={!allAnswered || isSubmitting}
                  className="min-h-[44px] gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      Mengirim...
                    </>
                  ) : !allAnswered ? (
                    `${questions.length - answeredCount} soal belum dijawab`
                  ) : (
                    <>
                      Kirim Jawaban
                      <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    </>
                  )}
                </Button>
              ) : (
                <Button
                  type="button"
                  onClick={() => setCurrentIndex((prev) => Math.min(questions.length - 1, prev + 1))}
                  className="min-h-[44px] gap-1.5 bg-red-600 hover:bg-red-700 text-white font-semibold"
                >
                  Selanjutnya
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </Button>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Pretest;
