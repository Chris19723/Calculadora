import { useState } from "react";
import OperationSelector, { Operation } from "../OperationSelector";

export default function OperationSelectorExample() {
  const [selected, setSelected] = useState<Operation>("add");

  return (
    <div className="p-6">
      <OperationSelector selected={selected} onChange={setSelected} />
      <p className="mt-4 text-sm text-muted-foreground">Operación seleccionada: {selected}</p>
    </div>
  );
}
