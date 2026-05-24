import { useState } from "react";
import { Button } from "@/Components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/Components/ui/table";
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
  const [visitedPages, setVisitedPages] = useState<Set<number>>(new Set([1]));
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
    setCurrentPage((prev) => {
      const next = Math.min(prev + 1, totalPages);
      setVisitedPages((s) => new Set([...s, next]));
      return next;
    });
  };

  const handlePageSelect = (page: number) => {
    setCurrentPage(page);
    setVisitedPages((s) => new Set([...s, page]));
  };

  const allPagesVisited = visitedPages.size >= totalPages;

  // Risk Matrix based on AS/NZS 4360:2004
  const riskMatrix: { [key: number]: { [key: number]: string } } = {
    1: { 1: 'L', 2: 'L', 3: 'L', 4: 'M', 5: 'H' }, // A - Sangat Kecil
    2: { 1: 'L', 2: 'L', 3: 'M', 4: 'H', 5: 'V' }, // B - Kecil
    3: { 1: 'L', 2: 'M', 3: 'H', 4: 'H', 5: 'V' }, // C - Sedang
    4: { 1: 'L', 2: 'M', 3: 'H', 4: 'V', 5: 'E' }, // D - Besar
    5: { 1: 'M', 2: 'M', 3: 'H', 4: 'V', 5: 'E' }, // E - Sangat Besar
  };

  // Convert likelihood letter to number (A=1, B=2, C=3, D=4, E=5)
  const convertLikelihood = (value: any): number => {
    if (typeof value === 'string') {
      const letterMap: { [key: string]: number } = { 'A': 1, 'B': 2, 'C': 3, 'D': 4, 'E': 5 };
      return letterMap[value.toUpperCase()] || parseInt(value) || 0;
    }
    return Number(value) || 0;
  };

  const getRiskLevel = (likelihood: any, severity: any): string => {
    const l = convertLikelihood(likelihood);
    const s = Number(severity) || 0;

    if (!l || !s || l < 1 || l > 5 || s < 1 || s > 5) return '-';

    return riskMatrix[l]?.[s] || '-';
  };

  const getRiskColorClass = (likelihood: any, severity: any) => {
    const rating = getRiskLevel(likelihood, severity);
    switch (rating) {
      case 'E': return "bg-red-700 text-white border-red-800"; // Extreme
      case 'V': return "bg-red-300 text-red-900 border-red-500"; // Very High
      case 'H': return "bg-red-100 text-red-700 border-red-300"; // High
      case 'M': return "bg-yellow-100 text-yellow-700 border-yellow-300"; // Moderate
      case 'L': return "bg-green-100 text-green-700 border-green-300"; // Low
      default: return "bg-gray-100 text-gray-700 border-gray-300";
    }
  };

  const getRiskLabelText = (likelihood: any, severity: any) => {
    const rating = getRiskLevel(likelihood, severity);
    switch (rating) {
      case 'E': return "EXTREME";
      case 'V': return "VERY HIGH";
      case 'H': return "HIGH";
      case 'M': return "MODERATE";
      case 'L': return "LOW";
      default: return "UNKNOWN";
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
        {totalPages > 1 && !allPagesVisited && (
          <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-amber-500/10 text-amber-600 rounded-full text-xs font-bold border border-amber-500/20 animate-pulse">
            <AlertTriangle className="w-3.5 h-3.5" />
            Harap periksa seluruh halaman analisis ({visitedPages.size}/{totalPages}) sebelum melanjutkan
          </div>
        )}
      </div>

      <div className="bg-card rounded-xl border border-border/50 shadow-sm p-4 md:p-8 min-h-[400px]">
        {/* ... (Rating Risiko section same) */}
        <div className="mb-6 p-5 bg-secondary/30 rounded-xl border border-border/50 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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

        {/* Desktop View Table */}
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
                const likelihood = analysis.frequensi;
                const severity = analysis.severity;
                return (
                  <TableRow key={analysis.id || index}>
                    <TableCell className="font-medium leading-relaxed">{analysis.potensi_bahaya || '-'}</TableCell>
                    <TableCell className="text-center font-medium">{likelihood || '-'}</TableCell>
                    <TableCell className="text-center font-medium">{severity || '-'}</TableCell>
                    <TableCell className="text-center">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getRiskColorClass(likelihood, severity)} shadow-sm`}>
                        {getRiskLabelText(likelihood, severity)}
                      </span>
                    </TableCell>
                    <TableCell className="text-sm leading-relaxed text-muted-foreground">{analysis.mitigasi || '-'}</TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>

        {/* Mobile View Cards */}
        <div className="md:hidden flex flex-col space-y-4">
          {currentData.map((analysis, index) => (
            <div key={analysis.id || index} className="bg-background rounded-xl border border-border/60 p-5 shadow-sm space-y-4 flex flex-col">
              <div>
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1.5">Potensi Bahaya</p>
                <h4 className="font-semibold text-foreground text-sm leading-snug">{analysis.potensi_bahaya || '-'}</h4>
              </div>
              <div className="grid grid-cols-2 gap-3 bg-secondary/30 p-3 rounded-lg border border-border/40">
                <div>
                  <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-1">Likelihood</p>
                  <p className="font-bold text-foreground">{analysis.frequensi || '-'}</p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-1">Severity</p>
                  <p className="font-bold text-foreground">{analysis.severity || '-'}</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Priority</p>
                <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getRiskColorClass(analysis.frequensi, analysis.severity)} shadow-sm`}>
                  {getRiskLabelText(analysis.frequensi, analysis.severity)}
                </span>
              </div>
              <div className="pt-4 border-t border-border/50">
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-2">Pengendalian Risiko</p>
                <p className="text-sm text-foreground leading-relaxed">{analysis.mitigasi || '-'}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex flex-col md:flex-row items-center justify-between mt-8 pt-6 border-t gap-4">
            <p className="text-sm text-muted-foreground font-medium">
              Menampilkan {startIndex + 1}-{Math.min(endIndex, hazardAnalyses.length)} dari {hazardAnalyses.length} data
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handlePrevPage}
                disabled={currentPage === 1}
                className="h-9 px-4 rounded-lg"
              >
                <ChevronLeft className="w-4 h-4 mr-1" />
                Sebelumnya
              </Button>
              <div className="flex items-center gap-1.5">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <Button
                    key={page}
                    variant={currentPage === page ? "default" : "outline"}
                    size="sm"
                    onClick={() => handlePageSelect(page)}
                    className={`h-9 w-9 p-0 rounded-lg transition-all ${visitedPages.has(page) ? 'border-primary/30' : ''}`}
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
                className="h-9 px-4 rounded-lg"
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
        <p className="text-sm text-muted-foreground leading-relaxed">
            Hierarki Pengendalian Risiko berdasarkan OHSAS 18001: <b>Eliminasi</b> =
            Menghilangkan sumber bahaya sepenuhnya, <b>Substitusi</b> = Mengganti dengan alternatif yang
            lebih aman, <b>Perancangan</b> = Modifikasi desain atau rekayasa teknik, <b>Administrasi</b> =
            Pengendalian melalui prosedur dan peraturan kerja, <b>APD</b> = Alat Pelindung Diri sebagai
            lapisan perlindungan terakhir.
        </p>
      </div>

      <div className="flex flex-col items-center gap-4 pt-6">
        <Button
          onClick={currentPage < totalPages ? handleNextPage : onContinue}
          size="lg"
          disabled={currentPage === totalPages && !allPagesVisited}
          className="min-w-[280px] h-12 text-base font-bold shadow-xl shadow-primary/20 rounded-xl"
        >
          {currentPage < totalPages
            ? "Lihat Halaman Berikutnya"
            : allPagesVisited
              ? "Lanjutkan ke Checklist Peralatan"
              : `Lihat Semua Halaman (${visitedPages.size}/${totalPages})`}
        </Button>
        {currentPage === totalPages && !allPagesVisited && totalPages > 1 && (
          <p className="text-xs text-red-500 font-medium italic animate-pulse">
            * Anda melewatkan beberapa halaman. Silakan periksa kembali halaman sebelumnya.
          </p>
        )}
      </div>
    </div>
  );
};

export default RiskAnalysisTable;
