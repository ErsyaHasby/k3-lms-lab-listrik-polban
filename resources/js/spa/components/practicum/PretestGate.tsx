import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@spa/components/ui/button";
import { Input } from "@spa/components/ui/input";
import { Label } from "@spa/components/ui/label";
import { pretestApi } from "@spa/lib/api";
import { Shield, ArrowRight, CheckCircle2, Loader2, AlertCircle } from "lucide-react";

const STORAGE_KEY = "k3_verified_student";

/** Save verified student to localStorage */
const saveVerifiedStudent = (nim: string, name: string) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ nim, name }));
};

/** Read verified student from localStorage */
const getVerifiedStudent = (): { nim: string; name: string } | null => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored);
  } catch {}
  return null;
};

interface PretestGateProps {
  practicumId: string;
  onVerified: (student: { nim: string; name: string }) => void;
}

type GateState =
  | "auto-checking"
  | "input"
  | "name-mismatch"
  | "not-passed"
  | "passed";

const PretestGate = ({ practicumId, onVerified }: PretestGateProps) => {
  const [nim, setNim] = useState("");
  const [name, setName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [gateState, setGateState] = useState<GateState>("auto-checking");
  const [actualName, setActualName] = useState(""); // The name stored in DB when mismatch
  const [verifiedStudent, setVerifiedStudent] = useState<{ nim: string; name: string } | null>(null);
  const navigate = useNavigate();

  // On mount: check if we have a stored verified student, and auto-verify
  useEffect(() => {
    const stored = getVerifiedStudent();
    if (stored && stored.nim && stored.name) {
      autoVerify(stored.nim, stored.name);
    } else {
      setGateState("input");
    }
  }, []);

  const autoVerify = async (storedNim: string, storedName: string) => {
    try {
      const result = await pretestApi.checkNim(storedNim, storedName, true); // confirm_name = true for auto-verify
      if (result.passed) {
        saveVerifiedStudent(storedNim, result.student?.name || storedName);
        onVerified({ nim: storedNim, name: result.student?.name || storedName });
        return;
      }
    } catch {
      // If auto-check fails, show the manual form
    }
    setGateState("input");
  };

  const handleCheck = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (nim.length !== 9 || !/^\d{9}$/.test(nim)) {
      setError("NIM harus terdiri dari 9 digit angka.");
      return;
    }

    if (!name.trim()) {
      setError("Nama lengkap wajib diisi.");
      return;
    }

    setIsLoading(true);
    try {
      const result = await pretestApi.checkNim(nim, name.trim());

      // Case: Name mismatch — ask for confirmation
      if (result.name_mismatch) {
        setActualName(result.actual_name);
        setGateState("name-mismatch");
        return;
      }

      if (result.passed) {
        saveVerifiedStudent(result.student.nim, result.student.name);
        setVerifiedStudent(result.student);
        setGateState("passed");
        setTimeout(() => {
          onVerified({ nim: result.student.nim, name: result.student.name });
        }, 1500);
      } else {
        setVerifiedStudent(result.student);
        setGateState("not-passed");
      }
    } catch (err: any) {
      setError(err.message || "Terjadi kesalahan. Silakan coba lagi.");
    } finally {
      setIsLoading(false);
    }
  };

  /** User confirms: "Ya, itu nama saya" */
  const handleConfirmName = async () => {
    setIsLoading(true);
    setError("");
    try {
      const result = await pretestApi.checkNim(nim, name.trim(), true); // confirm_name = true

      if (result.passed) {
        saveVerifiedStudent(result.student.nim, result.student.name);
        setVerifiedStudent(result.student);
        setGateState("passed");
        setTimeout(() => {
          onVerified({ nim: result.student.nim, name: result.student.name });
        }, 1500);
      } else {
        setVerifiedStudent(result.student);
        setGateState("not-passed");
      }
    } catch (err: any) {
      setError(err.message || "Terjadi kesalahan. Silakan coba lagi.");
      setGateState("input");
    } finally {
      setIsLoading(false);
    }
  };

  /** User says: "Bukan, itu bukan nama saya" */
  const handleDenyName = () => {
    setError("NIM tersebut sudah terdaftar dengan nama lain. Silakan periksa kembali NIM Anda.");
    setGateState("input");
    setNim("");
    setName("");
  };

  const handleStartPretest = () => {
    const studentName = verifiedStudent?.name || name;
    navigate(`/pretest?nim=${nim}&name=${encodeURIComponent(studentName)}&redirect=/practicum/${practicumId}`);
  };

  // =====================
  // RENDER STATES
  // =====================

  // Auto-checking from localStorage
  if (gateState === "auto-checking") {
    return (
      <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm flex items-center justify-center p-4">
        <div className="text-center space-y-4 animate-in fade-in duration-300">
          <Loader2 className="w-10 h-10 animate-spin text-primary mx-auto" />
          <p className="text-sm text-muted-foreground">Memverifikasi status pre-test...</p>
        </div>
      </div>
    );
  }

  // Already passed — show success briefly
  if (gateState === "passed" && verifiedStudent) {
    return (
      <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm flex items-center justify-center p-4">
        <div className="max-w-md w-full text-center space-y-6 animate-in zoom-in duration-500">
          <div className="mx-auto w-24 h-24 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center shadow-2xl">
            <CheckCircle2 className="w-14 h-14 text-white" strokeWidth={2.5} />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-foreground">Pre-Test Terverifikasi!</h2>
            <p className="text-muted-foreground">
              Selamat datang, <span className="font-semibold text-foreground">{verifiedStudent.name}</span>.
              Anda sudah lulus Pre-Test K3.
            </p>
          </div>
          <div className="flex justify-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" style={{ animationDelay: '0ms' }}></div>
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" style={{ animationDelay: '150ms' }}></div>
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" style={{ animationDelay: '300ms' }}></div>
          </div>
          <p className="text-xs text-muted-foreground">Mengalihkan ke praktikum...</p>
        </div>
      </div>
    );
  }

  // Name mismatch — confirmation dialog
  if (gateState === "name-mismatch") {
    return (
      <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-card rounded-2xl border border-border/60 shadow-2xl p-8 space-y-6 animate-in zoom-in-95 duration-300">
          <div className="text-center space-y-4">
            <div className="mx-auto w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
              <AlertCircle className="w-10 h-10 text-primary" />
            </div>
            <div className="space-y-2">
              <h2 className="text-xl font-bold text-foreground">Konfirmasi Identitas</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Sepertinya Anda salah memasukkan nama. Apakah nama Anda:
              </p>
              <p className="text-lg font-bold text-foreground bg-secondary/50 border border-border/40 rounded-xl px-4 py-3">
                {actualName}
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <Button
              onClick={handleConfirmName}
              size="lg"
              className="w-full gap-2 shadow-lg shadow-primary/20"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Memverifikasi...
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-5 h-5" />
                  Ya, itu nama saya
                </>
              )}
            </Button>
            <Button
              onClick={handleDenyName}
              variant="outline"
              size="lg"
              className="w-full"
              disabled={isLoading}
            >
              Bukan, periksa ulang NIM
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Not passed yet — show start pretest button
  if (gateState === "not-passed") {
    return (
      <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-card rounded-2xl border border-border/60 shadow-2xl p-8 space-y-6 animate-in zoom-in-95 duration-300">
          <div className="text-center space-y-4">
            <div className="mx-auto w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
              <Shield className="w-10 h-10 text-primary" />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-foreground">Pre-Test K3 Diperlukan</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Halo <span className="font-semibold text-foreground">{verifiedStudent?.name || name}</span>,
                Anda belum menyelesaikan Pre-Test Keselamatan Kerja (K3).
                Anda wajib lulus pre-test ini sebelum dapat mengakses praktikum manapun.
              </p>
            </div>
          </div>

          <div className="bg-secondary/50 rounded-xl p-4 border border-border/40">
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center justify-between">
                <span>Jumlah Soal</span>
                <span className="font-semibold text-foreground">15 Pilihan Ganda</span>
              </div>

              <div className="flex items-center justify-between">
                <span>Skor Minimum</span>
                <span className="font-semibold text-primary">70%</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Kesempatan</span>
                <span className="font-semibold text-foreground">Tidak Terbatas</span>
              </div>
            </div>
          </div>

          <Button
            onClick={handleStartPretest}
            size="lg"
            className="w-full gap-2 shadow-lg shadow-primary/20"
          >
            Mulai Pre-Test K3
            <ArrowRight className="w-5 h-5" />
          </Button>

          <button
            onClick={() => { setGateState("input"); setError(""); }}
            className="w-full text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            ← Kembali ke Input NIM
          </button>
        </div>
      </div>
    );
  }

  // Default: NIM input form
  return (
    <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-card rounded-2xl border border-border/60 shadow-2xl p-8 space-y-6 animate-in zoom-in-95 duration-300">
        <div className="text-center space-y-4">
          <div className="mx-auto w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
            <Shield className="w-10 h-10 text-primary" />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-foreground">Verifikasi Identitas</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Masukkan NIM dan Nama Anda untuk memverifikasi status Pre-Test K3 sebelum mengakses praktikum.
            </p>
          </div>
        </div>

        <form onSubmit={handleCheck} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="gate-nim" className="text-sm font-semibold">
              NIM (Nomor Induk Mahasiswa)
            </Label>
            <Input
              id="gate-nim"
              type="text"
              placeholder="Masukkan NIM (9 digit)"
              value={nim}
              onChange={(e) => setNim(e.target.value.replace(/\D/g, '').slice(0, 9))}
              maxLength={9}
              className="h-12 text-center text-lg font-mono tracking-widest"
              autoFocus
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="gate-name" className="text-sm font-semibold">
              Nama Lengkap
            </Label>
            <Input
              id="gate-name"
              type="text"
              placeholder="Masukkan nama lengkap"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-12"
            />
          </div>

          {error && (
            <div className="bg-destructive/10 text-destructive text-sm p-3 rounded-lg border border-destructive/20 animate-in slide-in-from-top-2 duration-300">
              {error}
            </div>
          )}

          <Button
            type="submit"
            size="lg"
            className="w-full gap-2 shadow-lg shadow-primary/20"
            disabled={isLoading || nim.length !== 9 || !name.trim()}
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Memverifikasi...
              </>
            ) : (
              <>
                Verifikasi
                <ArrowRight className="w-5 h-5" />
              </>
            )}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default PretestGate;
