import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { practicumsApi, authApi } from "@spa/lib/api";
import { ArrowLeft, Loader2 } from "lucide-react";
import { Navbar } from "@/Components/Navbar";
import NotFound from "./NotFound";
import StepperInstructions from "@spa/components/practicum/StepperInstructions";
import HazardCards from "@spa/components/practicum/HazardCards";
import RiskAnalysisTable from "@spa/components/practicum/RiskAnalysisTable";
import EquipmentChecklist from "@spa/components/practicum/EquipmentChecklist";
import LogbookForm from "@spa/components/practicum/LogbookForm";
import ComponentChecklist from "@spa/components/practicum/ComponentChecklist";

type ViewType = "stepper" | "hazards" | "riskAnalysis" | "checklist" | "components" | "logbook";

const Practicum = () => {
  const [currentView, setCurrentView] = useState<ViewType>("stepper");
  const [isVerified, setIsVerified] = useState(false);
  const [studentInfo, setStudentInfo] = useState<{ nim: string; name: string } | null>(null);
  const [komponenNotes, setKomponenNotes] = useState("");
  const { id } = useParams();
  const navigate = useNavigate();

  // Fetch current user
  const { data: user } = useQuery({
    queryKey: ['user'],
    queryFn: authApi.getUser,
    retry: false,
  });

  // Inject user to window for the shared Navbar component fallback
  useEffect(() => {
    if (user) window.auth = { user };
  }, [user]);

  // Fetch practicum details
  const { data: practicumData, isLoading: isPracticumLoading } = useQuery({
    queryKey: ['practicum', id],
    queryFn: () => practicumsApi.getById(id!),
    enabled: !!id,
  });

  const practicum = practicumData?.data;

  // Handle Authorization & Pretest Redirection
  useEffect(() => {
    if (isPracticumLoading) return;

    // 1. If guest, store intended URL in cookie and redirect to login
    if (!user && !isPracticumLoading) {
      const currentPath = window.location.pathname;
      document.cookie = `intended_url=${encodeURIComponent(currentPath)}; path=/; max-age=3600`;
      window.location.href = '/login';
      return;
    }

    // 2. Check localStorage for recent pretest completion for THIS SPECIFIC PRACTICUM
    const storageKey = id ? `k3_verified_student_practicum_${id}` : 'k3_verified_student';
    const verifiedStudent = localStorage.getItem(storageKey);
    const hasJustPassedThisPracticum = verifiedStudent && user ?
      JSON.parse(verifiedStudent).nim === user.nim_nip : false;

    // 3. If logged in but not passed pretest for THIS PRACTICUM, redirect to pretest page
    // IMPORTANT: Always require pretest per practicum
    if (user && !hasJustPassedThisPracticum) {
      navigate(`/pretest?nim=${user.nim_nip}&name=${encodeURIComponent(user.name)}&redirect=/practicum/${id}`);
      return;
    }

    // 4. If everything ok, set info and allow access
    if (user) {
      setStudentInfo({ nim: user.nim_nip, name: user.name });
      setIsVerified(true);
    }
  }, [user, isPracticumLoading, id, navigate]);

  if (isPracticumLoading || !user || !isVerified) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center space-y-4">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="text-sm text-muted-foreground animate-pulse">Memverifikasi akses...</p>
      </div>
    );
  }

  if (!practicum) return <NotFound />;

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Navbar isSPA />

      {/* Main Content Area */}
      <main className="pt-24 md:pt-32 pb-16 min-h-[calc(100vh-80px)]">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="mb-8 md:mb-10">
            {/* Elegant Breadcrumb */}
            <Link
              to="/"
              className="inline-flex items-center text-xs md:text-sm font-medium text-muted-foreground hover:text-primary transition-all duration-300 mb-6 md:mb-8 bg-secondary/50 hover:bg-primary/5 px-3 md:px-4 py-2 rounded-full border border-border/50 hover:border-primary/20 hover:shadow-sm"
            >
              <ArrowLeft className="w-4 h-4 mr-1.5 md:mr-2" />
              Kembali ke Beranda
            </Link>

            <div className="space-y-4 md:space-y-5">
              <h1 className="text-2xl md:text-5xl font-bold text-foreground tracking-tight leading-snug md:leading-tight">
                {practicum.title}
              </h1>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center gap-2.5 md:gap-3 text-[13px] md:text-sm">
                <div className="flex items-center gap-2.5 px-3 md:px-3.5 py-1.5 md:py-2 rounded-lg bg-card border border-border/60 shadow-sm transition-colors hover:border-border w-full sm:w-auto">
                  <span className="relative flex h-2 w-2 md:h-2.5 md:w-2.5 flex-shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary/40 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 md:h-2.5 md:w-2.5 bg-primary"></span>
                  </span>
                  <span className="font-medium text-foreground truncate">
                    {practicum.mata_kuliah?.nama || practicum.course?.name || 'Mata Kuliah Umum'}
                  </span>
                </div>

                <div className="flex items-center gap-2.5 px-3 md:px-3.5 py-1.5 md:py-2 rounded-lg bg-card border border-border/60 shadow-sm transition-colors hover:border-border w-full sm:w-auto">
                  <span className="relative flex h-2 w-2 md:h-2.5 md:w-2.5 flex-shrink-0">
                    <span className="relative inline-flex rounded-full h-2 w-2 md:h-2.5 md:w-2.5 bg-accent ring-4 ring-accent/20"></span>
                  </span>
                  <span className="font-medium text-foreground truncate">
                    {practicum.ruangan?.nama || practicum.course?.lab?.name || 'Laboratorium'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className={`mt-8 transition-all duration-300 animate-in fade-in slide-in-from-bottom-4 ${currentView === "riskAnalysis" || currentView === "checklist" || currentView === "components" || currentView === "logbook" ? "" : ""}`}>
            {currentView === "stepper" && (
              <StepperInstructions
                instructions={practicum.master_instructions || []}
                practicumTitle={practicum.title}
                onComplete={() => setCurrentView("hazards")}
              />
            )}

            {currentView === "hazards" && (
              <HazardCards
                hazards={practicum.master_hazards || []}
                onContinue={() => setCurrentView("riskAnalysis")}
              />
            )}

            {currentView === "riskAnalysis" && (
              <RiskAnalysisTable
                hazardAnalyses={practicum.master_hazard_analyses || []}
                onContinue={() => setCurrentView("checklist")}
              />
            )}

            {currentView === "checklist" && (
              <EquipmentChecklist
                items={practicum.master_items || []}
                onContinue={() => setCurrentView("components")}
              />
            )}

            {currentView === "components" && (
              <ComponentChecklist
                items={practicum.master_components || []}
                onContinue={(notes) => {
                  setKomponenNotes(notes);
                  setCurrentView("logbook");
                }}
              />
            )}

            {currentView === "logbook" && (
              <LogbookForm
                practicumId={id!}
                practicumTitle={practicum.title}
                studentNim={studentInfo?.nim}
                studentName={studentInfo?.name}
                keteranganKomponen={komponenNotes}
              />
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-card border-t border-border">
        <div className="container mx-auto max-w-7xl px-4 py-8">
          <div className="text-center space-y-3">
            <p className="text-sm text-muted-foreground">
              &copy; 2025 K3 Lab System. Sistem Instruksi Keselamatan Kerja Laboratorium.
            </p>
            <p className="text-xs text-muted-foreground/70">
              Developed with ❤️ by{" "}
              <a
                href="https://jejak-zaidan.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold hover:text-primary transition-colors underline"
              >
                Jejak Creative
              </a>
              {" "}© 2025
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Practicum;
