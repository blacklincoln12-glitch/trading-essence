// app/stats/page.tsx
import { supabase } from "@/lib/supabase";

export default async function StatsPage() {
  const { data, error } = await supabase
    .from("trades")
    .select("id, symbol, timeframe, entry_price, stop_price, dollar_risk, size, created_at")
    .order("created_at", { ascending: false });

  if (error) {
    return <main><h1>Stats</h1><p>Error: {error.message}</p></main>;
  }

  return (
    <main style={{ maxWidth: 900, margin: "40px auto", padding: 16 }}>
      <h1>Stats (raw)</h1>
      <p>Wire real expectancy once you start closing trades.</p>
      <ul>
        {data?.map(t => (
          <li key={t.id}>
            [{new Date(t.created_at).toLocaleString()}] {t.symbol} {t.timeframe} — entry {t.entry_price}, stop {t.stop_price}, $risk {t.dollar_risk}, size {t.size}
          </li>
        ))}
      </ul>
    </main>
  );
}
