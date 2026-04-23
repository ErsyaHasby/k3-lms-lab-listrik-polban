import { useState, useEffect } from "react";
import { Button } from "@spa/components/ui/button";
import { Input } from "@spa/components/ui/input";
import { Label } from "@spa/components/ui/label";
import { logbookExportApi } from "@spa/lib/api";
import {
  Download,
  X,
  FileSpreadsheet,
  FileText,
  Loader2,
  CalendarDays,
  BookOpen,
  Filter,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";

interface ExportLogbookModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type FilterType = "all" | "practicum" | "date_range" | "practicum_date_range";
type ExportFormat = "xlsx" | "pdf";

interface PracticumOption {
  id: number;
  title: string;
  course: string | null;
  lab: string | null;
  entry_count: number;
}

const ExportLogbookModal = ({ isOpen, onClose }: ExportLogbookModalProps) => {
  // Step states
  const [step, setStep] = useState<"identity" | "filter" | "exporting" | "done">("identity");

  // Identity
  const [nim, setNim] = useState("");
  const [name, setName] = useState("");

  // Filter
  const [filterType, setFilterType] = useState<FilterType>("all");
  const [selectedPracticumId, setSelectedPracticumId] = useState<number | undefined>();
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [format, setFormat] = useState<ExportFormat>("pdf");

  // Data
  const [practicums, setPracticums] = useState<PracticumOption[]>([]);
  const [studentName, setStudentName] = useState("");

  // Loading / error
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  // Reset on close
  useEffect(() => {
    if (!isOpen) {
      setStep("identity");
      setNim("");
      setName("");
      setFilterType("all");
      setSelectedPracticumId(undefined);
      setDateFrom("");
      setDateTo("");
      setFormat("pdf");
      setPracticums([]);
      setError("");
    }
  }, [isOpen]);

  // Load from localStorage
  useEffect(() => {
    if (isOpen) {
      try {
        const stored = localStorage.getItem("k3_verified_student");
        if (stored) {
          const { nim: savedNim, name: savedName } = JSON.parse(stored);
          if (savedNim) setNim(savedNim);
          if (savedName) setName(savedName);
        }
      } catch {}
    }
  }, [isOpen]);

  // Reset practicum selection & dates when filter type changes
  const handleFilterTypeChange = (newType: FilterType) => {
    setFilterType(newType);
    if (newType !== "practicum" && newType !== "practicum_date_range") {
      setSelectedPracticumId(undefined);
    }
    if (newType !== "date_range" && newType !== "practicum_date_range") {
      setDateFrom("");
      setDateTo("");
    }
    setError("");
  };

  const handleIdentitySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (nim.length !== 9 || !/^\d{9}$/.test(nim)) {
      setError("NIM harus terdiri dari 9 digit angka.");
      return;
    }
    if (!name.trim()) {
      setError("Nama lengkap wajib diisi.");
      return;
    }

    setIsLoading(true);
    try {
      const result = await logbookExportApi.getPracticums(nim);
      setPracticums(result.data || []);
      setStudentName(result.student_name || name);

      if ((result.data || []).length === 0) {
        setError("Tidak ada data logbook ditemukan untuk NIM ini.");
        return;
      }

      setStep("filter");
    } catch (err: any) {
      setError(err.message || "Gagal memuat data. Silakan coba lagi.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleExport = async () => {
    const validationError = getValidationError();
    if (validationError) {
      setError(validationError);
      return;
    }

    setError("");
    setStep("exporting");

    try {
      await logbookExportApi.exportDownload({
        nim,
        name: studentName || name,
        format,
        filter_type: filterType,
        practicum_id: selectedPracticumId,
        date_from: dateFrom || undefined,
        date_to: dateTo || undefined,
      });
      setStep("done");
    } catch (err: any) {
      setError(err.message || "Gagal mengekspor logbook.");
      setStep("filter");
    }
  };

  const needsPracticum = filterType === "practicum" || filterType === "practicum_date_range";
  const needsDateRange = filterType === "date_range" || filterType === "practicum_date_range";

  // Computed values
  const totalEntries = practicums.reduce((sum, p) => sum + p.entry_count, 0);
  const selectedPracticum = practicums.find((p) => p.id === selectedPracticumId);
  const selectedEntryCount = selectedPracticum?.entry_count ?? 0;
  const dateRangeInvalid = !!(dateFrom && dateTo && dateFrom > dateTo);

  /** Returns an error message if validation fails, or null if all good */
  const getValidationError = (): string | null => {
    if (filterType === "all" && totalEntries === 0) {
      return "Tidak ada entry logbook untuk diekspor.";
    }
    if (needsPracticum) {
      if (!selectedPracticumId) return "Pilih praktikum terlebih dahulu.";
      if (selectedEntryCount === 0) return "Praktikum yang dipilih tidak memiliki entry logbook.";
    }
    if (needsDateRange) {
      if (!dateFrom || !dateTo) return "Rentang tanggal harus diisi lengkap.";
      if (dateRangeInvalid) return "Tanggal 'Dari' tidak boleh lebih besar dari tanggal 'Sampai'.";
    }
    return null;
  };

  const canExport = () => getValidationError() === null;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-card rounded-2xl border border-border/60 shadow-2xl animate-in zoom-in-95 duration-300">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground z-10"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-6 md:p-8">
          {/* ===== STEP: IDENTITY ===== */}
          {step === "identity" && (
            <div className="space-y-6">
              <div className="text-center space-y-3">
                <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <Download className="w-8 h-8 text-primary" />
                </div>
                <h2 className="text-xl font-bold text-foreground">Ekspor Logbook</h2>
                <p className="text-sm text-muted-foreground">
                  Masukkan identitas Anda untuk mengekspor data logbook praktikum.
                </p>
              </div>

              <form onSubmit={handleIdentitySubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="export-nim" className="text-sm font-semibold">NIM</Label>
                  <Input
                    id="export-nim"
                    type="text"
                    placeholder="Masukkan NIM (9 digit)"
                    value={nim}
                    onChange={(e) => setNim(e.target.value.replace(/\D/g, "").slice(0, 9))}
                    maxLength={9}
                    className="h-11 text-center font-mono tracking-widest"
                    autoFocus
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="export-name" className="text-sm font-semibold">Nama Lengkap</Label>
                  <Input
                    id="export-name"
                    type="text"
                    placeholder="Masukkan nama lengkap"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="h-11"
                  />
                </div>

                {error && (
                  <div className="bg-destructive/10 text-destructive text-sm p-3 rounded-lg border border-destructive/20">
                    {error}
                  </div>
                )}

                <Button
                  type="submit"
                  size="lg"
                  className="w-full gap-2"
                  disabled={isLoading || nim.length !== 9 || !name.trim()}
                >
                  {isLoading ? (
                    <><Loader2 className="w-4 h-4 animate-spin" /> Memuat...</>
                  ) : (
                    "Lanjutkan"
                  )}
                </Button>
              </form>
            </div>
          )}

          {/* ===== STEP: FILTER ===== */}
          {step === "filter" && (
            <div className="space-y-6">
              <div className="text-center space-y-2">
                <div className="mx-auto w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                  <Filter className="w-7 h-7 text-primary" />
                </div>
                <h2 className="text-xl font-bold text-foreground">Pengaturan Ekspor</h2>
                <p className="text-xs text-muted-foreground">
                  {studentName} &middot; {nim} &middot; Total {totalEntries} entry
                </p>
              </div>

              {/* Filter Type */}
              <div className="space-y-3">
                <Label className="text-sm font-semibold">Rentang Data</Label>
                <div className="grid grid-cols-1 gap-2">
                  {([
                    { value: "all" as const, label: "Semua Logbook", desc: `${totalEntries} entry`, icon: BookOpen },
                    { value: "practicum" as const, label: "Praktikum Tertentu", desc: `${practicums.length} praktikum`, icon: BookOpen },
                    { value: "date_range" as const, label: "Rentang Tanggal", desc: "Semua praktikum", icon: CalendarDays },
                    { value: "practicum_date_range" as const, label: "Praktikum + Tanggal", desc: "Filter ganda", icon: Filter },
                  ]).map(({ value, label, desc, icon: Icon }) => {
                    const isDisabled = value === "all" && totalEntries === 0;
                    return (
                      <button
                        key={value}
                        onClick={() => !isDisabled && handleFilterTypeChange(value)}
                        disabled={isDisabled}
                        className={`flex items-center gap-3 p-3 rounded-xl border-2 transition-all text-left text-sm ${
                          isDisabled
                            ? "border-border/30 opacity-50 cursor-not-allowed"
                            : filterType === value
                            ? "border-primary bg-primary/5 font-medium"
                            : "border-border/60 hover:border-primary/30 hover:bg-primary/5"
                        }`}
                      >
                        <Icon className={`w-4 h-4 flex-shrink-0 ${filterType === value && !isDisabled ? "text-primary" : "text-muted-foreground"}`} />
                        <div className="flex-1 min-w-0">
                          <span className={`block ${filterType === value && !isDisabled ? "text-foreground" : "text-muted-foreground"}`}>{label}</span>
                          <span className="block text-[10px] text-muted-foreground">{desc}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Practicum Selector */}
              {needsPracticum && (
                <div className="space-y-2">
                  <Label className="text-sm font-semibold">Pilih Praktikum</Label>
                  <div className="max-h-32 overflow-y-auto space-y-1.5 rounded-lg border border-border/60 p-2">
                    {practicums.map((p) => {
                      const isEmpty = p.entry_count === 0;
                      return (
                        <button
                          key={p.id}
                          onClick={() => !isEmpty && setSelectedPracticumId(p.id)}
                          disabled={isEmpty}
                          className={`w-full flex items-center justify-between p-2.5 rounded-lg text-left text-sm transition-all ${
                            isEmpty
                              ? "opacity-40 cursor-not-allowed"
                              : selectedPracticumId === p.id
                              ? "bg-primary/10 border border-primary/30 text-foreground"
                              : "hover:bg-secondary text-muted-foreground"
                          }`}
                        >
                          <span className="truncate font-medium">{p.title}</span>
                          <span className={`text-xs ml-2 flex-shrink-0 px-2 py-0.5 rounded ${
                            isEmpty
                              ? "bg-destructive/10 text-destructive"
                              : "bg-secondary text-muted-foreground"
                          }`}>
                            {isEmpty ? "0 entry" : `${p.entry_count} entry`}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  {selectedPracticumId && selectedEntryCount > 0 && (
                    <p className="text-xs text-muted-foreground">
                      <span className="font-semibold text-foreground">{selectedPracticum?.title}</span> — {selectedEntryCount} entry akan diekspor
                    </p>
                  )}
                </div>
              )}

              {/* Date Range */}
              {needsDateRange && (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold">Dari Tanggal</Label>
                      <Input
                        type="date"
                        value={dateFrom}
                        onChange={(e) => { setDateFrom(e.target.value); setError(""); }}
                        max={dateTo || undefined}
                        className="h-10"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold">Sampai Tanggal</Label>
                      <Input
                        type="date"
                        value={dateTo}
                        onChange={(e) => { setDateTo(e.target.value); setError(""); }}
                        min={dateFrom || undefined}
                        className="h-10"
                      />
                    </div>
                  </div>
                  {dateRangeInvalid && (
                    <div className="flex items-center gap-2 text-xs text-primary">
                      <AlertTriangle className="w-3.5 h-3.5 flex-shrink-0" />
                      <span>Tanggal 'Dari' tidak boleh lebih besar dari 'Sampai'.</span>
                    </div>
                  )}
                </div>
              )}

              {/* Format Selection */}
              <div className="space-y-3">
                <Label className="text-sm font-semibold">Format File</Label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setFormat("pdf")}
                    className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${
                      format === "pdf"
                        ? "border-red-500 bg-red-500/5"
                        : "border-border/60 hover:border-red-500/30"
                    }`}
                  >
                    <FileText className={`w-8 h-8 ${format === "pdf" ? "text-red-500" : "text-muted-foreground"}`} />
                    <span className={`text-sm font-semibold ${format === "pdf" ? "text-red-500" : "text-muted-foreground"}`}>PDF</span>
                    <span className="text-[10px] text-muted-foreground">Format Rapi</span>
                  </button>
                  <button
                    onClick={() => setFormat("xlsx")}
                    className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${
                      format === "xlsx"
                        ? "border-green-500 bg-green-500/5"
                        : "border-border/60 hover:border-green-500/30"
                    }`}
                  >
                    <FileSpreadsheet className={`w-8 h-8 ${format === "xlsx" ? "text-green-500" : "text-muted-foreground"}`} />
                    <span className={`text-sm font-semibold ${format === "xlsx" ? "text-green-500" : "text-muted-foreground"}`}>XLSX</span>
                    <span className="text-[10px] text-muted-foreground">Data Mentah</span>
                  </button>
                </div>
              </div>

              {error && (
                <div className="bg-destructive/10 text-destructive text-sm p-3 rounded-lg border border-destructive/20">
                  {error}
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setStep("identity")} className="flex-1">
                  Kembali
                </Button>
                <Button onClick={handleExport} disabled={!canExport()} className="flex-1 gap-2">
                  <Download className="w-4 h-4" />
                  Ekspor
                </Button>
              </div>
            </div>
          )}

          {/* ===== STEP: EXPORTING ===== */}
          {step === "exporting" && (
            <div className="py-12 text-center space-y-4">
              <Loader2 className="w-12 h-12 animate-spin text-primary mx-auto" />
              <p className="text-muted-foreground font-medium">Sedang menyiapkan file {format.toUpperCase()}...</p>
              <p className="text-xs text-muted-foreground">Mohon tunggu sebentar</p>
            </div>
          )}

          {/* ===== STEP: DONE ===== */}
          {step === "done" && (
            <div className="py-8 text-center space-y-6">
              <div className="mx-auto w-20 h-20 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center shadow-xl">
                <CheckCircle2 className="w-12 h-12 text-white" strokeWidth={2.5} />
              </div>
              <div className="space-y-2">
                <h2 className="text-2xl font-bold text-foreground">Berhasil Diekspor!</h2>
                <p className="text-sm text-muted-foreground">
                  File logbook Anda dalam format <span className="font-semibold text-foreground">{format.toUpperCase()}</span> telah berhasil diunduh.
                </p>
              </div>
              <Button onClick={onClose} size="lg" className="w-full">
                Selesai
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ExportLogbookModal;
