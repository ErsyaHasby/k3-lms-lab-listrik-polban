import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { practicumsApi } from "@spa/lib/api";
import { ArrowLeft } from "lucide-react";
import StepperInstructions from "@spa/components/practicum/StepperInstructions";
import HazardCards from "@spa/components/practicum/HazardCards";
import RiskAnalysisTable from "@spa/components/practicum/RiskAnalysisTable";
import EquipmentChecklist from "@spa/components/practicum/EquipmentChecklist";
import LogbookForm from "@spa/components/practicum/LogbookForm";
import PretestGate from "@spa/components/practicum/PretestGate";

type ViewType = "stepper" | "hazards" | "riskAnalysis" | "checklist" | "logbook";

const Practicum = () => {
  const [currentView, setCurrentView] = useState<ViewType>("stepper");
  const [isVerified, setIsVerified] = useState(false);
  const [studentInfo, setStudentInfo] = useState<{ nim: string; name: string } | null>(null);
  const { id } = useParams();

  // Fetch practicum data from API
  const { data: practicumData, isLoading } = useQuery({
    queryKey: ['practicum', id],
    queryFn: () => practicumsApi.getById(id!),
    enabled: !!id,
  });

  const practicum = practicumData?.data;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Memuat data praktikum...</p>
      </div>
    );
  }

  if (!practicum) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Praktikum tidak ditemukan</p>
      </div>
    );
  }

  // Show PretestGate if not yet verified
  if (!isVerified) {
    return (
      <PretestGate
        practicumId={id!}
        onVerified={(student) => {
          setStudentInfo(student);
          setIsVerified(true);
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-background font-sans">
      {/* Navbar Minimalist */}
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-xl border-b border-border shadow-sm">
        <div className="container mx-auto max-w-5xl px-4">
          <div className="flex items-center justify-between h-16">
            
            {/* Kiri: Logo JTE */}
            <Link to="/" className="flex items-center space-x-3 group">
               <img
                src="/images/LOGO_JTE.png"
                alt="Logo JTE"
                className="w-auto h-10 md:h-12 object-contain group-hover:scale-105 transition-transform"
              />
              <span className="hidden sm:inline font-bold text-sm md:text-base text-foreground tracking-tight group-hover:text-primary transition-colors">
                Department Of Electrical Engineering
              </span>
            </Link>

            {/* Kanan: Logo Polban */}
            <div className="flex items-center gap-3">
              <img
                src="/images/MASTER-LOGO-POLBAN.png"
                alt="Logo Polban"
                className="w-8 h-8 md:w-10 md:h-10 object-contain"
              />
            </div>

          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="pt-6 md:pt-10 pb-16 min-h-[calc(100vh-80px)]">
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

          <div className={`mt-8 transition-all duration-300 animate-in fade-in slide-in-from-bottom-4 ${currentView === "riskAnalysis" || currentView === "checklist" || currentView === "logbook" ? "" : ""}`}>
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
                onContinue={() => setCurrentView("logbook")}
              />
            )}

            {currentView === "logbook" && (
              <LogbookForm practicumId={id!} practicumTitle={practicum.title} studentNim={studentInfo?.nim} studentName={studentInfo?.name} />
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
