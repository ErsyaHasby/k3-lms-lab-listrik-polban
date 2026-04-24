import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@spa/components/ui/button";
import { Checkbox } from "@spa/components/ui/checkbox";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Progress } from "@spa/components/ui/progress";
import { safetyChecklistApi } from "@spa/lib/api";

interface ChecklistItem {
  id: number;
  name: string;
  order: number;
  checked: boolean;
}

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
  const [checkedIds, setCheckedIds] = useState<Set<number>>(new Set());

  const { data: checklistData } = useQuery({
    queryKey: ['safety-checklist'],
    queryFn: safetyChecklistApi.getItems,
  });

  const checklistItems: ChecklistItem[] = (checklistData?.data ?? []).map(
    (item: Omit<ChecklistItem, 'checked'>) => ({ ...item, checked: checkedIds.has(item.id) })
  );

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

  const isLastStep = currentStep === totalSteps - 1;
  const checkedCount = checklistItems.filter(i => i.checked).length;
  const allChecked = checklistItems.length === 0 || checkedCount === checklistItems.length;

  const toggleChecklistItem = (id: number) => {
    setCheckedIds(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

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
          <div className="w-32 h-32 rounded-full bg-primary/10 flex items-center justify-center p-0">
            {currentStep === 0 ? (
              <img src="/images/logo-peralatan.png" alt={steps[currentStep].title} className="w-full h-full object-contain" />
            ) : currentStep === 1 ? (
              <img src="/images/logo-keselamatan.png" alt={steps[currentStep].title} className="w-full h-full object-contain" />
            ) : (
              <div className="w-32 h-32 rounded-full bg-primary/10 flex items-center justify-center text-6xl">
              </div>
            )}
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

        {isLastStep && checklistItems.length > 0 && (
          <div className="mt-6 border-t pt-6">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-base font-semibold text-card-foreground">Checklist APD</h3>
              <span className="text-xs text-muted-foreground">{checkedCount}/{checklistItems.length} item</span>
            </div>
            <ul className="space-y-2">
              {checklistItems.map(item => (
                <li
                  key={item.id}
                  className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <Checkbox
                    id={`cl-${item.id}`}
                    checked={item.checked}
                    onCheckedChange={() => toggleChecklistItem(item.id)}
                    className="h-5 w-5"
                  />
                  <label
                    htmlFor={`cl-${item.id}`}
                    className={`flex-1 cursor-pointer select-none font-medium text-sm ${
                      item.checked ? 'line-through text-muted-foreground' : 'text-card-foreground'
                    }`}
                  >
                    {item.name}
                  </label>
                </li>
              ))}
            </ul>
          </div>
        )}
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
        <Button onClick={handleNext} disabled={isLastStep && !allChecked} className="flex-1">
          {isLastStep
            ? allChecked ? "Lanjutkan" : `Centang Semua APD (${checkedCount}/${checklistItems.length})`
            : "Berikutnya"}
          <ChevronRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  );
};

export default StepperInstructions;
