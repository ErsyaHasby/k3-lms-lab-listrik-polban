import { useState } from "react";
import { Button } from "@/Components/ui/button";
import { Checkbox } from "@/Components/ui/checkbox";

interface Item {
  id?: number;
  name: string;
  title?: string; // Alternative field name
  quantity?: number;
  unit?: string;
  specifications?: string;
  checked?: boolean;
  required?: boolean;
  pivot?: {
    quantity?: number;
    specifications?: string;
    required?: boolean;
  };
}

interface EquipmentChecklistProps {
  items: Item[];
  onContinue: () => void;
}

const EquipmentChecklist = ({ items, onContinue }: EquipmentChecklistProps) => {
  if (items.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground mb-4">Belum ada data checklist alat dan bahan untuk praktikum ini</p>
        <Button onClick={onContinue}>Lanjutkan</Button>
      </div>
    );
  }

  const [equipment, setEquipment] = useState<Item[]>(
    items.map(item => ({
      ...item,
      name: item.name || item.title || 'Item',
      quantity: item.pivot?.quantity || item.quantity || 1,
      specifications: item.pivot?.specifications || item.specifications,
      required: Boolean(item.pivot?.required ?? item.required ?? false),
      checked: false
    }))
  );

  const toggleItem = (id: number) => {
    setEquipment(prev =>
      prev.map(item =>
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    );
  };

  const requiredItems = equipment.filter(item => item.required);
  const allRequiredChecked = requiredItems.every(item => item.checked);
  const checkedRequiredCount = requiredItems.filter(item => item.checked).length;
  const checkedCount = equipment.filter(item => item.checked).length;

  return (
    <div className="space-y-6 md:space-y-8 w-full px-0 md:px-2">
      <div className="text-left md:text-center mb-6 md:mb-8 px-2 md:px-0">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">Checklist Peralatan</h2>
        <p className="text-muted-foreground max-w-3xl mx-auto text-sm md:text-base leading-relaxed mb-6">
          Peralatan praktikum dikategorikan menjadi dua prioritas: <b className="text-foreground">Wajib</b> sebagai syarat mutlak keamanan (K3) dan keberhasilan prosedur, serta <b className="text-foreground">Pendukung</b> untuk mengoptimalkan efisiensi dan kenyamanan. Pembagian ini bertujuan memastikan standar keselamatan tetap terpenuhi sekaligus menjamin hasil kerja yang lebih optimal.
        </p>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-start md:justify-center gap-3">
          <div className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-secondary rounded-full w-full sm:w-auto transition-transform hover:scale-105">
            <span className="text-sm font-semibold text-secondary-foreground">
              {checkedCount} dari {equipment.length} item terpenuhi
            </span>
          </div>
          {requiredItems.length > 0 && (
            <div className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-destructive/10 rounded-full border border-destructive/20 w-full sm:w-auto transition-transform hover:scale-105 shadow-sm">
              <span className="text-sm font-semibold text-destructive">
                {checkedRequiredCount} dari {requiredItems.length} alat Wajib terpenuhi
              </span>
            </div>
          )}
        </div>
      </div>

      <div className="bg-card rounded-lg shadow-card p-4 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {equipment.map((item) => (
            <div
              key={item.id}
              className="flex flex-col gap-2 p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors"
            >
              <div className="flex items-start gap-3">
                <Checkbox
                  id={`item-${item.id}`}
                  checked={item.checked}
                  onCheckedChange={() => toggleItem(item.id!)}
                  className="h-5 w-5 mt-0.5"
                />
                <div className="flex-1 min-w-0">
                  <label
                    htmlFor={`item-${item.id}`}
                    className={`cursor-pointer select-none block text-sm ${
                      item.checked ? "line-through text-muted-foreground" : "text-card-foreground font-medium"
                    }`}
                  >
                    {item.name}
                  </label>
                  {item.required && (
                    <span className="inline-flex items-center mt-1 px-2 py-0.5 text-xs font-medium rounded-full bg-destructive/10 text-destructive border border-destructive/20">
                      Wajib
                    </span>
                  )}
                </div>
              </div>

              {item.specifications && (
                <p className={`text-xs pl-8 ${
                  item.checked ? "line-through text-muted-foreground" : "text-muted-foreground"
                }`}>
                  {item.specifications}
                </p>
              )}

              <div className="text-xs text-muted-foreground pl-8 font-medium">
                Qty: {item.quantity} {item.unit || 'unit'}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-center pt-4">
        <Button
          onClick={onContinue}
          disabled={!allRequiredChecked}
          size="lg"
          className="min-w-[200px]"
        >
          {allRequiredChecked
            ? "Lanjutkan ke Checklist Komponen"
            : requiredItems.length > 0
              ? `Centang Semua Item Wajib (${checkedRequiredCount}/${requiredItems.length})`
              : `Centang Semua Item (${checkedCount}/${equipment.length})`
          }
        </Button>
      </div>
    </div>
  );
};

export default EquipmentChecklist;
