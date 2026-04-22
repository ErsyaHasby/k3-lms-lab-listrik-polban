import { Button } from "@/components/ui/button";
import { AlertTriangle, Flame, Skull, Droplet, Zap, Biohazard } from "lucide-react";

interface Hazard {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  colorClass: string;
}

const hazards: Hazard[] = [
  {
    title: "Bahan Korosif",
    description: "Asam dan basa kuat dapat menyebabkan luka bakar kimia. Gunakan sarung tangan dan kacamata pelindung.",
    icon: Droplet,
    colorClass: "bg-accent/10 text-accent",
  },
  {
    title: "Bahan Mudah Terbakar",
    description: "Jauhkan dari sumber api dan panas. Simpan di area berventilasi baik dengan suhu terkontrol.",
    icon: Flame,
    colorClass: "bg-destructive/10 text-destructive",
  },
  {
    title: "Bahan Beracun",
    description: "Hindari kontak langsung dan inhalasi. Gunakan fume hood saat bekerja dengan bahan kimia beracun.",
    icon: Skull,
    colorClass: "bg-purple-100 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400",
  },
  {
    title: "Bahaya Listrik",
    description: "Pastikan peralatan dalam kondisi baik. Jauhkan cairan dari sumber listrik dan peralatan elektronik.",
    icon: Zap,
    colorClass: "bg-yellow-100 text-yellow-600 dark:bg-yellow-900/20 dark:text-yellow-400",
  },
  {
    title: "Kontaminasi Biologis",
    description: "Gunakan APD lengkap saat menangani sampel biologis. Buang limbah biologis sesuai prosedur.",
    icon: Biohazard,
    colorClass: "bg-green-100 text-green-600 dark:bg-green-900/20 dark:text-green-400",
  },
  {
    title: "Bahaya Umum",
    description: "Selalu waspada terhadap benda tajam, permukaan panas, dan area licin. Laporkan kondisi tidak aman.",
    icon: AlertTriangle,
    colorClass: "bg-orange-100 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400",
  },
];

interface HazardCardsProps {
  onContinue: () => void;
}

const HazardCards = ({ onContinue }: HazardCardsProps) => {
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-foreground mb-3">Kegiatan Praktikum</h2>
        <p className="text-muted-foreground">
          Kenali bahaya yang mungkin ada di laboratorium dan cara menghindarinya
        </p>
      </div>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {hazards.map((hazard, index) => (
          <article
            key={index}
            className="bg-card rounded-lg shadow-card p-6 hover:shadow-card-hover transition-shadow"
          >
            <div className="flex flex-col items-center text-center space-y-3">
              <div className={`w-16 h-16 rounded-full ${hazard.colorClass} flex items-center justify-center`}>
                <hazard.icon className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-card-foreground">{hazard.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {hazard.description}
              </p>
            </div>
          </article>
        ))}
      </section>

      <div className="flex justify-center pt-4">
        <Button onClick={onContinue} size="lg" className="min-w-[200px]">
          Lanjutkan ke Analisis Risiko
        </Button>
      </div>
    </div>
  );
};

export default HazardCards;
