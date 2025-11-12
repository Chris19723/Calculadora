import { Card } from "@/components/ui/card";

interface MatrixDisplayProps {
  matrix: number[][];
  label?: string;
  highlight?: boolean;
}

export default function MatrixDisplay({ matrix, label, highlight = false }: MatrixDisplayProps) {
  const rows = matrix.length;
  const cols = matrix[0]?.length || 0;

  return (
    <div className="space-y-2">
      {label && (
        <p className="text-sm font-semibold text-foreground">{label}</p>
      )}
      <Card className={`p-4 ${highlight ? "border-primary" : ""}`}>
        <div
          className="grid gap-2"
          style={{
            gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
          }}
        >
          {matrix.map((row, rowIndex) =>
            row.map((value, colIndex) => (
              <div
                key={`${rowIndex}-${colIndex}`}
                className="flex items-center justify-center h-12 bg-muted rounded-md font-mono text-base"
                data-testid={`display-matrix-${rowIndex}-${colIndex}`}
              >
                {value.toFixed(2)}
              </div>
            ))
          )}
        </div>
      </Card>
    </div>
  );
}
