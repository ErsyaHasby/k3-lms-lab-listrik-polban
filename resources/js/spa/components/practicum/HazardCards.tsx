import { Button } from "@spa/components/ui/button";
import {
  AlertTriangle,
  Flame,
  Skull,
  Droplet,
  Zap,
  Biohazard,
  GitBranch,
  Cpu,
  Factory,
  Lightbulb,
  Gauge,
  CheckCircle2,
  Network,
  Shield,
  TrendingUp,
  ShieldAlert,
  Plug,
  ListChecks,
  Eye,
  Search,
  BatteryCharging,
  Ruler,
  PowerOff,
  Settings,
  Box,
  FlaskConical,
  Table,
  Wrench,
  Bolt,
  Anchor,
  Activity
} from "lucide-react";

interface Hazard {
  id?: number;
  title: string;
  name?: string; // Fallback for compatibility
  description: string;
  severity?: string;
  icon?: string; // FontAwesome class from database
}

// Mapping FontAwesome icons to Lucide icons
const faToLucideMap: Record<string, React.ComponentType<{ className?: string }>> = {
  'fa-code-branch': GitBranch,
  'fa-microchip': Cpu,
  'fa-industry': Factory,
  'fa-lightbulb': Lightbulb,
  'fa-tachometer-alt': Gauge,
  'fa-check-circle': CheckCircle2,
  'fa-project-diagram': Network,
  'fa-shield-alt': Shield,
  'fa-chart-line': TrendingUp,
  'fa-shield-virus': ShieldAlert,
  'fa-plug': Plug,
  'fa-tasks': ListChecks,
  'fa-eye': Eye,
  'fa-search': Search,
  'fa-charging-station': BatteryCharging,
  'fa-ruler-combined': Ruler,
  'fa-power-off': PowerOff,
  'fa-cogs': Settings,
  'fa-cube': Box,
  'fa-vial': FlaskConical,
  'fa-table': Table,
  'fa-tools': Wrench,
  'fa-bolt': Bolt,
  'fa-ground': Anchor,
  'fa-waveform': Activity,
  'fa-transformer': Zap, // Fallback to Zap for transformer
};

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Droplet,
  Flame,
  Skull,
  Zap,
  Biohazard,
  AlertTriangle,
};

const getHazardColor = (severity?: string) => {
  switch (severity?.toLowerCase()) {
    case 'high':
    case 'tinggi':
      return "bg-destructive/10 text-destructive";
    case 'medium':
    case 'sedang':
      return "bg-accent/10 text-accent";
    case 'low':
    case 'rendah':
      return "bg-yellow-100 text-yellow-600 dark:bg-yellow-900/20 dark:text-yellow-400";
    default:
      return "bg-muted text-muted-foreground";
  }
};

const getHazardIcon = (iconClass?: string, fallbackName?: string) => {
  // If icon class from database exists (e.g., "fas fa-code-branch")
  if (iconClass) {
    // Extract the icon name from FontAwesome class
    const faIconName = iconClass.split(' ').pop(); // Get last part like "fa-code-branch"
    if (faIconName && faToLucideMap[faIconName]) {
      return faToLucideMap[faIconName];
    }
  }

  // Fallback to name-based matching
  if (!fallbackName) return AlertTriangle;
  const lowerName = fallbackName.toLowerCase();
  if (lowerName.includes('korosif') || lowerName.includes('asam')) return Droplet;
  if (lowerName.includes('terbakar') || lowerName.includes('api')) return Flame;
  if (lowerName.includes('beracun') || lowerName.includes('racun')) return Skull;
  if (lowerName.includes('listrik')) return Zap;
  if (lowerName.includes('biolog')) return Biohazard;
  return AlertTriangle;
};

interface HazardCardsProps {
  hazards: Hazard[];
  onContinue: () => void;
}

const HazardCards = ({ hazards, onContinue }: HazardCardsProps) => {
  if (hazards.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground mb-4">Belum ada data potensi bahaya untuk praktikum ini</p>
        <Button onClick={onContinue}>Lanjutkan</Button>
      </div>
    );
  }
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-foreground mb-3">Kegiatan Praktikum</h2>
        <p className="text-muted-foreground">
          Kenali kegiatan praktikum sebelum memulai untuk memastikan keselamatan kerja di laboratorium
        </p>
      </div>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {hazards.map((hazard, index) => {
          const hazardTitle = hazard.title || hazard.name || 'Bahaya';
          const Icon = getHazardIcon(hazard.icon, hazardTitle);
          const colorClass = getHazardColor(hazard.severity);
          return (
            <article
              key={hazard.id || index}
              className="bg-card rounded-lg shadow-card p-6 hover:shadow-card-hover transition-shadow"
            >
              <div className="flex flex-col items-center text-center space-y-3">
                <div className={`rounded-lg p-6 ${colorClass} border border-border/50 flex items-center justify-center`}>
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{hazardTitle}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {hazard.description}
                </p>
              </div>
            </article>
          );
        })}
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
