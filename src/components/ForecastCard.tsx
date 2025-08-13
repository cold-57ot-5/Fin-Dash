import { useMemo, useState } from "react";
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend } from "chart.js";
import { Line } from "react-chartjs-2";
import { Slider } from "@/components/ui/slider";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

export default function ForecastCard() {
  const [growth, setGrowth] = useState(8); // % annualized
  const [vol, setVol] = useState(15); // % volatility proxy

  const data = useMemo(() => {
    const months = Array.from({ length: 24 }, (_, i) => i);
    let v = 100;
    const base: number[] = [];
    const optimistic: number[] = [];
    const pessimistic: number[] = [];
    months.forEach((i) => {
      const drift = (growth / 12) / 100; // monthly drift
      v = v * (1 + drift);
      base.push(v);
      optimistic.push(v * (1 + vol / 200));
      pessimistic.push(v * (1 - vol / 200));
    });
    return {
      labels: months.map((m) => `${m}m`),
      datasets: [
        { label: "Trend", data: base, borderColor: "hsl(var(--primary))", backgroundColor: "hsl(var(--primary) / 0.25)", fill: true, tension: 0.35 },
        { label: "+ Scenario", data: optimistic, borderColor: "hsl(var(--secondary))", borderDash: [6, 6], tension: 0.35 },
        { label: "- Scenario", data: pessimistic, borderColor: "hsl(var(--accent))", borderDash: [6, 6], tension: 0.35 },
      ],
    };
  }, [growth, vol]);

  return (
    <section className="glass-panel rounded-xl p-4">
      <h2 className="text-lg font-semibold mb-3">Forecasting Tools</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2 rounded-lg border border-border/60 bg-background/60 p-3">
          <Line data={data} options={{ plugins: { legend: { position: "bottom" } }, scales: { x: { display: false } } }} />
        </div>
        <div className="space-y-6">
          <div>
            <div className="flex items-center justify-between mb-2 text-sm"><span>Growth</span><span>{growth}%</span></div>
            <Slider value={[growth]} onValueChange={([v]) => setGrowth(v)} min={-10} max={25} step={1} aria-label="Growth slider" />
          </div>
          <div>
            <div className="flex items-center justify-between mb-2 text-sm"><span>Volatility</span><span>{vol}%</span></div>
            <Slider value={[vol]} onValueChange={([v]) => setVol(v)} min={5} max={40} step={1} aria-label="Volatility slider" />
          </div>
        </div>
      </div>
    </section>
  );
}
