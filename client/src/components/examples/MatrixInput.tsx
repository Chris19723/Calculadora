import { useState } from "react";
import MatrixInput from "../MatrixInput";

export default function MatrixInputExample() {
  const [values, setValues] = useState([
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
  ]);

  return (
    <div className="p-6">
      <MatrixInput
        rows={3}
        cols={3}
        values={values}
        onChange={setValues}
        label="Matriz A"
      />
    </div>
  );
}
