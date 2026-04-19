import { useState } from "react";
import { Button } from "@spa/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Progress } from "@spa/components/ui/progress";

interface Instruction {
  id?: number;
  step_number?: number;
  title: string;
  description: string;
  illustration?: string;
}

interface StepperInstructionsProps {
  instructions: Instruction[];
  practicumTitle: string;
  onComplete: () => void;
}

const StepperInstructions = ({ instructions, practicumTitle, onComplete }: StepperInstructionsProps) => {
  const [currentStep, setCurrentStep] = useState(0);

  // Use instructions from props, fallback to empty array
  const steps = instructions.length > 0 ? instructions : [];
  const totalSteps = steps.length;
  const progress = totalSteps > 0 ? ((currentStep + 1) / totalSteps) * 100 : 0;

  if (totalSteps === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground mb-4">Belum ada instruksi untuk praktikum ini</p>
        <Button onClick={onComplete}>Lanjutkan</Button>
      </div>
    );
  }

  const handleNext = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-card rounded-lg shadow-card p-6">
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-muted-foreground">
              Langkah {currentStep + 1} dari {totalSteps}
            </span>
            <span className="text-sm font-semibold text-primary">
              {Math.round(progress)}%
            </span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        <div className="flex justify-center mb-6">
          <div className="w-32 h-32 rounded-full bg-secondary flex items-center justify-center p-0">
            <img
              src="/images/logo-peralatan.png"
              alt={steps[currentStep].title}
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        <div className="text-center space-y-4">
          <h2 className="text-2xl font-bold text-card-foreground">
            {steps[currentStep].title}
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            {steps[currentStep].description}
          </p>
        </div>
      </div>

      <div className="flex justify-between gap-4">
        <Button
          variant="outline"
          onClick={handlePrevious}
          disabled={currentStep === 0}
          className="flex-1"
        >
          <ChevronLeft className="w-4 h-4 mr-2" />
          Sebelumnya
        </Button>
        <Button onClick={handleNext} className="flex-1">
          {currentStep === totalSteps - 1 ? "Lanjutkan" : "Berikutnya"}
          <ChevronRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  );
};

export default StepperInstructions;
