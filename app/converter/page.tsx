
"use client";

import { useState } from "react";

export default function Converter() {
  const [sqm, setSqm] = useState("");
  const sqf = sqm ? (parseFloat(sqm) * 10.7639).toFixed(2) : "";

  return (
    <main className="min-h-screen p-10 bg-black text-white">
      <h1 className="text-4xl font-bold mb-6">Area Converter</h1>

      <input
        type="number"
        placeholder="Square Meter"
        value={sqm}
        onChange={(e) => setSqm(e.target.value)}
        className="p-3 rounded text-black"
      />

      <div className="mt-6 text-2xl">
        Square Feet: {sqf}
      </div>
    </main>
  );
}
