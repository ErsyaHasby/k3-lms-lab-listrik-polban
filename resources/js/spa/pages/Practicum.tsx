import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { practicumsApi, authApi } from "@spa/lib/api";
import {
  ArrowLeft,
  Loader2,
  CreditCard,
  ShieldAlert,
  ClipboardCheck,
  BookOpen,
  Download,
  CheckCircle2,
  Lock,
} from "lucide-react";
import { Navbar } from "@/Components/Navbar";
import K3MobileBottomNav from "@/Components/K3MobileBottomNav";
import NotFound from "./NotFound";
import StepperInstructions from "@spa/components/practicum/StepperInstructions";
import HazardCards from "@spa/components/practicum/HazardCards";
import RiskAnalysisTable from "@spa/components/practicum/RiskAnalysisTable";
import LogbookForm from "@spa/components/practicum/LogbookForm";
import { Button } from "@/Components/ui/button";
import { Textarea } from "@/Components/ui/textarea";
import { useToast } from "@spa/hooks/use-toast";

type StepKey = "access_card" | "jsa" | "work_permit" | "logbook";

const Practicum = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [currentStep, setCurrentStep] = useState<StepKey>("access_card");
  const [jsaConfirmed, setJsaConfirmed] = useState(false);
  const [workPermitSaved, setWorkPermitSaved] = useState(false);
  const [checkedItems, setCheckedItems] = useState<number[]>([]);
  const [checkedComponents, setCheckedComponents] = useState<number[]>([]);
  const [permitNotes, setPermitNotes] = useState("");
  const [isSavingPermit, setIsSavingPermit] = useState(false);

  const { data: user, isLoading: isUserLoading } = useQuery({
    queryKey: ["user"],
    queryFn: authApi.getUser,
    retry: false,
  });

  useEffect(() => {
    if (user) window.auth = { user };
  }, [user]);

  const { data: practicumData, isLoading: isPracticumLoading } = useQuery({
    queryKey: ["practicum", id],
    queryFn: () => practicumsApi.getById(id!),
    enabled: !!id,
  });

  const { data: k3Status, isLoading: isK3Loading } = useQuery({
    queryKey: ["k3-status", id],
    queryFn: () => practicumsApi.getK3Status(id!),
    enabled: !!id && !!user,
    retry: false,
  });

  const practicum = practicumData?.data;

  useEffect(() => {
    if (isUserLoading || isPracticumLoading || isK3Loading) return;

    if (!user) {
      const currentPath = window.location.pathname;
      document.cookie = `intended_url=${encodeURIComponent(currentPath)}; path=/; max-age=3600`;
      window.location.href = "/login";
      return;
    }

    const storageKey = id ? `k3_verified_student_practicum_${id}` : "k3_verified_student";
    const localVerified = localStorage.getItem(storageKey);
    const localPassed = localVerified ? JSON.parse(localVerified).nim === user.nim_nip : false;

    if (user.role === "student" && !k3Status?.has_access_card && !localPassed) {
      navigate(
        `/pretest?nim=${user.nim_nip}&name=${encodeURIComponent(user.name)}&redirect=/practicum/${id}`
      );
    }
  }, [user, isUserLoading, isPracticumLoading, isK3Loading, k3Status, id, navigate]);

  useEffect(() => {
    if (k3Status?.work_permit) {
      setCheckedItems(k3Status.work_permit.checked_items || []);
      setCheckedComponents(k3Status.work_permit.checked_components || []);
      setPermitNotes(k3Status.work_permit.notes || "");
      setWorkPermitSaved(true);
      setJsaConfirmed(true);
    }
  }, [k3Status]);

  if (isUserLoading || isPracticumLoading || isK3Loading || !user) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center space-y-3">
        <Loader2 className="h-8 w-8 animate-spin text-red-600" aria-hidden="true" />
        <p className="text-sm text-zinc-600">Memverifikasi akses K3...</p>
      </div>
    );
  }

  if (!practicum) return <NotFound />;

  const toggleId = (list: number[], setList: (v: number[]) => void, itemId: number) => {
    setList(list.includes(itemId) ? list.filter((x) => x !== itemId) : [...list, itemId]);
  };

  const handleSaveWorkPermit = async () => {
    setIsSavingPermit(true);
    try {
      await practicumsApi.saveWorkPermit(id!, {
        checked_items: checkedItems,
        checked_components: checkedComponents,
        notes: permitNotes,
      });
      setWorkPermitSaved(true);
      toast({
        title: "Work Permit & Ceklis Tersimpan",
        description: "Silakan unduh PDF untuk peminjaman alat atau lanjut ke Logbook.",
      });
    } catch (err: any) {
      toast({
        title: "Gagal Menyimpan",
        description: err?.message || "Terjadi kesalahan saat menyimpan Work Permit.",
        variant: "destructive",
      });
    } finally {
      setIsSavingPermit(false);
    }
  };

  const steps: { key: StepKey; label: string; icon: any; unlocked: boolean }[] = [
    { key: "access_card", label: "1. Access Card", icon: CreditCard, unlocked: true },
    { key: "jsa", label: "2. Job Safety Analysis", icon: ShieldAlert, unlocked: true },
    {
      key: "work_permit",
      label: "3. Work Permit & Alat",
      icon: ClipboardCheck,
      unlocked: jsaConfirmed || user.role !== "student",
    },
    {
      key: "logbook",
      label: "4. Logbook",
      icon: BookOpen,
      unlocked: workPermitSaved || user.role !== "student",
    },
  ];

  const cardCode = `K3-${user.nim_nip || user.id}-${String(practicum.id).padStart(4, "0")}`;

  return (
    <div className="min-h-screen bg-[#F4F4F5] font-sans text-zinc-950">
      <Navbar isSPA user={user} />

      <main className="mx-auto max-w-[1280px] px-4 sm:px-6 pt-24 pb-24 lg:pb-14">
        {/* Top Breadcrumb & Title */}
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <a
              href="/dashboard"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-600 hover:text-red-600 mb-2"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Kembali ke Dashboard
            </a>
            <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-zinc-950">
              {practicum.title}
            </h1>
            <p className="text-sm text-zinc-600 mt-0.5">
              {practicum.course?.name || "Mata Kuliah"} · {practicum.course?.lab?.name || "Lab Listrik"}
            </p>
          </div>
        </div>

        {/* 4-Step Sequential Stepper */}
        <div className="mb-6 grid grid-cols-2 lg:grid-cols-4 gap-3">
          {steps.map((s) => {
            const active = currentStep === s.key;
            return (
              <button
                type="button"
                key={s.key}
                disabled={!s.unlocked}
                onClick={() => s.unlocked && setCurrentStep(s.key)}
                className={`flex min-h-[52px] items-center gap-2.5 rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-colors ${
                  active
                    ? "border-red-600 bg-zinc-950 text-white"
                    : s.unlocked
                    ? "border-zinc-200 bg-white text-zinc-800 hover:border-red-300"
                    : "border-zinc-200 bg-zinc-100 text-zinc-400"
                }`}
              >
                {s.unlocked ? (
                  <s.icon className={`h-4 w-4 shrink-0 ${active ? "text-red-500" : "text-red-600"}`} aria-hidden="true" />
                ) : (
                  <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
                )}
                <span className="truncate">{s.label}</span>
              </button>
            );
          })}
        </div>

        {/* STEP 1: ACCESS CARD */}
        {currentStep === "access_card" && (
          <section className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8 space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-green-700 uppercase tracking-wider">
                  Tahap 1 Selesai · Pre-Test Lulus (&gt; 90)
                </p>
                <h2 className="font-heading text-2xl font-bold text-zinc-950 mt-1">
                  Access Card Keselamatan Kerja (K3)
                </h2>
                <p className="text-sm text-zinc-600 mt-1">
                  Kartu ini menandai Anda telah memahami prosedur K3 dan berhak mengikuti praktikum. Status Anda juga tercatat otomatis di dashboard dosen.
                </p>
              </div>
              <a
                href={`/k3/access-card/${id}/pdf`}
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-lg bg-zinc-950 px-5 text-sm font-semibold text-white hover:bg-zinc-800 transition-colors"
              >
                <Download className="h-4 w-4 text-red-400" aria-hidden="true" />
                Unduh Access Card (PDF)
              </a>
            </div>

            {/* Digital Access Card Preview */}
            <div className="max-w-xl rounded-xl border-2 border-zinc-950 overflow-hidden">
              <div className="bg-zinc-950 text-white px-5 py-4 border-b-4 border-red-600 flex items-center justify-between">
                <div>
                  <p className="font-heading text-sm font-bold">ACCESS CARD K3 LAB LISTRIK</p>
                  <p className="text-xs text-zinc-400">Politeknik Negeri Bandung</p>
                </div>
                <span className="rounded-md bg-[#F0FDF4] px-2.5 py-1 text-xs font-bold text-green-700">
                  LULUS K3
                </span>
              </div>
              <div className="bg-white p-5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-xs text-zinc-500">Nama Mahasiswa</p>
                  <p className="font-semibold text-zinc-950">{user.name}</p>
                </div>
                <div>
                  <p className="text-xs text-zinc-500">NIM / Kode Kartu</p>
                  <p className="font-numeric font-semibold text-zinc-950">{user.nim_nip} · {cardCode}</p>
                </div>
                <div>
                  <p className="text-xs text-zinc-500">Praktikum</p>
                  <p className="font-semibold text-zinc-950">{practicum.title}</p>
                </div>
                <div>
                  <p className="text-xs text-zinc-500">Skor Pre-Test</p>
                  <p className="font-numeric font-bold text-red-600">
                    {k3Status?.pretest_score ?? "Terverifikasi"} / 100
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <Button
                type="button"
                onClick={() => setCurrentStep("jsa")}
                className="min-h-[44px] bg-red-600 hover:bg-red-700 text-white font-semibold px-6"
              >
                Lanjut ke Job Safety Analysis (JSA)
              </Button>
            </div>
          </section>
        )}

        {/* STEP 2: JOB SAFETY ANALYSIS (BACAAN) */}
        {currentStep === "jsa" && (
          <section className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8 space-y-8">
            <div>
              <p className="text-xs font-semibold text-red-700 uppercase tracking-wider">
                Tahap 2 · Bacaan Wajib
              </p>
              <h2 className="font-heading text-2xl font-bold text-zinc-950 mt-1">
                Job Safety Analysis (JSA) & Instruksi Kerja
              </h2>
              <p className="text-sm text-zinc-600 mt-1">
                Bacalah seluruh potensi bahaya dan langkah pengendalian risiko di bawah ini sebelum mengisi Work Permit.
              </p>
            </div>

            <HazardCards hazards={practicum.master_hazards || []} />
            <RiskAnalysisTable analyses={practicum.master_hazard_analyses || []} />
            <StepperInstructions instructions={practicum.master_instructions || []} />

            <div className="border-t border-zinc-200 pt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={() => setCurrentStep("access_card")}
                className="min-h-[44px] border-zinc-300"
              >
                Kembali ke Access Card
              </Button>
              <Button
                type="button"
                onClick={() => {
                  setJsaConfirmed(true);
                  setCurrentStep("work_permit");
                }}
                className="min-h-[44px] bg-red-600 hover:bg-red-700 text-white font-semibold px-6 gap-2"
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                Saya Sudah Membaca JSA, Lanjut ke Work Permit
              </Button>
            </div>
          </section>
        )}

        {/* STEP 3: WORK PERMIT & CEKLIS PERALATAN */}
        {currentStep === "work_permit" && (
          <section className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8 space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-red-700 uppercase tracking-wider">
                  Tahap 3 · Izin Kerja & Peminjaman Alat
                </p>
                <h2 className="font-heading text-2xl font-bold text-zinc-950 mt-1">
                  Work Permit & Ceklis Peralatan
                </h2>
                <p className="text-sm text-zinc-600 mt-1">
                  Ceklis peralatan dan komponen yang Anda butuhkan, simpan, lalu unduh/cetak PDF untuk peminjaman alat.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <a
                  href={`/k3/work-permit/${id}/pdf`}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 text-sm font-semibold text-zinc-900 hover:border-red-300 hover:bg-red-50 hover:text-red-700 transition-colors"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Work Permit (PDF)
                </a>
                <a
                  href={`/k3/equipment-checklist/${id}/pdf`}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-zinc-950 px-4 text-sm font-semibold text-white hover:bg-zinc-800 transition-colors"
                >
                  <Download className="h-4 w-4 text-red-400" aria-hidden="true" />
                  Ceklis Alat (PDF)
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Daftar Peralatan */}
              <div className="rounded-xl border border-zinc-200 p-5 space-y-3">
                <h3 className="font-heading text-base font-bold text-zinc-950">Peralatan Praktikum</h3>
                {(practicum.master_items || []).length === 0 ? (
                  <p className="text-sm text-zinc-500">Tidak ada peralatan khusus terdaftar.</p>
                ) : (
                  <div className="space-y-2">
                    {practicum.master_items.map((item: any) => {
                      const checked = checkedItems.includes(item.id);
                      return (
                        <label
                          key={item.id}
                          className={`flex min-h-[44px] items-center justify-between gap-3 rounded-lg border p-3 transition-colors ${
                            checked ? "border-red-500 bg-red-50/50" : "border-zinc-200 hover:bg-zinc-50"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleId(checkedItems, setCheckedItems, item.id)}
                              className="h-4 w-4 rounded border-zinc-300 text-red-600 focus:ring-red-500"
                            />
                            <span className="text-sm font-medium text-zinc-900">{item.name}</span>
                          </div>
                          <span className="font-numeric text-xs font-semibold text-zinc-600">
                            {item.pivot?.quantity || 1} unit
                          </span>
                        </label>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Daftar Komponen */}
              <div className="rounded-xl border border-zinc-200 p-5 space-y-3">
                <h3 className="font-heading text-base font-bold text-zinc-950">Komponen & Bahan</h3>
                {(practicum.master_components || []).length === 0 ? (
                  <p className="text-sm text-zinc-500">Tidak ada komponen khusus terdaftar.</p>
                ) : (
                  <div className="space-y-2">
                    {practicum.master_components.map((comp: any) => {
                      const checked = checkedComponents.includes(comp.id);
                      return (
                        <label
                          key={comp.id}
                          className={`flex min-h-[44px] items-center justify-between gap-3 rounded-lg border p-3 transition-colors ${
                            checked ? "border-red-500 bg-red-50/50" : "border-zinc-200 hover:bg-zinc-50"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleId(checkedComponents, setCheckedComponents, comp.id)}
                              className="h-4 w-4 rounded border-zinc-300 text-red-600 focus:ring-red-500"
                            />
                            <span className="text-sm font-medium text-zinc-900">{comp.name}</span>
                          </div>
                          <span className="font-numeric text-xs font-semibold text-zinc-600">
                            {comp.pivot?.quantity || 1} {comp.pivot?.unit || ""}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="permit-notes" className="block text-sm font-medium text-zinc-800 mb-1.5">
                Catatan Tambahan / Kebutuhan Khusus (Opsional)
              </label>
              <Textarea
                id="permit-notes"
                value={permitNotes}
                onChange={(e) => setPermitNotes(e.target.value)}
                placeholder="Contoh: Memerlukan tambahan kabel jumper atau multimeter cadangan..."
                rows={3}
                className="border-zinc-300 focus-visible:ring-red-500"
              />
            </div>

            <div className="border-t border-zinc-200 pt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={() => setCurrentStep("jsa")}
                className="min-h-[44px] border-zinc-300"
              >
                Kembali ke JSA
              </Button>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  type="button"
                  onClick={handleSaveWorkPermit}
                  disabled={isSavingPermit}
                  className="min-h-[44px] bg-zinc-950 hover:bg-zinc-800 text-white font-semibold px-6"
                >
                  {isSavingPermit ? "Menyimpan..." : "Simpan Work Permit & Ceklis"}
                </Button>
                <Button
                  type="button"
                  disabled={!workPermitSaved && user.role === "student"}
                  onClick={() => setCurrentStep("logbook")}
                  className="min-h-[44px] bg-red-600 hover:bg-red-700 text-white font-semibold px-6"
                >
                  Lanjut ke Logbook Praktikum
                </Button>
              </div>
            </div>
          </section>
        )}

        {/* STEP 4: LOGBOOK PRAKTIKUM */}
        {currentStep === "logbook" && (
          <section className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8">
            <LogbookForm
              practicumId={id!}
              practicumTitle={practicum.title}
              studentNim={user.nim_nip}
              studentName={user.name}
              keteranganKomponen={permitNotes}
            />
          </section>
        )}
      </main>

      <K3MobileBottomNav user={user} />
    </div>
  );
};

export default Practicum;
