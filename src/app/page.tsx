"use client";

import { useState } from "react";

import ColorApp from "@/components/ColorApp";
import WordCounter from "@/components/WordCounter";
import PasswordChecker from "@/components/PasswordChecker";
import QuoteApp from "@/components/QuoteApp";
import ToastApp from "@/components/ToastApp";
import Calculator from "@/components/Calculator";

export default function Page() {
  const [tool, setTool] = useState("color");

  const renderTool = () => {
    switch (tool) {
      case "color":
        return <ColorApp />;
      case "word":
        return <WordCounter />;
      case "password":
        return <PasswordChecker />;
      case "quote":
        return <QuoteApp />;
      case "toast":
        return <ToastApp />;
      case "calculator":
        return <Calculator />;
      default:
        return <ColorApp />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-blue-900 to-blue-950 text-white flex">
      
      {/* SIDEBAR */}
      <div className="w-56 p-4 border-r border-white/10 backdrop-blur-xl bg-white/5">
        <h1 className="text-xl font-bold mb-6">⚡ Tools</h1>

        <div className="flex flex-col gap-2">
          <button onClick={() => setTool("color")} className="text-left px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition">
            🎨 Color
          </button>

          <button onClick={() => setTool("word")} className="text-left px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition">
            📝 Word
          </button>

          <button onClick={() => setTool("password")} className="text-left px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition">
            🔐 Password
          </button>

          <button onClick={() => setTool("quote")} className="text-left px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition">
            💬 Quote
          </button>

          <button onClick={() => setTool("toast")} className="text-left px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition">
            🔔 Toast
          </button>

          <button onClick={() => setTool("calculator")} className="text-left px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition">
            🧮 Calculator
          </button>
        </div>
      </div>

      {/* MAIN AREA */}
      <div className="flex-1 p-6 flex items-center justify-center">
        
        <div className="w-full max-w-4xl bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xl shadow-2xl">
          {renderTool()}
        </div>

      </div>
    </div>
  );
}