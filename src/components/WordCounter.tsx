"use client";

import { useState } from "react";

export default function WordCounter() {
  const [text, setText] = useState("");

  const words = text.trim().split(/\s+/).filter(Boolean).length;

  return (
    <div className="p-6">
      <textarea
        className="w-full h-40 border p-2"
        onChange={(e) => setText(e.target.value)}
      />

      <p>Words: {words}</p>
      <p>Characters: {text.length}</p>
    </div>
  );
}