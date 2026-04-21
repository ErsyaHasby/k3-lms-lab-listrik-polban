import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@spa/components/ui/button";
import { Checkbox } from "@spa/components/ui/checkbox";
import { safetyChecklistApi } from "@spa/lib/api";
import { ShieldCheck } from "lucide-react";

interface SafetyChecklistProps {
  onContinue: () => void;
}

interface ChecklistItem {
  id: number;
  name: string;
  order: number;
  checked: boolean;
}

const SafetyChecklist = ({ onContinue }: SafetyChecklistProps) => {
  const [items, setItems] = useState<ChecklistItem[]>([]);

  const { isLoading } = useQuery({
    queryKey: ['safety-checklist'],
    queryFn: safetyChecklistApi.getItems,
    onSuccess: (data: { success: boolean; data: Omit<ChecklistItem, 'checked'>[] }) => {
      setItems(data.data.map(item => ({ ...item, checked: false })));
    },
  });

  const toggleItem = (id: number) => {
    setItems(prev =>
      prev.map(item => item.id === id ? { ...item, checked: !item.checked } : item)
    );
  };

  const checkedCount = items.filter(item => item.checked).length;
  const allChecked = items.length > 0 && checkedCount === items.length;

  if (isLoading) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">Memuat checklist APD...</p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground mb-4">Belum ada item checklist keselamatan</p>
        <Button onClick={onContinue}>Lanjutkan</Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <div className="flex justify-center mb-4">
          <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center">
            <ShieldCheck className="w-10 h-10 text-primary" />
          </div>
        </div>
        <h2 className="text-3xl font-bold text-foreground mb-3">Checklist APD</h2>
        <p className="text-muted-foreground">
          Pastikan semua Alat Pelindung Diri sudah dikenakan sebelum memulai praktikum
        </p>
        <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-secondary rounded-full">
          <span className="text-sm font-medium">
            {checkedCount} dari {items.length} item
          </span>
        </div>
      </div>

      <div className="bg-card rounded-lg shadow-card p-6">
        <ul className="space-y-3">
          {items.map(item => (
            <li
              key={item.id}
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
              onClick={() => toggleItem(item.id)}
            >
              <Checkbox
                id={`safety-${item.id}`}
                checked={item.checked}
                onCheckedChange={() => toggleItem(item.id)}
                className="h-5 w-5"
              />
              <label
                htmlFor={`safety-${item.id}`}
                className={`flex-1 cursor-pointer select-none font-medium ${
                  item.checked ? "line-through text-muted-foreground" : "text-card-foreground"
                }`}
              >
                {item.name}
              </label>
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
          {allChecked
            ? "Lanjutkan ke Alat & Bahan"
            : `Centang Semua APD (${checkedCount}/${items.length})`}
        </Button>
      </div>
    </div>
  );
};

export default SafetyChecklist;
