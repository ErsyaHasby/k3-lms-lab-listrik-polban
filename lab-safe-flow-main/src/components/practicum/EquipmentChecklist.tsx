import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

interface Equipment {
  id: string;
  name: string;
  quantity: string;
  checked: boolean;
}

const initialEquipment: Equipment[] = [
  { id: "1", name: "Gelas Beaker 250 mL", quantity: "2 buah", checked: false },
  { id: "2", name: "Pipet Tetes", quantity: "3 buah", checked: false },
  { id: "3", name: "Erlenmeyer 500 mL", quantity: "1 buah", checked: false },
  { id: "4", name: "Buret 50 mL", quantity: "1 buah", checked: false },
  { id: "5", name: "Statif dan Klem", quantity: "1 set", checked: false },
  { id: "6", name: "Indikator PP", quantity: "1 botol", checked: false },
  { id: "7", name: "Larutan HCl 0.1 M", quantity: "100 mL", checked: false },
  { id: "8", name: "Larutan NaOH 0.1 M", quantity: "100 mL", checked: false },
  { id: "9", name: "Aquades", quantity: "500 mL", checked: false },
  { id: "10", name: "Tissue/Lap Bersih", quantity: "secukupnya", checked: false },
];

interface EquipmentChecklistProps {
  onContinue: () => void;
}

const EquipmentChecklist = ({ onContinue }: EquipmentChecklistProps) => {
  const [equipment, setEquipment] = useState<Equipment[]>(initialEquipment);

  const toggleItem = (id: string) => {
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
                id={item.id}
                checked={item.checked}
                onCheckedChange={() => toggleItem(item.id)}
                className="h-5 w-5"
              />
              <label
                htmlFor={item.id}
                className={`flex-1 cursor-pointer select-none ${
                  item.checked ? "line-through text-muted-foreground" : "text-card-foreground"
                }`}
              >
                {item.name}
              </label>
              <span className="text-sm text-muted-foreground font-medium">
                {item.quantity}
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
