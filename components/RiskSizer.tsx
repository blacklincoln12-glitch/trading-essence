// components/RiskSizer.tsx
"use client";
import { useState } from "react";

export default function RiskSizer() {
  const [entry, setEntry] = useState<number>(100);
  const [stop, setStop] = useState<number>(99.6);
  const [risk, setRisk] = useState<number>(10);

  const perUnit = Math.max(Math.abs(entry - stop), 0.0001);
  const size = Math.floor(risk / perUnit);
  const oneRTarget = entry + (entry > stop ? perUnit : -perUnit);

  return (
    <div style={{ border: "1px solid #ddd", padding: 16, borderRadius: 8 }}>
      <h3>Risk & Sizing</h3>
      <label>Entry&nbsp;
        <input type="number" value={entry} onChange={e=>setEntry(+e.target.value)} />
      </label>
      <br />
      <label>Stop&nbsp;
        <input type="number" value={stop} onChange={e=>setStop(+e.target.value)} />
      </label>
      <br />
      <label>$ Risk&nbsp;
        <input type="number" value={risk} onChange={e=>setRisk(+e.target.value)} />
      </label>
      <p>Position size: <b>{size}</b></p>
      <p>+1R target: <b>{oneRTarget.toFixed(2)}</b></p>
    </div>
  );
}
