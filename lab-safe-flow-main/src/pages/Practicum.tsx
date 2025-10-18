import { useState } from "react";
import { useParams } from "react-router-dom";
import StepperInstructions from "@/components/practicum/StepperInstructions";
import HazardCards from "@/components/practicum/HazardCards";
import RiskAnalysisTable from "@/components/practicum/RiskAnalysisTable";
import EquipmentChecklist from "@/components/practicum/EquipmentChecklist";
import LogbookForm from "@/components/practicum/LogbookForm";

type ViewType = "stepper" | "hazards" | "riskAnalysis" | "checklist" | "logbook";

const Practicum = () => {
  const [currentView, setCurrentView] = useState<ViewType>("stepper");
  const { labId, moduleId } = useParams();

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto max-w-4xl px-4 py-8">
        {currentView === "stepper" && (
          <StepperInstructions onComplete={() => setCurrentView("hazards")} />
        )}
        
        {currentView === "hazards" && (
          <HazardCards onContinue={() => setCurrentView("riskAnalysis")} />
        )}
        
        {currentView === "riskAnalysis" && (
          <RiskAnalysisTable onContinue={() => setCurrentView("checklist")} />
        )}
        
        {currentView === "checklist" && (
          <EquipmentChecklist onContinue={() => setCurrentView("logbook")} />
        )}
        
        {currentView === "logbook" && (
          <LogbookForm labId={labId} moduleId={moduleId} />
        )}
      </div>
    </div>
  );
};

export default Practicum;
