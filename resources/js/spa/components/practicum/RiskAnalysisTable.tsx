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

      <div className="bg-card rounded-lg shadow-card p-8 overflow-x-auto min-h-[1200px]">
        <div className="mb-4 p-4 bg-muted/50 rounded-lg">
          <h3 className="font-semibold mb-2 text-sm text-foreground">Keterangan Rasio Risiko:</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span className="text-muted-foreground">Rendah </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <span className="text-muted-foreground">Sedang</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <span className="text-muted-foreground">Tinggi </span>
            </div>
          </div>
        </div>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="font-bold w-[30%]">Potensi Bahaya</TableHead>
              <TableHead className="font-bold text-center w-[10%]">Likelihood</TableHead>
              <TableHead className="font-bold text-center w-[10%]">Severity</TableHead>
              {/* <TableHead className="font-bold text-center">Risk Rating</TableHead> */}
              <TableHead className="font-bold text-center w-[15%]">Priority</TableHead>
              <TableHead className="font-bold w-[35%]">Pengendalian Risiko</TableHead>
            </TableRow>
          </TableHeader>
        <TableBody>
  {currentData.map((analysis, index) => {
    const hazardName = analysis.potensi_bahaya || '-';
    const mitigationText = analysis.mitigasi || '-';
    const likelihood = analysis.frequensi; // Misal: 'A', 'B', 'C', 'D', 'E'
    const severity = analysis.severity;     // Misal: 1, 2, 3, 4, 5

    return (
      <TableRow key={analysis.id || index}>
        <TableCell className="font-medium">{hazardName}</TableCell>
        <TableCell className="text-center">{likelihood || '-'}</TableCell>
        <TableCell className="text-center">{severity || '-'}</TableCell>
        <TableCell className="text-center">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getRiskColorClass(likelihood, severity)}`}>
            {getRiskLabelText(likelihood, severity)}
          </span>
        </TableCell>
        <TableCell className="text-sm">{mitigationText}</TableCell>
      </TableRow>
    );
  })}
</TableBody>
        </Table>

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
