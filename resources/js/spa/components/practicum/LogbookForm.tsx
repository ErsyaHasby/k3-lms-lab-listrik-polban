import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import { Label } from "@/Components/ui/label";
import { Textarea } from "@/Components/ui/textarea";
import { Checkbox } from "@/Components/ui/checkbox";
import { useToast } from "@spa/hooks/use-toast";
import { practicumsApi } from "@spa/lib/api";
import { CheckCircle2, Plus, Trash2 } from "lucide-react";

interface LogbookFormProps {
  practicumId: string;
  practicumTitle: string;
  studentNim?: string;
  studentName?: string;
  keteranganKomponen?: string;
}

interface LogbookRow {
  id: number;
  tanggal: string;
  pertemuan: string;
  kegiatan: string;
  evaluasi: string;
  keterangan: string;
  solusi: string;
  validasi: boolean;
}

const LogbookForm = ({ practicumId, practicumTitle, studentNim, studentName, keteranganKomponen }: LogbookFormProps) => {
  const [name, setName] = useState(studentName || "");
  const [nim, setNim] = useState(studentNim || "");
  const todayISO = new Date().toISOString().slice(0, 10);
  const [logbookRows, setLogbookRows] = useState<LogbookRow[]>([
    { id: 1, tanggal: todayISO, pertemuan: "", kegiatan: "", evaluasi: "", keterangan: "", solusi: "", validasi: false }
  ]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  const addRow = () => {
    const newId = Math.max(...logbookRows.map(r => r.id), 0) + 1;
    setLogbookRows([...logbookRows, {
      id: newId,
      tanggal: todayISO,
      pertemuan: "",
      kegiatan: "",
      evaluasi: "",
      keterangan: "",
      solusi: "",
      validasi: false
    }]);
  };

  const removeRow = (id: number) => {
    if (logbookRows.length > 1) {
      setLogbookRows(logbookRows.filter(row => row.id !== id));
    }
  };

  const updateRow = (id: number, field: keyof Omit<LogbookRow, 'id'>, value: string | boolean) => {
    setLogbookRows(logbookRows.map(row =>
      row.id === id ? { ...row, [field]: value } : row
    ));
  };

  // Check if all logbook fields are filled (tanggal is auto-filled by system)
  const isAllFieldsFilled = () => {
    return logbookRows.every(row =>
      row.pertemuan.trim() !== "" &&
      row.kegiatan.trim() !== "" &&
      row.evaluasi.trim() !== "" &&
      row.keterangan.trim() !== "" &&
      row.solusi.trim() !== "" &&
      row.validasi === true
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate NIM is exactly 9 digits
    if (nim.length !== 9 || !/^\d{9}$/.test(nim)) {
      toast({
        title: "Validasi Gagal",
        description: "NIM harus terdiri dari 9 digit angka.",
        variant: "destructive",
      });
      return;
    }

    // Convert validasi boolean to string for backend
    const formattedLogbookRows = logbookRows.map(row => ({
      ...row,
      validasi: row.validasi ? "Valid" : ""
    }));

    console.log('Submitting logbook:', {
      practicumId,
      student_name: name,
      student_nim: nim,
      logbook_data: formattedLogbookRows
    });

    setIsSubmitting(true);

    try {
      const response = await practicumsApi.submitLogbook(practicumId, {
        student_name: name,
        student_nim: nim,
        keterangan_komponen: keteranganKomponen,
        logbook_data: formattedLogbookRows,
      });

      console.log('Logbook submitted successfully:', response);

      // Show success message based on whether it's a new logbook or additional entry
      if (response.data?.is_new_logbook) {
        console.log('Created new logbook with entries');
      } else {
        console.log('Added entries to existing logbook');
      }

      // Show success animation regardless of response structure
      // If we got here without error, it means the request was successful
      setShowSuccess(true);

      // Navigate back to home after animation
      setTimeout(() => {
        navigate("/");
      }, 3000);

    } catch (error: any) {
      console.error('Error submitting logbook:', error);

      // Check if error message contains success indicators
      const isActuallySuccess =
        error.message?.includes('201') ||
        error.message?.includes('Created') ||
        error.message?.toLowerCase().includes('success');

      if (isActuallySuccess) {
        setShowSuccess(true);
        setTimeout(() => {
          navigate("/");
        }, 3000);
        return;
      }

      // Only show error if it's a real error
      let errorMessage = "Gagal menyimpan logbook. Silakan coba lagi.";

      if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.message && !error.message.includes('API Error')) {
        errorMessage = error.message;
      }

      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Success Animation Overlay
  if (showSuccess) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 backdrop-blur-sm animate-in fade-in duration-300">
        <div className="text-center space-y-6 animate-in zoom-in duration-500">
          <div className="mx-auto w-32 h-32 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center shadow-2xl animate-in zoom-in duration-700">
            <CheckCircle2 className="w-20 h-20 text-white animate-in zoom-in duration-1000" strokeWidth={3} />
          </div>
          <div className="space-y-2 animate-in slide-in-from-bottom duration-700">
            <h2 className="text-4xl font-bold text-foreground">Berhasil!</h2>
            <p className="text-xl text-muted-foreground">Logbook telah tersimpan</p>
            <p className="text-sm text-muted-foreground">Terima kasih {name}</p>
          </div>
          <div className="flex justify-center gap-2 animate-in slide-in-from-bottom duration-1000">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" style={{ animationDelay: '0ms' }}></div>
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" style={{ animationDelay: '150ms' }}></div>
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" style={{ animationDelay: '300ms' }}></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 w-full">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-success/10 mb-4">
          <CheckCircle2 className="w-8 h-8 text-success" />
        </div>
        <h2 className="text-3xl font-bold text-foreground mb-3">Logbook Praktikum</h2>
        <p className="text-muted-foreground">
          Selamat! Anda telah menyelesaikan semua instruksi K3. Silakan isi data untuk melengkapi logbook.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="bg-card rounded-lg shadow-card p-6 space-y-6">
        <div className="space-y-2">
          <Label htmlFor="name" className="text-base font-semibold">
            Nama Lengkap
          </Label>
          <Input
            id="name"
            type="text"
            placeholder="Masukkan nama lengkap"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className={`h-12 ${studentName ? 'bg-muted/50' : ''}`}
            readOnly={!!studentName}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="nim" className="text-base font-semibold">
            NIM (Nomor Induk Mahasiswa)
          </Label>
          <Input
            id="nim"
            type="text"
            placeholder="Masukkan NIM (9 digit)"
            value={nim}
            onChange={(e) => setNim(e.target.value.replace(/\D/g, '').slice(0, 9))}
            required
            maxLength={9}
            pattern="\d{9}"
            className={`h-12 ${studentNim ? 'bg-muted/50' : ''}`}
            readOnly={!!studentNim}
          />
          {!studentNim && (
            <p className="text-xs text-muted-foreground mt-1">
              NIM harus terdiri dari 9 digit angka
            </p>
          )}
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label className="text-base font-semibold">
              Tabel Logbook Praktikum
            </Label>
            <Button
              type="button"
              onClick={addRow}
              size="sm"
              variant="outline"
              className="gap-2"
            >
              <Plus className="w-4 h-4" />
              Tambah Baris
            </Button>
          </div>

          <div className="space-y-4">
            {logbookRows.map((row, index) => (
              <div key={row.id} className="relative bg-background rounded-2xl border border-border/60 p-6 shadow-sm hover:border-primary/30 transition-all duration-300">
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-border/50">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                      {index + 1}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-foreground">Entri Logbook</p>
                      <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">
                        {new Date(row.tanggal).toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' })}
                      </p>
                    </div>
                  </div>
                  <Button
                    type="button"
                    onClick={() => removeRow(row.id)}
                    size="icon"
                    variant="ghost"
                    disabled={logbookRows.length === 1}
                    className="h-9 w-9 rounded-full text-destructive hover:bg-destructive/10 transition-colors"
                  >
                    <Trash2 className="w-4.5 h-4.5" />
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  {/* Pertemuan */}
                  <div className="md:col-span-3 space-y-2">
                    <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Pertemuan Ke-</Label>
                    <Input
                      type="text"
                      placeholder="Contoh: 1"
                      value={row.pertemuan}
                      onChange={(e) => updateRow(row.id, 'pertemuan', e.target.value)}
                      className="h-11 bg-secondary/30 border-transparent focus:bg-background focus:border-primary/30 transition-all"
                    />
                  </div>

                  {/* Kegiatan */}
                  <div className="md:col-span-9 space-y-2">
                    <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Deskripsi Kegiatan</Label>
                    <Textarea
                      placeholder="Apa yang dilakukan selama praktikum?"
                      value={row.kegiatan}
                      onChange={(e) => updateRow(row.id, 'kegiatan', e.target.value)}
                      className="min-h-[100px] md:min-h-[80px] bg-secondary/30 border-transparent focus:bg-background focus:border-primary/30 transition-all resize-none"
                    />
                  </div>

                  {/* Evaluasi */}
                  <div className="md:col-span-4 space-y-2">
                    <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Evaluasi</Label>
                    <Textarea
                      placeholder="Hasil pengamatan/pengukuran"
                      value={row.evaluasi}
                      onChange={(e) => updateRow(row.id, 'evaluasi', e.target.value)}
                      className="min-h-[80px] bg-secondary/30 border-transparent focus:bg-background focus:border-primary/30 transition-all resize-none"
                    />
                  </div>

                  {/* Keterangan */}
                  <div className="md:col-span-4 space-y-2">
                    <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Keterangan</Label>
                    <Textarea
                      placeholder="Kondisi atau kendala"
                      value={row.keterangan}
                      onChange={(e) => updateRow(row.id, 'keterangan', e.target.value)}
                      className="min-h-[80px] bg-secondary/30 border-transparent focus:bg-background focus:border-primary/30 transition-all resize-none"
                    />
                  </div>

                  {/* Solusi */}
                  <div className="md:col-span-4 space-y-2">
                    <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Solusi</Label>
                    <Textarea
                      placeholder="Tindakan yang diambil"
                      value={row.solusi}
                      onChange={(e) => updateRow(row.id, 'solusi', e.target.value)}
                      className="min-h-[80px] bg-secondary/30 border-transparent focus:bg-background focus:border-primary/30 transition-all resize-none"
                    />
                  </div>

                  {/* Validasi */}
                  <div className="md:col-span-12 mt-2">
                    <div className="flex items-center gap-3 p-4 rounded-xl bg-primary/5 border border-primary/10">
                      <Checkbox
                        id={`validasi-${row.id}`}
                        checked={row.validasi}
                        onCheckedChange={(checked) => updateRow(row.id, 'validasi', checked as boolean)}
                        className="h-5 w-5 data-[state=checked]:bg-primary"
                      />
                      <Label 
                        htmlFor={`validasi-${row.id}`}
                        className="text-sm font-bold text-foreground cursor-pointer select-none"
                      >
                        Saya menyatakan data di atas adalah benar sesuai kegiatan praktikum yang dilakukan.
                      </Label>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="text-xs text-muted-foreground text-center italic">
            * Isi logbook sesuai dengan kegiatan praktikum yang telah dilakukan hari ini.
          </p>
        </div>

        <div className="bg-muted/50 rounded-lg p-4 space-y-2">
          <h3 className="font-semibold text-sm text-foreground">Informasi Praktikum</h3>
          <div className="text-sm text-muted-foreground space-y-1">
            <p>Praktikum: {practicumTitle}</p>
            <p>Tanggal: {new Date().toLocaleDateString("id-ID", {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}</p>
          </div>
        </div>

        <Button
          type="submit"
          size="lg"
          className="w-full"
          disabled={isSubmitting || !isAllFieldsFilled()}
        >
          {isSubmitting
            ? "Menyimpan..."
            : !isAllFieldsFilled()
              ? "Lengkapi Semua Data Logbook"
              : "Selesai & Simpan Logbook"
          }
        </Button>
      </form>
    </div>
  );
};

export default LogbookForm;
