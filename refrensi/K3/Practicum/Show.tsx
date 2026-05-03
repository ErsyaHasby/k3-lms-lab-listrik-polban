import { useState } from "react";
import { Head, Link } from "@inertiajs/react";
import { Navbar } from "@/Components/Navbar";
import { Footer } from "@/Components/Footer";
import { Button } from "@/Components/ui/button";
import { ArrowLeft } from "lucide-react";

// Components
import StepperInstructions from "@/Components/K3/StepperInstructions";
import HazardCards from "@/Components/K3/HazardCards";
import RiskAnalysisTable from "@/Components/K3/RiskAnalysisTable";
import EquipmentChecklist from "@/Components/K3/EquipmentChecklist";
import LogbookForm from "@/Components/K3/LogbookForm";

type ViewType = "stepper" | "hazards" | "risk" | "checklist" | "logbook";

interface Props {
    practicum: any; // Using any for flexibility, ideally strictly typed interface matching Model
}

export default function PracticumShow({ practicum }: Props) {
    const [currentView, setCurrentView] = useState<ViewType>("stepper");

    const handleContinue = () => {
        switch (currentView) {
            case "stepper":
                setCurrentView("hazards");
                break;
            case "hazards":
                setCurrentView("risk");
                break;
            case "risk":
                setCurrentView("checklist");
                break;
            case "checklist":
                setCurrentView("logbook");
                break;
            default:
                break;
        }
    };

    const renderContent = () => {
        switch (currentView) {
            case "stepper":
                return (
                    <StepperInstructions
                        instructions={practicum.instructions || []}
                        practicumTitle={practicum.title}
                        onComplete={handleContinue}
                    />
                );
            case "hazards":
                return (
                    <HazardCards
                        hazards={practicum.hazards || []}
                        onContinue={handleContinue}
                    />
                );
            case "risk":
                return (
                    <RiskAnalysisTable
                        hazardAnalyses={practicum.hazard_analyses || []}
                        onContinue={handleContinue}
                    />
                );
            case "checklist":
                return (
                    <EquipmentChecklist
                        items={practicum.items || []}
                        onContinue={handleContinue}
                    />
                );
            case "logbook":
                return (
                    <LogbookForm
                        practicumId={practicum.id}
                        practicumTitle={practicum.title}
                    />
                );
            default:
                return null;
        }
    };

    return (
        <div className="min-h-screen bg-background font-sans">
            <Head title={`${practicum.title} - K3 Lab`} />
            <Navbar />

            <main className="pt-24 pb-16 min-h-[calc(100vh-80px)]">
                <div className="container mx-auto px-4 max-w-5xl">
                    <div className="mb-8">
                        <Link
                            href="/k3"
                            className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-4 transition-colors"
                        >
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Kembali ke Daftar Praktikum
                        </Link>

                        <div className="space-y-2">
                            <h1 className="text-3xl md:text-4xl font-bold text-foreground">
                                {practicum.title}
                            </h1>
                            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                                <span className="flex items-center gap-1.5">
                                    <span className="w-2 h-2 rounded-full bg-rose-500"></span>
                                    {practicum.mata_kuliah?.nama || 'Mata Kuliah Umum'}
                                </span>
                                <span className="flex items-center gap-1.5">
                                    <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                                    {practicum.ruangan?.nama || 'Laboratorium'}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 transition-all duration-300 animate-in fade-in slide-in-from-bottom-4">
                        {renderContent()}
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
