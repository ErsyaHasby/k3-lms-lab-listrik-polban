import { useState } from "react";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { practicumsApi } from "@spa/lib/api";
import StepperInstructions from "@spa/components/practicum/StepperInstructions";
import HazardCards from "@spa/components/practicum/HazardCards";
import RiskAnalysisTable from "@spa/components/practicum/RiskAnalysisTable";
import EquipmentChecklist from "@spa/components/practicum/EquipmentChecklist";
import LogbookForm from "@spa/components/practicum/LogbookForm";

type ViewType = "stepper" | "hazards" | "riskAnalysis" | "checklist" | "logbook";

const Practicum = () => {
  const [currentView, setCurrentView] = useState<ViewType>("stepper");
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

  return (
    <div className="min-h-screen bg-background">
      <div className={`container mx-auto px-4 py-8 ${currentView === "riskAnalysis" || currentView === "checklist" || currentView === "logbook" ? "max-w-[90%]" : "max-w-4xl"}`}>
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
          <LogbookForm practicumId={id!} practicumTitle={practicum.title} />
        )}
      </div>
    </div>
  );
};

export default Practicum;
