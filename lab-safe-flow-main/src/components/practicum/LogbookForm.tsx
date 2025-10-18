import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { CheckCircle2 } from "lucide-react";

interface LogbookFormProps {
  labId?: string;
  moduleId?: string;
}

const LogbookForm = ({ labId, moduleId }: LogbookFormProps) => {
  const [name, setName] = useState("");
  const [nim, setNim] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    toast({
      title: "Logbook Berhasil Disimpan!",
      description: `Terima kasih ${name}, instruksi K3 telah selesai.`,
      duration: 5000,
    });

    setIsSubmitting(false);
    
    // Navigate back to labs after a short delay
    setTimeout(() => {
      navigate("/");
    }, 2000);
  };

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
            placeholder="Masukkan NIM"
            value={nim}
            onChange={(e) => setNim(e.target.value)}
            required
            className="h-12"
          />
        </div>

        <div className="bg-muted/50 rounded-lg p-4 space-y-2">
          <h3 className="font-semibold text-sm text-foreground">Informasi Praktikum</h3>
          <div className="text-sm text-muted-foreground space-y-1">
            <p>Lab ID: {labId || "N/A"}</p>
            <p>Modul ID: {moduleId || "N/A"}</p>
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
