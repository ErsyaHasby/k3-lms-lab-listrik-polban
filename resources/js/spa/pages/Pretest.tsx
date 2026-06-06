import { useState, useEffect } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { Button } from "@/Components/ui/button";
import { pretestApi } from "@spa/lib/api";
import {
  Shield,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  XCircle,
  Loader2,
  RotateCcw,
  ArrowRight,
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
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <Loader2 className="w-10 h-10 animate-spin text-primary mx-auto" />
          <p className="text-muted-foreground">Memuat soal pre-test...</p>
        </div>
      </div>
    );
  }

  // Result state
  if (result) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="max-w-lg w-full bg-card rounded-2xl border border-border/60 shadow-2xl p-8 space-y-8 animate-in zoom-in-95 duration-500">
          {/* Result Icon */}
          <div className="text-center space-y-4">
            <div
              className={`mx-auto w-28 h-28 rounded-full flex items-center justify-center shadow-2xl ${
                result.passed
                  ? "bg-gradient-to-br from-green-400 to-green-600"
                  : "bg-gradient-to-br from-red-400 to-red-600"
              }`}
            >
              {result.passed ? (
                <CheckCircle2 className="w-16 h-16 text-white" strokeWidth={2.5} />
              ) : (
                <XCircle className="w-16 h-16 text-white" strokeWidth={2.5} />
              )}
            </div>
            <div className="space-y-1">
              <h2 className="text-3xl font-bold text-foreground">
                {result.passed ? "Selamat, Anda Lulus!" : "Belum Berhasil"}
              </h2>
              <p className="text-muted-foreground">{result.message}</p>
            </div>
          </div>

          {/* Score Card */}
          <div className="bg-secondary/50 rounded-xl p-6 border border-border/40 space-y-4">
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-1">Skor Anda</p>
              <p
                className={`text-5xl font-black ${
                  result.passed ? "text-green-500" : "text-red-500"
                }`}
              >
                {result.score}
              </p>
              <p className="text-xs text-muted-foreground mt-1">dari 100</p>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="bg-background rounded-lg p-3 text-center border border-border/40">
                <p className="font-bold text-foreground text-lg">{result.correct_answers}</p>
                <p className="text-muted-foreground text-xs">Jawaban Benar</p>
              </div>
              <div className="bg-background rounded-lg p-3 text-center border border-border/40">
                <p className="font-bold text-foreground text-lg">
                  {result.total_questions - result.correct_answers}
                </p>
                <p className="text-muted-foreground text-xs">Jawaban Salah</p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-3">
            {result.passed ? (
              <Button
                onClick={handleProceed}
                size="lg"
                className="w-full gap-2 shadow-lg shadow-primary/20"
              >
                Lanjutkan ke Praktikum
                <ArrowRight className="w-5 h-5" />
              </Button>
            ) : (
              <Button
                onClick={handleRetry}
                size="lg"
                className="w-full gap-2 shadow-lg shadow-primary/20"
              >
                <RotateCcw className="w-5 h-5" />
                Coba Lagi
              </Button>
            )}
            <Link
              to="/"
              className="block text-center text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              ← Kembali ke Beranda
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Quiz state
  return (
    <div className="min-h-screen bg-background font-sans">
      {/* Top Bar */}
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-xl border-b border-border shadow-sm">
        <div className="container mx-auto max-w-3xl px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Shield className="w-5 h-5 text-primary" />
              <span className="font-bold text-foreground text-sm md:text-base">Pre-Test K3</span>
            </div>

            <div className="flex items-center gap-3 text-xs md:text-sm text-muted-foreground">
              <span className="hidden sm:inline">{name}</span>
              <span className="font-mono bg-secondary px-2 py-1 rounded-md text-foreground">{nim}</span>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-3 relative">
            <div className="h-2 bg-secondary rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-primary to-primary/80 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="flex justify-between mt-1.5">
              <span className="text-xs text-muted-foreground">
                {answeredCount} dari {questions.length} terjawab
              </span>
              <span className="text-xs font-bold text-primary">
                {Math.round(progress)}%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Question Card */}
      <main className="container mx-auto max-w-3xl px-4 py-8 md:py-12">
        {currentQuestion && (
          <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300" key={currentQuestion.id}>
            {/* Question Number Badge */}
            <div className="flex items-center gap-3">
              <span className="flex items-center justify-center w-10 h-10 rounded-full bg-primary text-white font-bold text-sm shadow-lg shadow-primary/20">
                {currentIndex + 1}
              </span>
              <span className="text-sm text-muted-foreground">
                dari {questions.length} soal
              </span>
            </div>

            {/* Question Text */}
            <h2 className="text-xl md:text-2xl font-bold text-foreground leading-relaxed">
              {currentQuestion.question}
            </h2>

            {/* Options */}
            <div className="space-y-3">
              {(["A", "B", "C", "D"] as const).map((letter) => {
                const optionKey = `option_${letter.toLowerCase()}` as keyof Question;
                const optionText = currentQuestion[optionKey] as string;
                const isSelected = answers[currentQuestion.id] === letter;

                return (
                  <button
                    key={letter}
                    onClick={() => handleAnswer(currentQuestion.id, letter)}
                    className={`w-full flex items-center gap-4 p-4 md:p-5 rounded-xl border-2 transition-all duration-200 text-left group ${
                      isSelected
                        ? "border-primary bg-primary/5 shadow-md shadow-primary/10"
                        : "border-border/60 bg-card hover:border-primary/30 hover:bg-primary/5 hover:shadow-sm"
                    }`}
                  >
                    <span
                      className={`flex-shrink-0 flex items-center justify-center w-9 h-9 rounded-full font-bold text-sm transition-all ${
                        isSelected
                          ? "bg-primary text-white shadow-lg shadow-primary/30"
                          : "bg-secondary text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary"
                      }`}
                    >
                      {letter}
                    </span>
                    <span
                      className={`text-sm md:text-base leading-relaxed ${
                        isSelected ? "text-foreground font-medium" : "text-muted-foreground group-hover:text-foreground"
                      }`}
                    >
                      {optionText}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between pt-6 border-t border-border/50">
              <Button
                variant="outline"
                onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
                disabled={currentIndex === 0}
                className="gap-2"
              >
                <ChevronLeft className="w-4 h-4" />
                Sebelumnya
              </Button>

              <div className="hidden sm:flex items-center gap-1.5">
                {questions.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    className={`w-8 h-8 rounded-lg text-xs font-bold transition-all ${
                      idx === currentIndex
                        ? "bg-primary text-white shadow-lg shadow-primary/20"
                        : answers[questions[idx].id]
                        ? "bg-primary/15 text-primary border border-primary/30"
                        : "bg-secondary text-muted-foreground hover:bg-primary/10"
                    }`}
                  >
                    {idx + 1}
                  </button>
                ))}
              </div>

              {currentIndex === questions.length - 1 ? (
                <Button
                  onClick={handleSubmit}
                  disabled={!allAnswered || isSubmitting}
                  className="gap-2 shadow-lg shadow-primary/20"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Mengirim...
                    </>
                  ) : !allAnswered ? (
                    `${questions.length - answeredCount} soal belum dijawab`
                  ) : (
                    <>
                      Kirim Jawaban
                      <CheckCircle2 className="w-4 h-4" />
                    </>
                  )}
                </Button>
              ) : (
                <Button
                  onClick={() => setCurrentIndex((prev) => Math.min(questions.length - 1, prev + 1))}
                  className="gap-2"
                >
                  Selanjutnya
                  <ChevronRight className="w-4 h-4" />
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
