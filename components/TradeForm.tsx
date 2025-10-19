// components/TradeForm.tsx
"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabase"; 
type ChecklistItem = { id: string; label: string; value: boolean };

export default function TradeForm() {
  const [symbol, setSymbol] = useState("SPY");
  const [thesis, setThesis] = useState("");
  const [timeframe, setTimeframe] = useState<"intraday"|"swing"|"position">("intraday");
  const [entry, setEntry] = useState<number>(100);
  const [stop, setStop] = useState<number>(99.6);
  const [risk, setRisk] = useState<number>(10);

  const [items, setItems] = useState<ChecklistItem[]>([
    { id: "vwap", label: "Above VWAP", value: false },
    { id: "orh", label: "Broke Opening Range High", value: false },
    { id: "vol", label: "Volume ≥ 1.5× baseline", value: false },
  ]);

  const perUnit = Math.max(Math.abs(entry - stop), 0.0001);
  const size = Math.floor(risk / perUnit);
  const oneRTarget = entry + (entry > stop ? perUnit : -perUnit);

  const toggle = (id: string) =>
    setItems(prev => prev.map(i => i.id === id ? { ...i, value: !i.value } : i));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      symbol, thesis, timeframe, entry, stop, risk, size, oneRTarget,
      checklist: items,
      createdAt: new Date().toISOString()
    };
    // For now, just log it. Later, POST to /api/trades
    const { error } = await supabase.from("trades").insert({
  user_id: null, // add auth later
  symbol,
  timeframe,
  thesis,
  entry_price: entry,
  stop_price: stop,
  dollar_risk: risk,
  size,
  one_r_target: oneRTarget,
  checklist: items
});
if (error) {
  alert("Save failed: " + error.message);
} else {
  alert("Saved to database!");
}
  };

  return (
    <form onSubmit={handleSubmit} style={{ border: "1px solid #ddd", padding: 16, borderRadius: 8 }}>
      <h3>Trade Thesis & Checklist</h3>
      <label>Symbol&nbsp;
        <input value={symbol} onChange={e=>setSymbol(e.target.value.toUpperCase())} />
      </label>
      <br />
      <label>Timeframe&nbsp;
        <select value={timeframe} onChange={e=>setTimeframe(e.target.value as any)}>
          <option value="intraday">intraday</option>
          <option value="swing">swing</option>
          <option value="position">position</option>
        </select>
      </label>
      <br />
      <label>Thesis<br/>
        <textarea value={thesis} onChange={e=>setThesis(e.target.value)} rows={3} style={{ width: "100%" }} />
      </label>

      <hr />
      <label>Entry&nbsp;
        <input type="number" value={entry} onChange={e=>setEntry(+e.target.value)} />
      </label>
      <label style={{ marginLeft: 8 }}>Stop&nbsp;
        <input type="number" value={stop} onChange={e=>setStop(+e.target.value)} />
      </label>
      <label style={{ marginLeft: 8 }}>$ Risk&nbsp;
        <input type="number" value={risk} onChange={e=>setRisk(+e.target.value)} />
      </label>

      <p>Size: <b>{size}</b> | +1R target: <b>{oneRTarget.toFixed(2)}</b></p>

      <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
        {items.map(i => (
          <label key={i.id} style={{
            border: "1px solid #ccc", padding: 8, borderRadius: 6, cursor: "pointer"
          }}>
            <input type="checkbox" checked={i.value} onChange={()=>toggle(i.id)} /> {i.label}
          </label>
        ))}
      </div>

      <button type="submit" style={{ marginTop: 12 }}>Save Plan</button>
    </form>
  );
}
