import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calculator } from "lucide-react";
import MatrixInput from "@/components/MatrixInput";
import MatrixDisplay from "@/components/MatrixDisplay";
import OperationSelector, { Operation } from "@/components/OperationSelector";
import DimensionSelector, { MatrixSize } from "@/components/DimensionSelector";
import {
  addMatrices,
  subtractMatrices,
  multiplyMatrices,
  scalarMultiply,
  transpose,
  determinant,
  createEmptyMatrix,
} from "@/lib/matrixOperations";

export default function Home() {
  const [size, setSize] = useState<MatrixSize>(3);
  const [operation, setOperation] = useState<Operation>("add");
  const [matrixA, setMatrixA] = useState(createEmptyMatrix(3));
  const [matrixB, setMatrixB] = useState(createEmptyMatrix(3));
  const [scalar, setScalar] = useState(2);
  const [result, setResult] = useState<number[][] | null>(null);
  const [detResult, setDetResult] = useState<number | null>(null);
  const [error, setError] = useState<string>("");

  const handleSizeChange = (newSize: MatrixSize) => {
    setSize(newSize);
    setMatrixA(createEmptyMatrix(newSize));
    setMatrixB(createEmptyMatrix(newSize));
    setResult(null);
    setDetResult(null);
    setError("");
  };

  const calculate = () => {
    setError("");
    setResult(null);
    setDetResult(null);

    try {
      switch (operation) {
        case "add":
          setResult(addMatrices(matrixA, matrixB));
          break;
        case "subtract":
          setResult(subtractMatrices(matrixA, matrixB));
          break;
        case "multiply":
          setResult(multiplyMatrices(matrixA, matrixB));
          break;
        case "scalar":
          setResult(scalarMultiply(matrixA, scalar));
          break;
        case "determinant":
          setDetResult(determinant(matrixA));
          break;
        case "transpose":
          setResult(transpose(matrixA));
          break;
      }
    } catch (err) {
      setError("Error al realizar la operación");
    }
  };

  const clearAll = () => {
    setMatrixA(createEmptyMatrix(size));
    setMatrixB(createEmptyMatrix(size));
    setResult(null);
    setDetResult(null);
    setError("");
    setScalar(2);
  };

  const needsTwoMatrices = ["add", "subtract", "multiply"].includes(operation);
  const needsScalar = operation === "scalar";

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <Calculator className="w-6 h-6 text-primary" />
            <h1 className="text-2xl font-bold">Calculadora de Matrices</h1>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <DimensionSelector selected={size} onChange={handleSizeChange} />
            <div className="flex gap-2">
              <Button
                onClick={calculate}
                size="default"
                data-testid="button-calculate"
              >
                Calcular
              </Button>
              <Button
                onClick={clearAll}
                variant="outline"
                data-testid="button-clear"
              >
                Limpiar
              </Button>
            </div>
          </div>

          <OperationSelector selected={operation} onChange={setOperation} />

          <div className="grid lg:grid-cols-5 gap-6">
            <div className="lg:col-span-3 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Entrada</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <MatrixInput
                    rows={size}
                    cols={size}
                    values={matrixA}
                    onChange={setMatrixA}
                    label="Matriz A"
                  />

                  {needsScalar && (
                    <div className="space-y-2">
                      <Label>Escalar</Label>
                      <Input
                        type="number"
                        value={scalar}
                        onChange={(e) => setScalar(parseFloat(e.target.value) || 0)}
                        className="max-w-xs"
                        data-testid="input-scalar"
                      />
                    </div>
                  )}

                  {needsTwoMatrices && (
                    <MatrixInput
                      rows={size}
                      cols={size}
                      values={matrixB}
                      onChange={setMatrixB}
                      label="Matriz B"
                    />
                  )}
                </CardContent>
              </Card>
            </div>

            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Resultado</CardTitle>
                </CardHeader>
                <CardContent>
                  {error && (
                    <p className="text-sm text-destructive" data-testid="text-error">
                      {error}
                    </p>
                  )}
                  {detResult !== null && (
                    <div className="p-4 bg-muted rounded-lg">
                      <p className="text-sm text-muted-foreground mb-1">Determinante</p>
                      <p className="text-3xl font-mono font-bold" data-testid="text-determinant">
                        {detResult.toFixed(2)}
                      </p>
                    </div>
                  )}
                  {result && (
                    <MatrixDisplay matrix={result} highlight />
                  )}
                  {!result && detResult === null && !error && (
                    <p className="text-sm text-muted-foreground">
                      Ingresa los valores y presiona Calcular
                    </p>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
