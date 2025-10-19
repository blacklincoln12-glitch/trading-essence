// app/page.tsx
import RiskSizer from "@/components/RiskSizer";
import TradeForm from "@/components/TradeForm";

export default function Home() {
  return (
    <main style={{ maxWidth: 900, margin: "40px auto", padding: 16 }}>
      <h1>Trading Essence — v0</h1>
      <p>Thesis → Risk/Sizing → Checklist → Journal → Expectancy.</p>

      <section style={{ marginTop: 24 }}>
        <h2>Trade Planner</h2>
        <TradeForm />
      </section>

      <section style={{ marginTop: 24 }}>
        <h2>Quick Risk & Sizing</h2>
        <RiskSizer />
      </section>
    </main>
  );
}
