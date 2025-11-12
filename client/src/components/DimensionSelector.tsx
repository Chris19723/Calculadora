import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Label } from "@/components/ui/label";

export type MatrixSize = 2 | 3 | 4;

interface DimensionSelectorProps {
  selected: MatrixSize;
  onChange: (size: MatrixSize) => void;
}

export default function DimensionSelector({ selected, onChange }: DimensionSelectorProps) {
  return (
    <div className="space-y-2">
      <Label className="text-sm font-semibold">Tamaño de Matriz</Label>
      <ToggleGroup
        type="single"
        value={selected.toString()}
        onValueChange={(val) => val && onChange(parseInt(val) as MatrixSize)}
        className="justify-start"
      >
        <ToggleGroupItem value="2" data-testid="button-size-2">
          2×2
        </ToggleGroupItem>
        <ToggleGroupItem value="3" data-testid="button-size-3">
          3×3
        </ToggleGroupItem>
        <ToggleGroupItem value="4" data-testid="button-size-4">
          4×4
        </ToggleGroupItem>
      </ToggleGroup>
    </div>
  );
}
