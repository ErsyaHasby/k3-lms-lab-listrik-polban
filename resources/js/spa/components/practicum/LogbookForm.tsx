import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@spa/components/ui/button";
import { Input } from "@spa/components/ui/input";
import { Label } from "@spa/components/ui/label";
import { Textarea } from "@spa/components/ui/textarea";
import { useToast } from "@spa/hooks/use-toast";
import { practicumsApi } from "@spa/lib/api";
import { CheckCircle2 } from "lucide-react";

interface LogbookFormProps {
  practicumId: string;
  practicumTitle: string;
}

const LogbookForm = ({ practicumId, practicumTitle }: LogbookFormProps) => {
  const [name, setName] = useState("");
  const [nim, setNim] = useState("");
  const [progress, setProgress] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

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
    
    setIsSubmitting(true);

    try {
      const response = await practicumsApi.submitLogbook(practicumId, {
        student_name: name,
        student_nim: nim,
        progress,
      });

      // Show success animation regardless of response structure
      // If we got here without error, it means the request was successful
      setShowSuccess(true);
      
      // Navigate back to home after animation
      setTimeout(() => {
        navigate("/");
      }, 3000);
      
    } catch (error: any) {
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
      
      if (error.message && !error.message.includes('API Error')) {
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
    <div className="space-y-6 max-w-2xl mx-auto">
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
            className="h-12"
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
            className="h-12"
          />
          <p className="text-xs text-muted-foreground mt-1">
            NIM harus terdiri dari 9 digit angka
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="progress" className="text-base font-semibold">
            Progress Praktikum
          </Label>
          <Textarea
            id="progress"
            placeholder="Ceritakan sampai mana progress praktikum Anda saat ini, termasuk kendala atau catatan penting."
            value={progress}
            onChange={(e) => setProgress(e.target.value)}
            className="min-h-[120px]"
          />
          <p className="text-xs text-muted-foreground mt-1">
            Opsional, namun sangat membantu untuk pemantauan kegiatan praktikum.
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
          disabled={isSubmitting}
        >
          {isSubmitting ? "Menyimpan..." : "Selesai & Simpan Logbook"}
        </Button>
      </form>
    </div>
  );
};

export default LogbookForm;
