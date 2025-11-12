import MatrixDisplay from "../MatrixDisplay";

export default function MatrixDisplayExample() {
  const sampleMatrix = [
    [12, 15, 18],
    [21, 24, 27],
    [30, 33, 36],
  ];

  return (
    <div className="p-6 space-y-4">
      <MatrixDisplay matrix={sampleMatrix} label="Resultado" highlight />
    </div>
  );
}
