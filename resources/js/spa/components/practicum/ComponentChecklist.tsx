import { useState } from "react";
import { Button } from "@/Components/ui/button";
import { Checkbox } from "@/Components/ui/checkbox";
import { Textarea } from "@/Components/ui/textarea";

interface ComponentItem {
  id: number;
  name: string;
  quantity: number;
  unit: string;
  required: boolean;
  checked: boolean;
}

interface ComponentChecklistProps {
  items: any[];
  onContinue: (notes: string) => void;
}

const ComponentChecklist = ({ items, onContinue }: ComponentChecklistProps) => {
  const [components, setComponents] = useState<ComponentItem[]>(
    items.map(item => ({
      id: item.id,
      name: item.name,
      quantity: item.pivot?.quantity || item.quantity || 1,
      unit: item.pivot?.unit || item.unit || 'pcs',
      required: Boolean(item.pivot?.required ?? item.required ?? true),
      checked: false
    }))
  );

  const [notes, setNotes] = useState("");
  const [showNotesForm, setShowNotesForm] = useState(false);

  const toggleItem = (id: number) => {
    setComponents(prev =>
      prev.map(item =>
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    );
  };

  const allItemsChecked = components.every(item => item.checked);
  const checkedCount = components.filter(item => item.checked).length;
  
  const handleContinue = () => {
    if (!allItemsChecked && !showNotesForm) {
      setShowNotesForm(true);
      return;
    }
    onContinue(notes);
  };

  if (items.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground mb-4">Belum ada data checklist komponen untuk praktikum ini</p>
        <Button onClick={() => onContinue("")}>Lanjutkan</Button>
      </div>
    );
  }

  return (
    <div className="space-y-6 md:space-y-8 w-full px-0 md:px-2">
      <div className="text-left md:text-center mb-6 md:mb-8 px-2 md:px-0">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">Checklist Komponen</h2>
        <p className="text-muted-foreground max-w-3xl mx-auto text-sm md:text-base leading-relaxed mb-6">
          Pastikan semua komponen (seperti Kontaktor, MCB, Relay, dll.) tersedia dan dalam kondisi baik sebelum memulai praktikum. 
          Jika ada komponen yang tidak tersedia, Anda wajib memberikan keterangan alasan pada langkah berikutnya.
        </p>
        
        <div className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-secondary rounded-full transition-transform hover:scale-105">
          <span className="text-sm font-semibold text-secondary-foreground">
            {checkedCount} dari {components.length} komponen diperiksa
          </span>
        </div>
      </div>

      {!showNotesForm ? (
        <div className="bg-card rounded-xl shadow-sm border border-border p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {components.map((item) => (
              <div
                key={item.id}
                className={`flex items-center gap-4 p-4 rounded-xl border transition-all duration-200 ${
                  item.checked 
                    ? "bg-primary/5 border-primary/20 shadow-sm" 
                    : "bg-background border-border hover:border-primary/30"
                }`}
              >
                <Checkbox
                  id={`comp-${item.id}`}
                  checked={item.checked}
                  onCheckedChange={() => toggleItem(item.id)}
                  className="h-5 w-5 rounded-full data-[state=checked]:bg-primary"
                />
                <div className="flex-1 min-w-0">
                  <label
                    htmlFor={`comp-${item.id}`}
                    className={`cursor-pointer select-none block text-sm font-medium ${
                      item.checked ? "text-primary" : "text-foreground"
                    }`}
                  >
                    {item.name}
                  </label>
                  <div className="text-xs text-muted-foreground mt-0.5">
                    {item.quantity} {item.unit}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="bg-destructive/5 rounded-xl border border-destructive/20 p-8 max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-300">
          <h3 className="text-lg font-bold text-destructive mb-2">Komponen Tidak Lengkap</h3>
          <p className="text-sm text-muted-foreground mb-6">
            Beberapa komponen belum tercentang. Mohon isi alasan mengapa komponen tidak lengkap atau tindakan yang diambil (misalnya: meminjam ke meja lain).
          </p>
          <div className="space-y-4">
            <label className="text-sm font-semibold text-foreground">Keterangan / Alasan:</label>
            <Textarea
              placeholder="Contoh: MCB 1 Phase kurang 1 unit, diganti menggunakan jumper..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="min-h-[120px] bg-background border-destructive/30 focus:border-destructive focus:ring-destructive/20"
            />
          </div>
        </div>
      ) }

      <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
        {showNotesForm && (
          <Button 
            variant="outline" 
            onClick={() => setShowNotesForm(false)}
            className="w-full sm:w-auto"
          >
            Kembali ke Checklist
          </Button>
        )}
        <Button
          onClick={handleContinue}
          disabled={showNotesForm && !notes.trim()}
          size="lg"
          className={`w-full sm:w-auto min-w-[200px] font-bold shadow-lg transition-all ${
            allItemsChecked 
              ? "bg-green-600 hover:bg-green-700 text-white shadow-green-200" 
              : showNotesForm 
                ? "bg-destructive hover:bg-destructive/90 text-white shadow-destructive/20"
                : "bg-primary hover:bg-primary/90 text-white"
          }`}
        >
          {showNotesForm 
            ? "Simpan & Lanjutkan" 
            : allItemsChecked 
              ? "Lanjutkan ke Logbook" 
              : "Lanjutkan dengan Catatan"}
        </Button>
      </div>
    </div>
  );
};

export default ComponentChecklist;
