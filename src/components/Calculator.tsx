"use client";

import { useState } from "react";

export default function Calculator() {
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);

  return (
    <div className="p-6 space-y-3">
      <input
        type="number"
        className="border p-2"
        onChange={(e) => setA(Number(e.target.value))}
        placeholder="First number"
      />

      <input
        type="number"
        className="border p-2"
        onChange={(e) => setB(Number(e.target.value))}
        placeholder="Second number"
      />

      <p>Sum: {a + b}</p>
      <p>Subtract: {a - b}</p>
      <p>Multiply: {a * b}</p>
      <p>Divide: {b !== 0 ? a / b : "∞"}</p>
    </div>
  );
}