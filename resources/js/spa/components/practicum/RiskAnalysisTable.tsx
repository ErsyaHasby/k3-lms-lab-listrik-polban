import { useState } from "react";
import { Button } from "@spa/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@spa/components/ui/table";
import { AlertTriangle, ChevronLeft, ChevronRight } from "lucide-react";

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
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  if (hazardAnalyses.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground mb-4">Belum ada data analisis risiko untuk praktikum ini</p>
        <Button onClick={onContinue}>Lanjutkan</Button>
      </div>
    );
  }

  // Pagination calculations
  const totalPages = Math.ceil(hazardAnalyses.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentData = hazardAnalyses.slice(startIndex, endIndex);

  const handlePrevPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };

  const handleNextPage = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };

const getRiskLevel = (likelihood, severity) => {
  // Konversi Likelihood huruf ke indeks kolom (0-4)
  // A=0, B=1, C=2, D=3, E=4
  const likelihoodMap = {
    'A': 0, 'a': 0,
    'B': 1, 'b': 1,
    'C': 2, 'c': 2,
    'D': 3, 'd': 3,
    'E': 4, 'e': 4
  };

  // Konversi Severity ke indeks baris (0-4)
  // 1=0, 2=1, 3=2, 4=3, 5=4
  const s = typeof severity === 'number' ? severity : parseInt(severity);
  const l = likelihoodMap[likelihood];

  if (l === undefined || s < 1 || s > 5) return 'UNKNOWN';

  // Matriks berdasarkan tabel di atas
  // Baris = Severity (1-5), Kolom = Likelihood (A-E)
  const matrix = [
    // Severity 1
    ['L', 'L', 'L', 'L', 'M'],
    // Severity 2
    ['L', 'L', 'M', 'M', 'M'],
    // Severity 3
    ['M', 'M', 'H', 'H', 'H'],
    // Severity 4
    ['H', 'H', 'H', 'V', 'V'],
    // Severity 5
    ['H', 'V', 'V', 'E', 'E']
  ];

  return matrix[s - 1][l];
};

// Fungsi untuk mendapatkan warna CSS
const getRiskColorClass = (likelihood, severity) => {
  const level = getRiskLevel(likelihood, severity);

  switch(level) {
    case 'L':
      return 'bg-green-100 text-green-800 border-green-300'; // Hijau (Low)
    case 'M':
      return 'bg-yellow-100 text-yellow-800 border-yellow-300'; // Kuning/Oranye (Medium)
    case 'H':
      return 'bg-red-100 text-red-800 border-red-300'; // Merah (High)
    case 'V':
      return 'bg-red-300 text-red-900 border-red-500'; // Merah Tua (Very High)
    case 'E':
      return 'bg-red-700 text-white border-red-800'; // Merah Sangat Tua (Extreme)
    default:
      return 'bg-gray-100 text-gray-800 border-gray-300';
  }
};

