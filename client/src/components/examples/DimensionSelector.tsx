import { useState } from "react";
import DimensionSelector, { MatrixSize } from "../DimensionSelector";

export default function DimensionSelectorExample() {
  const [size, setSize] = useState<MatrixSize>(3);

  return (
    <div className="p-6">
      <DimensionSelector selected={size} onChange={setSize} />
      <p className="mt-4 text-sm text-muted-foreground">Tamaño seleccionado: {size}×{size}</p>
    </div>
  );
}
