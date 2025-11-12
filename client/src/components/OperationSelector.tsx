import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, Minus, X, Hash, FlipHorizontal } from "lucide-react";

export type Operation = "add" | "subtract" | "multiply" | "scalar" | "determinant" | "transpose";

interface OperationSelectorProps {
  selected: Operation;
  onChange: (operation: Operation) => void;
}

export default function OperationSelector({ selected, onChange }: OperationSelectorProps) {
  const operations: { value: Operation; label: string; icon: React.ReactNode }[] = [
    { value: "add", label: "Suma", icon: <Plus className="w-4 h-4" /> },
    { value: "subtract", label: "Resta", icon: <Minus className="w-4 h-4" /> },
    { value: "multiply", label: "Multiplicar", icon: <X className="w-4 h-4" /> },
    { value: "scalar", label: "Escalar", icon: <Hash className="w-4 h-4" /> },
    { value: "determinant", label: "Determinante", icon: <Hash className="w-4 h-4" /> },
    { value: "transpose", label: "Transpuesta", icon: <FlipHorizontal className="w-4 h-4" /> },
  ];

  return (
    <Tabs value={selected} onValueChange={(val) => onChange(val as Operation)}>
      <TabsList className="grid w-full grid-cols-3 lg:grid-cols-6">
        {operations.map((op) => (
          <TabsTrigger
            key={op.value}
            value={op.value}
            className="flex items-center gap-2"
            data-testid={`button-operation-${op.value}`}
          >
            {op.icon}
            <span className="hidden sm:inline">{op.label}</span>
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}
