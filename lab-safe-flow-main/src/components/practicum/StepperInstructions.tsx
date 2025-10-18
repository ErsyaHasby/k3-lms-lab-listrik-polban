import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Progress } from "@/components/ui/progress";

interface Step {
  title: string;
  description: string;
  illustration: string;
}

const steps: Step[] = [
  {
    title: "Persiapan Area Kerja",
    description: "Pastikan meja kerja bersih dan bebas dari benda-benda yang tidak diperlukan. Siapkan alat pelindung diri (APD) seperti jas lab, sarung tangan, dan kacamata keselamatan.",
    illustration: "🧪",
  },
  {
    title: "Pengecekan Ventilasi",
    description: "Pastikan ruangan memiliki ventilasi yang baik. Nyalakan exhaust fan atau buka jendela jika diperlukan untuk sirkulasi udara yang optimal.",
    illustration: "🌬️",
  },
  {
    title: "Identifikasi Bahan Kimia",
    description: "Baca label pada setiap botol reagen dengan teliti. Perhatikan simbol bahaya dan peringatan keselamatan yang tertera pada kemasan.",
    illustration: "⚠️",
  },
  {
    title: "Prosedur Darurat",
    description: "Kenali lokasi alat pemadam kebakaran, shower darurat, eye wash station, dan pintu keluar darurat. Pastikan jalur evakuasi tidak terhalang.",
    illustration: "🚨",
  },
  {
    title: "Pembuangan Limbah",
    description: "Pahami prosedur pembuangan limbah kimia yang benar. Gunakan wadah limbah yang sesuai dengan jenis bahan kimia yang digunakan.",
    illustration: "♻️",
  },
];

interface StepperInstructionsProps {
  onComplete: () => void;
}

const StepperInstructions = ({ onComplete }: StepperInstructionsProps) => {
  const [currentStep, setCurrentStep] = useState(0);
  const totalSteps = steps.length;
  const progress = ((currentStep + 1) / totalSteps) * 100;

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
          <div className="w-32 h-32 rounded-full bg-secondary flex items-center justify-center text-6xl">
            {steps[currentStep].illustration}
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
