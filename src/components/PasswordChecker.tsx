"use client";

import { useState } from "react";

export default function PasswordChecker() {
  const [pass, setPass] = useState("");

  const strength =
    pass.length > 8
      ? "Strong 🔥"
      : pass.length > 4
      ? "Medium ⚠️"
      : "Weak ❌";

  return (
    <div className="p-6">
      <input
        type="password"
        className="border p-2"
        onChange={(e) => setPass(e.target.value)}
      />

      <p className="mt-2">Strength: {strength}</p>
    </div>
  );
}