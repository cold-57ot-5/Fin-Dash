import { useEffect, useMemo, useRef, useState } from "react";
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, PointElement, LineElement } from "chart.js";
import { Pie, Line } from "react-chartjs-2";
import confetti from "canvas-confetti";
import { useBinancePrices } from "@/hooks/useBinancePrices";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Coins, Plus, Trash2 } from "lucide-react";

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, PointElement, LineElement);

type Asset = { symbol: string; allocation: number };

const initialAssets: Asset[] = [
  { symbol: "BTCUSDT", allocation: 50 },
  { symbol: "ETHUSDT", allocation: 30 },
  { symbol: "SOLUSDT", allocation: 20 },
];

export default function PortfolioSimulator() {
  const [assets, setAssets] = useState<Asset[]>(initialAssets);
  const [portfolioSize, setPortfolioSize] = useState<number>(10000);
  const [symbolInput, setSymbolInput] = useState<string>("BTCUSDT");
  const [volatility, setVolatility] = useState<number>(2); // % for simulation
  const prices = useBinancePrices(assets.map((a) => a.symbol));
  const [prevValue, setPrevValue] = useState<number>(0);
  const confettiRef = useRef<number>(0);
  const [simSeries, setSimSeries] = useState<number[] | null>(null);

  const totalValue = useMemo(() => {
    // Use allocations and portfolioSize to compute value
    return assets.reduce((sum, a) => {
      const portion = (a.allocation / 100) * portfolioSize;
      return sum + portion;
    }, 0);
  }, [assets, portfolioSize]);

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
    const colors = [
      "rgba(167, 139, 250, 0.9)", // purple
      "rgba(251, 113, 133, 0.9)", // pink
      "rgba(52, 211, 153, 0.9)",  // green
      "rgba(96, 165, 250, 0.9)",  // blue
      "rgba(251, 191, 36, 0.9)",  // yellow
      "rgba(248, 113, 113, 0.9)", // red
    ];
    
    return {
      labels: assets.map((a) => a.symbol.replace("USDT", "")),
      datasets: [
        {
          data: assets.map((a) => a.allocation),
          backgroundColor: assets.map((_, idx) => colors[idx % colors.length]),
          borderColor: "#ffffff",
          borderWidth: 2,
        },
      ],
    };
  }, [assets]);

  const pieOptions = useMemo(() => ({
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          color: 'hsl(var(--foreground))',
          padding: 15,
          font: {
            size: 12,
          },
        },
      },
      tooltip: {
        callbacks: {
          label: (context: any) => {
            const label = context.label || '';
            const value = context.parsed || 0;
            return `${label}: ${value}%`;
          },
        },
      },
    },
  }), []);

  const lineData = useMemo(() => {
    if (simSeries) {
      const labels = simSeries.map((_, i) => `${i}h`);
      return {
        labels,
        datasets: [
          {
            label: "Portfolio Value",
            data: simSeries,
            borderColor: "hsl(var(--primary))",
            backgroundColor: "hsl(var(--primary) / 0.25)",
            fill: true,
            tension: 0.35,
          },
        ],
      };
    }

    // Fallback: simple mock with current totalValue as base
    const points = Array.from({ length: 24 }, (_, i) => i);
    const base = totalValue || portfolioSize;
    const series = points.map((i) => base + Math.sin(i / 3) * (base * 0.01) + i * (base * 0.002));
    return {
      labels: points.map((i) => `${i}h`),
      datasets: [
        {
          label: "Portfolio Value",
          data: series,
          borderColor: "hsl(var(--primary))",
          backgroundColor: "hsl(var(--primary) / 0.25)",
          fill: true,
          tension: 0.35,
        },
      ],
    };
  }, [simSeries, totalValue, portfolioSize]);

  // Helper actions
  const addAsset = () => {
    const sym = symbolInput.trim().toUpperCase();
    if (!sym) return;
    setAssets((a) => [...a, { symbol: sym, allocation: Math.round(100 / (a.length + 1)) }]);
    setSymbolInput("");
  };

  const removeAsset = (idx: number) => {
    setAssets((prev) => prev.filter((_, i) => i !== idx));
  };

  const normalize = () => {
    const sum = assets.reduce((s, x) => s + x.allocation, 0);
    if (sum === 0) return;
    setAssets((prev) => prev.map((x) => ({ ...x, allocation: Math.round((x.allocation / sum) * 100) })));
  };

  const runSimulation = () => {
    // Simple random-walk projection using volatility
    const hours = 24;
    const start = totalValue || portfolioSize;
    const vol = Math.max(0, Math.min(20, volatility)) / 100; // convert to fraction
    const series: number[] = [start];
    for (let i = 1; i < hours; i++) {
      const prev = series[i - 1];
      // gaussian-ish step
      const rand = (Math.random() - 0.5) * 2; // -1..1
      const step = prev * (rand * vol * 0.3 + 0.002); // small drift + volatility
      series.push(Math.max(0, prev + step));
    }
    setSimSeries(series);
    // celebrate if simulation ends higher than start
    if (series[series.length - 1] > start) {
      confetti({ particleCount: 60, spread: 60, colors: ["#a78bfa", "#fb7185", "#34d399"] });
    }
  };

  return (
    <section id="portfolio" className="glass-panel rounded-xl p-4">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg font-semibold">Interactive Portfolio</h2>
        <div className="text-sm text-muted-foreground">Total: ${totalValue.toLocaleString()}</div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="rounded-lg border border-border/60 bg-background/60 p-3">
            <label className="text-sm text-muted-foreground">Portfolio Size (USD)</label>
            <input
              type="number"
              value={portfolioSize}
              onChange={(e) => setPortfolioSize(Number(e.target.value || 0))}
              className="w-full mt-2 input"
            />
            <div className="mt-3 flex items-center gap-2">
              <input
                type="text"
                placeholder="Symbol e.g. BTCUSDT"
                value={symbolInput}
                onChange={(e) => setSymbolInput(e.target.value)}
                className="input"
              />
              <Button variant="bouncy" onClick={addAsset}>
                <Plus className="mr-2" /> Add
              </Button>
            </div>
            <div className="mt-2 flex gap-2">
              <Button variant="glass" onClick={normalize}>Normalize</Button>
              <Button variant="ghost" onClick={() => { setAssets(initialAssets); setPortfolioSize(10000); setSimSeries(null); }}>
                Reset
              </Button>
            </div>
          </div>

          {assets.map((a, idx) => (
            <div key={a.symbol + idx} className="rounded-lg border border-border/60 bg-background/60 p-3">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <input
                    className="font-medium input w-28"
                    value={a.symbol}
                    onChange={(e) =>
                      setAssets((prev) => prev.map((x, i) => (i === idx ? { ...x, symbol: e.target.value.toUpperCase() } : x)))
                    }
                  />
                  <div className="text-xs text-muted-foreground">{a.allocation}%</div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="text-xs text-muted-foreground">
                    ${((a.allocation / 100) * portfolioSize).toLocaleString()}
                    {prices[a.symbol]?.price ? ` · ${prices[a.symbol].price.toFixed(2)} USD` : ""}
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => removeAsset(idx)}>
                    <Trash2 />
                  </Button>
                </div>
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
            <Button variant="bouncy" onClick={() => { setAssets(initialAssets); setPortfolioSize(10000); setSimSeries(null); }}>
              <Coins className="mr-2" /> Reset
            </Button>
            <Button variant="glass" onClick={() => setAssets((as) => as.map((x) => ({ ...x, allocation: Math.round(100 / as.length) })))}>
              Equal Weight
            </Button>
          </div>
          <div className="rounded-lg border border-border/60 bg-background/60 p-3">
            <label className="text-sm text-muted-foreground">Simulation Volatility (%)</label>
            <Slider value={[volatility]} onValueChange={([v]) => setVolatility(v)} min={0} max={20} step={1} />
            <div className="mt-3 flex gap-2">
              <Button onClick={runSimulation} variant="hero">Run Simulation</Button>
              <Button variant="outline" onClick={() => setSimSeries(null)}>Clear</Button>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-lg border border-border/60 bg-background/60 p-3">
            <h3 className="text-sm font-medium mb-3">Allocation</h3>
            <div className="w-full h-64 flex items-center justify-center">
              <Pie data={pieData} options={pieOptions} />
            </div>
          </div>
          <div className="rounded-lg border border-border/60 bg-background/60 p-3">
            <h3 className="text-sm font-medium mb-3">Portfolio Growth</h3>
            <Line data={lineData} options={{ plugins: { legend: { display: false } }, scales: { x: { display: false }, y: { display: true } } }} />
          </div>
        </div>
      </div>
    </section>
  );
}
