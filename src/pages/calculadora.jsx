import { useState } from "react";

export default function Calculadora() {
  const [num1, setNum1] = useState("")
  const [num2, setNum2] = useState("")
  const [result, setResult] = useState(null)

  const resultadoSoma = () => {
    const soma = Number(num1) + Number(num2)
    setResult(soma);
  }

  return (
    <div className="container mt-5" style={{ maxWidth: "500px" }}>
      <h1 className="text-center mb-4">Calculadora</h1>

      <input
        type="number"
        className="me-2"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
      />
      <input
        type="number"
        className="me-2"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
      />
      <button onClick={resultadoSoma}>Somar</button>

      <div className="mt-3">
        Resultados: {result !== null ? result : ""}
      </div>
    </div>
  )
}
