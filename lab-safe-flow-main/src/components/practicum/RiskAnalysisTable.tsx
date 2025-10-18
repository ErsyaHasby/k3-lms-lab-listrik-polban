import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { AlertTriangle } from "lucide-react";

interface RiskData {
  hazard: string;
  probability: string;
  severity: string;
  riskLevel: string;
  riskRatio: number;
  mitigation: string;
}

const riskData: RiskData[] = [
  {
    hazard: "Bahan Korosif (Asam/Basa Kuat)",
    probability: "Sedang",
    severity: "Tinggi",
    riskLevel: "Tinggi",
    riskRatio: 12,
    mitigation: "Gunakan APD lengkap, bekerja di fume hood",
  },
  {
    hazard: "Bahan Mudah Terbakar",
    probability: "Rendah",
    severity: "Sangat Tinggi",
    riskLevel: "Tinggi",
    riskRatio: 15,
    mitigation: "Jauhkan dari sumber api, simpan di lemari khusus",
  },
  {
    hazard: "Bahan Beracun",
    probability: "Sedang",
    severity: "Tinggi",
    riskLevel: "Tinggi",
    riskRatio: 12,
    mitigation: "Hindari kontak langsung, gunakan sarung tangan nitrile",
  },
  {
    hazard: "Bahaya Listrik",
    probability: "Rendah",
    severity: "Sedang",
    riskLevel: "Sedang",
    riskRatio: 6,
    mitigation: "Pastikan grounding baik, jauhkan dari air",
  },
  {
    hazard: "Kontaminasi Biologis",
    probability: "Sedang",
    severity: "Sedang",
    riskLevel: "Sedang",
    riskRatio: 9,
    mitigation: "Sterilisasi peralatan, gunakan teknik aseptik",
  },
  {
    hazard: "Peralatan Tajam/Pecah Belah",
    probability: "Tinggi",
    severity: "Rendah",
    riskLevel: "Sedang",
    riskRatio: 6,
    mitigation: "Hati-hati saat menangani, buang di sharps container",
  },
];

const getRiskColor = (level: string) => {
  switch (level.toLowerCase()) {
    case "tinggi":
      return "bg-destructive/10 text-destructive border-destructive/30";
    case "sedang":
      return "bg-accent/10 text-accent border-accent/30";
    case "rendah":
      return "bg-success/10 text-success border-success/30";
    default:
      return "bg-muted text-muted-foreground";
  }
};

interface RiskAnalysisTableProps {
  onContinue: () => void;
}

const RiskAnalysisTable = ({ onContinue }: RiskAnalysisTableProps) => {
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 mb-4">
          <AlertTriangle className="w-8 h-8 text-accent" />
        </div>
        <h2 className="text-3xl font-bold text-foreground mb-3">Analisis Risiko K3</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Tabel analisis risiko menunjukkan tingkat bahaya, probabilitas kejadian, dan mitigasi yang diperlukan untuk setiap potensi bahaya di laboratorium
        </p>
      </div>

      <div className="bg-card rounded-lg shadow-card p-6 overflow-x-auto">
        <div className="mb-4 p-4 bg-muted/50 rounded-lg">
          <h3 className="font-semibold mb-2 text-sm text-foreground">Keterangan Rasio Risiko:</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-success"></div>
              <span className="text-muted-foreground">Rendah (1-5)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-accent"></div>
              <span className="text-muted-foreground">Sedang (6-11)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-destructive"></div>
              <span className="text-muted-foreground">Tinggi (12-25)</span>
            </div>
          </div>
        </div>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="font-bold">Potensi Bahaya</TableHead>
              <TableHead className="font-bold text-center">Probabilitas</TableHead>
              <TableHead className="font-bold text-center">Keparahan</TableHead>
              <TableHead className="font-bold text-center">Rasio Risiko</TableHead>
              <TableHead className="font-bold text-center">Tingkat Risiko</TableHead>
              <TableHead className="font-bold">Mitigasi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {riskData.map((risk, index) => (
              <TableRow key={index}>
                <TableCell className="font-medium">{risk.hazard}</TableCell>
                <TableCell className="text-center">{risk.probability}</TableCell>
                <TableCell className="text-center">{risk.severity}</TableCell>
                <TableCell className="text-center">
                  <span className="font-bold text-lg">{risk.riskRatio}</span>
                </TableCell>
                <TableCell className="text-center">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getRiskColor(risk.riskLevel)}`}>
                    {risk.riskLevel}
                  </span>
                </TableCell>
                <TableCell className="text-sm">{risk.mitigation}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="bg-muted/30 rounded-lg p-6 border-l-4 border-primary">
        <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-primary" />
          Catatan Penting
        </h3>
        <p className="text-sm text-muted-foreground">
          Rasio risiko dihitung berdasarkan probabilitas dan tingkat keparahan. Semua risiko dengan level "Tinggi" 
          memerlukan perhatian khusus dan kepatuhan penuh terhadap prosedur mitigasi yang telah ditetapkan.
        </p>
      </div>

      <div className="flex justify-center pt-4">
        <Button onClick={onContinue} size="lg" className="min-w-[200px]">
          Lanjutkan ke Checklist Peralatan
        </Button>
      </div>
    </div>
  );
};

export default RiskAnalysisTable;
