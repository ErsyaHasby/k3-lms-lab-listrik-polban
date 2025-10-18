import { useState } from "react";
import { Button } from "@spa/components/ui/button";
import { Checkbox } from "@spa/components/ui/checkbox";

interface Item {
  id?: number;
  name: string;
  title?: string; // Alternative field name
  quantity?: number;
  unit?: string;
  specifications?: string;
  checked?: boolean;
  pivot?: {
    quantity?: number;
    specifications?: string;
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

  const allChecked = equipment.every(item => item.checked);
  const checkedCount = equipment.filter(item => item.checked).length;

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-foreground mb-3">Checklist Alat & Bahan</h2>
        <p className="text-muted-foreground">
          Pastikan semua alat dan bahan tersedia sebelum memulai praktikum
        </p>
        <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-secondary rounded-full">
          <span className="text-sm font-medium">
            {checkedCount} dari {equipment.length} item
          </span>
        </div>
      </div>

      <div className="bg-card rounded-lg shadow-card p-6">
        <ul className="space-y-3">
          {equipment.map((item) => (
            <li
              key={item.id}
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors"
            >
              <Checkbox
                id={`item-${item.id}`}
                checked={item.checked}
                onCheckedChange={() => toggleItem(item.id!)}
                className="h-5 w-5"
              />
              <div className="flex-1">
                <label
                  htmlFor={`item-${item.id}`}
                  className={`cursor-pointer select-none block ${
                    item.checked ? "line-through text-muted-foreground" : "text-card-foreground font-medium"
                  }`}
                >
                  {item.name}
                </label>
                {item.specifications && (
                  <p className={`text-xs mt-1 ${
                    item.checked ? "line-through text-muted-foreground" : "text-muted-foreground"
                  }`}>
                    Spesifikasi: {item.specifications}
                  </p>
                )}
              </div>
              <span className="text-sm text-muted-foreground font-medium whitespace-nowrap">
                {item.quantity} {item.unit || 'unit'}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex justify-center pt-4">
        <Button
          onClick={onContinue}
          disabled={!allChecked}
          size="lg"
          className="min-w-[200px]"
        >
          {allChecked ? "Lanjutkan ke Logbook" : `Centang Semua Item (${checkedCount}/${equipment.length})`}
        </Button>
      </div>
    </div>
  );
};

export default EquipmentChecklist;
