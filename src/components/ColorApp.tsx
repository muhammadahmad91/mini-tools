"use client";

import { useState } from "react";

export default function ColorApp() {
  const [color, setColor] = useState("#000000");

  const generate = () => {
    const hex = "#" + Math.floor(Math.random() * 16777215).toString(16);
    setColor(hex);
  };

  return (
    <div
      className="h-screen flex flex-col items-center justify-center text-white"
      style={{ backgroundColor: color }}
    >
      <h1 className="text-3xl font-bold">{color}</h1>

      <button
        onClick={generate}
        className="mt-4 px-4 py-2 bg-white text-black rounded"
      >
        Generate
      </button>
    </div>
  );
}