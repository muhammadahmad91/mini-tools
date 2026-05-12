"use client";

import { useState } from "react";

const quotes = [
  "Code is life.",
  "Keep it simple.",
  "Think before coding.",
  "Debug like a pro."
];

export default function QuoteApp() {
  const [quote, setQuote] = useState(quotes[0]);

  const newQuote = () => {
    setQuote(quotes[Math.floor(Math.random() * quotes.length)]);
  };

  return (
    <div className="h-screen flex flex-col items-center justify-center">
      <h1 className="text-xl">{quote}</h1>

      <button
        onClick={newQuote}
        className="mt-4 px-4 py-2 bg-black text-white"
      >
        New Quote
      </button>
    </div>
  );
}