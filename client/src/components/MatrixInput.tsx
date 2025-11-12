import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface MatrixInputProps {
  rows: number;
  cols: number;
  values: number[][];
  onChange: (values: number[][]) => void;
  label?: string;
}

export default function MatrixInput({ rows, cols, values, onChange, label }: MatrixInputProps) {
  const handleCellChange = (row: number, col: number, value: string) => {
    const newValues = values.map((r, i) =>
      i === row ? r.map((c, j) => (j === col ? parseFloat(value) || 0 : c)) : r
    );
    onChange(newValues);
  };

  return (
    <div className="space-y-3">
      {label && (
        <Label className="text-sm font-semibold">{label}</Label>
      )}
      <div
        className="grid gap-2"
        style={{
          gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
        }}
      >
        {Array.from({ length: rows }).map((_, rowIndex) =>
          Array.from({ length: cols }).map((_, colIndex) => (
            <Input
              key={`${rowIndex}-${colIndex}`}
              type="number"
              value={values[rowIndex]?.[colIndex] ?? 0}
              onChange={(e) => handleCellChange(rowIndex, colIndex, e.target.value)}
              className="text-center font-mono text-base h-12 w-full"
              data-testid={`input-matrix-${rowIndex}-${colIndex}`}
            />
          ))
        )}
      </div>
    </div>
  );
}
