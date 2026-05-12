"use client";

import { useState } from "react";

export default function ToastApp() {
  const [show, setShow] = useState(false);

  const trigger = () => {
    setShow(true);
    setTimeout(() => setShow(false), 2000);
  };

  return (
    <div className="p-6">
      <button
        onClick={trigger}
        className="px-4 py-2 bg-green-500 text-white"
      >
        Show Toast
      </button>

      {show && (
        <div className="fixed bottom-5 right-5 bg-black text-white p-3 rounded">
          Success ✔️
        </div>
      )}
    </div>
  );
}