// Fungsi untuk mendapatkan label risiko
const getRiskLabelText = (likelihood, severity) => {
  const level = getRiskLevel(likelihood, severity);

  switch(level) {
    case 'L': return 'Low';
    case 'M': return 'Medium';
    case 'H': return 'High';
    case 'V': return 'Very High';
    case 'E': return 'Extreme';
    default: return '-';
  }
};

  return (
    <div className="space-y-6 w-full">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 mb-4">
          <AlertTriangle className="w-8 h-8 text-accent" />
        </div>
        <h2 className="text-3xl font-bold text-foreground mb-3">Analisis Risiko K3</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Tabel analisis risiko menunjukkan tingkat bahaya, probabilitas kejadian, dan mitigasi yang diperlukan untuk setiap potensi bahaya di laboratorium
        </p>
      </div>

      <div className="bg-card rounded-xl border border-border/50 shadow-sm p-4 md:p-8 min-h-[400px]">
        <div className="mb-6 p-5 bg-secondary/30 rounded-xl border border-border/50 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Rating Risiko */}
            <div className="space-y-2">
              <h3 className="font-bold text-xs uppercase tracking-widest text-primary mb-3">Tingkat Risiko (Rating)</h3>
              <ul className="text-xs text-muted-foreground space-y-2 font-medium">
                <li className="flex items-center gap-2"><div className="w-3 h-3 rounded-sm bg-gray-100 border border-gray-300"></div> - = Unknown</li>
                <li className="flex items-center gap-2"><div className="w-3 h-3 rounded-sm bg-green-100 border border-green-300"></div> <b>L</b> = Low (Rendah)</li>
                <li className="flex items-center gap-2"><div className="w-3 h-3 rounded-sm bg-yellow-100 border border-yellow-300"></div> <b>M</b> = Moderate (Sedang)</li>
                <li className="flex items-center gap-2"><div className="w-3 h-3 rounded-sm bg-red-100 border border-red-300"></div> <b>H</b> = High (Tinggi)</li>
                <li className="flex items-center gap-2"><div className="w-3 h-3 rounded-sm bg-red-300 border border-red-500"></div> <b>V</b> = Very High (Sangat Tinggi)</li>
                <li className="flex items-center gap-2"><div className="w-3 h-3 rounded-sm bg-red-700 border border-red-800"></div> <b>E</b> = Extreme (Ekstrem)</li>
              </ul>
            </div>

            {/* Tingkat Kemungkinan */}
            <div className="space-y-2">
              <h3 className="font-bold text-xs uppercase tracking-widest text-primary mb-3">Kemungkinan (Likelihood / L)</h3>
              <ul className="text-xs text-muted-foreground space-y-1.5 font-medium">
                <li><b>A</b> = Sangat Kecil</li>
                <li><b>B</b> = Kecil</li>
                <li><b>C</b> = Sedang</li>
                <li><b>D</b> = Besar</li>
                <li><b>E</b> = Sangat Besar</li>
              </ul>
            </div>

            {/* Tingkat Dampak */}
            <div className="space-y-2">
              <h3 className="font-bold text-xs uppercase tracking-widest text-primary mb-3">Dampak (Severity / S)</h3>
              <ul className="text-xs text-muted-foreground space-y-1.5 font-medium">
                <li><b>1</b> = Tidak Signifikan</li>
                <li><b>2</b> = Minor</li>
                <li><b>3</b> = Medium</li>
                <li><b>4</b> = Signifikan</li>
                <li><b>5</b> = Sangat Signifikan</li>
              </ul>
            </div>

          </div>
        </div>

        {/* Desktop View: Table */}
        <div className="hidden md:block overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="font-bold w-[30%]">Potensi Bahaya</TableHead>
                <TableHead className="font-bold text-center w-[10%]">Likelihood</TableHead>
                <TableHead className="font-bold text-center w-[10%]">Severity</TableHead>
                <TableHead className="font-bold text-center w-[15%]">Priority</TableHead>
                <TableHead className="font-bold w-[35%]">Pengendalian Risiko</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {currentData.map((analysis, index) => {
                const hazardName = analysis.potensi_bahaya || '-';
                const mitigationText = analysis.mitigasi || '-';
                const likelihood = analysis.frequensi; 
                const severity = analysis.severity;     
                
                return (
                  <TableRow key={analysis.id || index}>
                    <TableCell className="font-medium leading-relaxed">{hazardName}</TableCell>
                    <TableCell className="text-center font-medium">{likelihood || '-'}</TableCell>
                    <TableCell className="text-center font-medium">{severity || '-'}</TableCell>
                    <TableCell className="text-center">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getRiskColorClass(likelihood, severity)} shadow-sm`}>
                        {getRiskLabelText(likelihood, severity)}
                      </span>
                    </TableCell>
                    <TableCell className="text-sm leading-relaxed text-muted-foreground">{mitigationText}</TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>

        {/* Mobile View: Cards */}
        <div className="md:hidden flex flex-col space-y-4">
          {currentData.map((analysis, index) => {
            const hazardName = analysis.potensi_bahaya || '-';
            const mitigationText = analysis.mitigasi || '-';
            const likelihood = analysis.frequensi; 
            const severity = analysis.severity;     
            
            return (
              <div key={analysis.id || index} className="bg-background rounded-xl border border-border/60 p-5 shadow-sm space-y-4 flex flex-col">
                <div>
                  <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1.5">Potensi Bahaya</p>
                  <h4 className="font-semibold text-foreground text-sm leading-snug">{hazardName}</h4>
                </div>
                
                <div className="grid grid-cols-2 gap-3 bg-secondary/30 p-3 rounded-lg border border-border/40">
                  <div>
                    <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-1">Likelihood</p>
                    <p className="font-bold text-foreground">{likelihood || '-'}</p>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-1">Severity</p>
                    <p className="font-bold text-foreground">{severity || '-'}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Priority</p>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getRiskColorClass(likelihood, severity)} shadow-sm`}>
                    {getRiskLabelText(likelihood, severity)}
                  </span>
                </div>

                <div className="pt-4 border-t border-border/50">
                  <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-2">Pengendalian Risiko</p>
                  <p className="text-sm text-foreground leading-relaxed">{mitigationText}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between mt-4 pt-4 border-t">
            <p className="text-sm text-muted-foreground">
              Menampilkan {startIndex + 1}-{Math.min(endIndex, hazardAnalyses.length)} dari {hazardAnalyses.length} data
            </p>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handlePrevPage}
                disabled={currentPage === 1}
              >
                <ChevronLeft className="w-4 h-4 mr-1" />
                Sebelumnya
              </Button>
              <div className="flex items-center gap-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <Button
                    key={page}
                    variant={currentPage === page ? "default" : "outline"}
                    size="sm"
                    onClick={() => setCurrentPage(page)}
                    className="min-w-[40px]"
                  >
                    {page}
                  </Button>
                ))}
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={handleNextPage}
                disabled={currentPage === totalPages}
              >
                Selanjutnya
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </div>
        )}
      </div>

      <div className="bg-muted/30 rounded-lg p-6 border-l-4 border-primary">
        <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-primary" />
          Catatan Penting
        </h3>
        <p className="text-sm text-muted-foreground">
            Hierarki Pengendalian Risiko berdasarkan OHSAS 18001: Eliminasi =
            Menghilangkan sumber bahaya sepenuhnya, Substitusi = Mengganti dengan alternatif yang
            lebih aman, Perancangan = Modifikasi desain atau rekayasa teknik, Administrasi =
            Pengendalian melalui prosedur dan peraturan kerja, APD = Alat Pelindung Diri sebagai
            lapisan perlindungan terakhir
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
