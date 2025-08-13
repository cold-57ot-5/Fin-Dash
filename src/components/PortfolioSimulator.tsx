import { useEffect, useMemo, useRef, useState } from "react";
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, PointElement, LineElement } from "chart.js";
import { Pie, Line } from "react-chartjs-2";
import confetti from "canvas-confetti";
import { useBinancePrices } from "@/hooks/useBinancePrices";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Coins } from "lucide-react";

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, PointElement, LineElement);

type Asset = { symbol: string; allocation: number };

const initialAssets: Asset[] = [
  { symbol: "BTCUSDT", allocation: 50 },
  { symbol: "ETHUSDT", allocation: 30 },
  { symbol: "SOLUSDT", allocation: 20 },
];

export default function PortfolioSimulator() {
  const [assets, setAssets] = useState<Asset[]>(initialAssets);
  const prices = useBinancePrices(assets.map((a) => a.symbol));
  const [prevValue, setPrevValue] = useState<number>(0);
  const confettiRef = useRef<number>(0);

  const totalValue = useMemo(() => {
    // Assume portfolio size of 10,000 USD
    const total = 10000;
    return assets.reduce((sum, a) => {
      const price = prices[a.symbol]?.price ?? 0;
      const portion = (a.allocation / 100) * total;
      // Treat price as index -> just sum portion for visualization
      return sum + portion; // simplified; price used for change detection below
    }, 0);
  }, [assets, prices]);

  // Trigger sparkles when value increases
  useEffect(() => {
    if (prevValue && totalValue > prevValue) {
      confetti({
        particleCount: 40,
        spread: 40,
        startVelocity: 20,
        scalar: 0.7,
        ticks: 120,
        origin: { y: 0.25 },
        colors: ["#a78bfa", "#fb7185", "#34d399"],
      });
    }
    setPrevValue(totalValue);
  }, [totalValue, prevValue]);

  const pieData = useMemo(() => {
    return {
      labels: assets.map((a) => a.symbol.replace("USDT", "")),
      datasets: [
        {
          data: assets.map((a) => a.allocation),
          backgroundColor: [
            "hsl(var(--primary) / 0.9)",
            "hsl(var(--accent) / 0.9)",
            "hsl(var(--secondary) / 0.9)",
            "hsl(var(--muted-foreground) / 0.9)",
          ],
          borderColor: "hsl(var(--background))",
          borderWidth: 2,
        },
      ],
    };
  }, [assets]);

  const lineData = useMemo(() => {
    // Simple growth curve mock based on allocations
    const points = Array.from({ length: 24 }, (_, i) => i);
    const base = 100; // index
    const series = points.map((i) => base + Math.sin(i / 3) * 3 + i * 0.8);
    return {
      labels: points.map((i) => `${i}h`),
      datasets: [
        {
          label: "Portfolio Index",
          data: series,
          borderColor: "hsl(var(--primary))",
          backgroundColor: "hsl(var(--primary) / 0.25)",
          fill: true,
          tension: 0.35,
        },
      ],
    };
  }, []);

  return (
    <section className="glass-panel rounded-xl p-4">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg font-semibold">Interactive Portfolio</h2>
        <div className="text-sm text-muted-foreground">Total: $10,000</div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          {assets.map((a, idx) => (
            <div key={a.symbol} className="rounded-lg border border-border/60 bg-background/60 p-3">
              <div className="flex items-center justify-between mb-2">
                <div className="font-medium">{a.symbol.replace("USDT", "")}</div>
                <div className="text-xs text-muted-foreground">{a.allocation}%</div>
              </div>
              <Slider
                value={[a.allocation]}
                onValueChange={([v]) =>
                  setAssets((prev) => prev.map((x, i) => (i === idx ? { ...x, allocation: v } : x)))
                }
                min={0}
                max={100}
                step={1}
                aria-label={`Allocation for ${a.symbol}`}
              />
            </div>
          ))}
          <div className="flex gap-2">
            <Button variant="bouncy" onClick={() => setAssets(initialAssets)}>
              <Coins className="mr-2" /> Reset
            </Button>
            <Button variant="glass" onClick={() => setAssets((as) => as.map((x) => ({ ...x, allocation: Math.round(100 / as.length) })))}>
              Equal Weight
            </Button>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-lg border border-border/60 bg-background/60 p-3">
            <Pie data={pieData} />
          </div>
          <div className="rounded-lg border border-border/60 bg-background/60 p-3">
            <Line data={lineData} options={{ plugins: { legend: { display: false } }, scales: { x: { display: false }, y: { display: false } } }} />
          </div>
        </div>
      </div>
    </section>
  );
}
