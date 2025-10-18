import { Button } from "@spa/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@spa/components/ui/table";
import { AlertTriangle } from "lucide-react";

interface HazardAnalysis {
  id?: number;
  potensi_bahaya?: string;
  frequensi?: number;
  severity?: number;
  risk_level?: string;
  risk_ratio?: number;
  mitigasi?: string;
}

interface RiskAnalysisTableProps {
  hazardAnalyses: HazardAnalysis[];
  onContinue: () => void;
}

const RiskAnalysisTable = ({ hazardAnalyses, onContinue }: RiskAnalysisTableProps) => {
  
  if (hazardAnalyses.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground mb-4">Belum ada data analisis risiko untuk praktikum ini</p>
        <Button onClick={onContinue}>Lanjutkan</Button>
      </div>
    );
  }

  const getRiskColor = (riskRating: number | null) => {
    if (riskRating === null) return "bg-muted text-muted-foreground border-muted";
    if (riskRating <= 4) return "bg-green-100 text-green-700 border-green-300 dark:bg-green-900/20 dark:text-green-400 dark:border-green-800";
    if (riskRating <= 8) return "bg-yellow-100 text-yellow-700 border-yellow-300 dark:bg-yellow-900/20 dark:text-yellow-400 dark:border-yellow-800";
    return "bg-red-100 text-red-700 border-red-300 dark:bg-red-900/20 dark:text-red-400 dark:border-red-800";
  };

  const getRiskLabel = (riskRating: number | null) => {
    if (riskRating === null) return "-";
    if (riskRating <= 4) return "Rendah";
    if (riskRating <= 8) return "Sedang";
    return "Tinggi";
  };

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
              <span className="text-muted-foreground">Rendah (0-4)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-accent"></div>
              <span className="text-muted-foreground">Sedang (5-8)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-destructive"></div>
              <span className="text-muted-foreground">Tinggi (&gt;8)</span>
            </div>
          </div>
        </div>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="font-bold">Potensi Bahaya</TableHead>
              <TableHead className="font-bold text-center">Frequensi</TableHead>
              <TableHead className="font-bold text-center">Severity</TableHead>
              <TableHead className="font-bold text-center">Risk Rating</TableHead>
              <TableHead className="font-bold text-center">Priority</TableHead>
              <TableHead className="font-bold">Mitigasi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {hazardAnalyses.map((analysis, index) => {
              const hazardName = analysis.potensi_bahaya || '-';
              const mitigationText = analysis.mitigasi || '-';
              
              // Calculate risk rating if not provided
              const riskRating = analysis.risk_ratio || 
                (analysis.frequensi && analysis.severity ? analysis.frequensi * analysis.severity : null);
              
              return (
                <TableRow key={analysis.id || index}>
                  <TableCell className="font-medium">{hazardName}</TableCell>
                  <TableCell className="text-center">{analysis.frequensi || '-'}</TableCell>
                  <TableCell className="text-center">{analysis.severity || '-'}</TableCell>
                  <TableCell className="text-center">
                    <span className="font-bold text-lg">{riskRating !== null ? riskRating : '-'}</span>
                  </TableCell>
                  <TableCell className="text-center">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getRiskColor(riskRating)}`}>
                      {getRiskLabel(riskRating)}
                    </span>
                  </TableCell>
                  <TableCell className="text-sm">{mitigationText}</TableCell>
                </TableRow>
              );
            })}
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
