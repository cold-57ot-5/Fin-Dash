
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  ChartData,
  ChartOptions,
  TooltipItem,
} from "chart.js";
import { Doughnut, Line } from "react-chartjs-2";
import confetti from "canvas-confetti";
import { useBinancePrices } from "@/hooks/useBinancePrices";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Coins, Plus, Trash2 } from "lucide-react";

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, PointElement, LineElement, Filler);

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

  const allocationChartData = useMemo<ChartData<"doughnut">>(() => {
    const colors = [
      "rgba(14, 116, 144, 0.92)",
      "rgba(16, 185, 129, 0.92)",
      "rgba(245, 158, 11, 0.92)",
      "rgba(59, 130, 246, 0.92)",
      "rgba(236, 72, 153, 0.92)",
      "rgba(239, 68, 68, 0.92)",
    ];

    return {
      labels: assets.map((a) => a.symbol.replace("USDT", "")),
      datasets: [
        {
          data: assets.map((a) => a.allocation),
          backgroundColor: assets.map((_, idx) => colors[idx % colors.length]),
          borderColor: "rgba(255,255,255,0.35)",
          borderWidth: 1,
          hoverOffset: 10,
        },
      ],
    };
  }, [assets]);

  const allocationChartOptions = useMemo<ChartOptions<"doughnut">>(() => ({
    responsive: true,
    maintainAspectRatio: false,
    cutout: "68%",
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          color: 'hsl(var(--foreground))',
          padding: 16,
          usePointStyle: true,
          pointStyle: "circle",
          font: {
            size: 12,
            weight: "600",
          },
        },
      },
      tooltip: {
        callbacks: {
          label: (context: TooltipItem<"doughnut">) => {
            const label = context.label || '';
            const value = Number(context.parsed || 0);
            const dollars = (value / 100) * portfolioSize;
            return `${label}: ${value.toFixed(1)}% ($${dollars.toLocaleString()})`;
          },
        },
      },
    },
  }), [portfolioSize]);

  const projectionStats = useMemo(() => {
    const series = simSeries ?? [];
    if (series.length < 2) {
      return { changePct: 0, maxDrawdownPct: 0, bestPointPct: 0 };
    }

    const start = series[0];
    const end = series[series.length - 1];
    let peak = start;
    let maxDrawdown = 0;
    let best = 0;

    for (const point of series) {
      if (point > peak) peak = point;
      const dd = peak > 0 ? (peak - point) / peak : 0;
      if (dd > maxDrawdown) maxDrawdown = dd;

      const gain = start > 0 ? (point - start) / start : 0;
      if (gain > best) best = gain;
    }

    return {
      changePct: start > 0 ? ((end - start) / start) * 100 : 0,
      maxDrawdownPct: maxDrawdown * 100,
      bestPointPct: best * 100,
    };
  }, [simSeries]);

  const growthChartData = useMemo<ChartData<"line">>(() => {
    const points = Array.from({ length: 24 }, (_, i) => i);
    const baseline = totalValue || portfolioSize;
    const source =
      simSeries ?? points.map((i) => baseline + Math.sin(i / 3.4) * (baseline * 0.013) + i * (baseline * 0.0017));
    const upper = source.map((v) => v * (1 + volatility / 200));
    const lower = source.map((v) => v * (1 - volatility / 200));

    return {
      labels: points.map((i) => `${i}h`),
      datasets: [
        {
          label: "Lower Range",
          data: lower,
          borderColor: "rgba(15, 23, 42, 0)",
          pointRadius: 0,
        },
        {
          label: "Expected Range",
          data: upper,
          borderColor: "rgba(15, 23, 42, 0)",
          backgroundColor: "rgba(14, 116, 144, 0.16)",
          pointRadius: 0,
          fill: "-1",
        },
        {
          label: "Portfolio Value",
          data: source,
          borderColor: "rgba(2, 132, 199, 0.98)",
          backgroundColor: "rgba(2, 132, 199, 0.18)",
          fill: true,
          tension: 0.34,
          borderWidth: 2.4,
          pointRadius: 0,
        },
      ],
    };
  }, [portfolioSize, simSeries, totalValue, volatility]);

  const growthChartOptions = useMemo<ChartOptions<"line">>(() => ({
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: "index", intersect: false },
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (ctx: TooltipItem<"line">) => `${ctx.dataset.label}: $${Number(ctx.parsed.y || 0).toLocaleString()}`,
        },
      },
    },
    scales: {
      x: {
        grid: { color: "rgba(148, 163, 184, 0.15)" },
        ticks: { maxTicksLimit: 8, color: "hsl(var(--muted-foreground))" },
      },
      y: {
        grid: { color: "rgba(148, 163, 184, 0.15)" },
        ticks: {
          color: "hsl(var(--muted-foreground))",
          callback: (value) => `$${Number(value).toLocaleString()}`,
        },
      },
    },
  }), []);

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
            <div className="relative w-full h-72">
              <Doughnut data={allocationChartData} options={allocationChartOptions} />
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                <div className="text-xs uppercase tracking-wider text-muted-foreground">Portfolio</div>
                <div className="text-xl font-semibold">${totalValue.toLocaleString()}</div>
                <div className="text-xs text-muted-foreground">{assets.length} assets</div>
              </div>
            </div>
          </div>
          <div className="rounded-lg border border-border/60 bg-background/60 p-3">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-sm font-medium">Portfolio Growth Projection</h3>
              <div className="text-xs text-muted-foreground">24h scenario band</div>
            </div>
            <div className="grid grid-cols-3 gap-2 mb-3">
              <div className="rounded-md border border-border/60 bg-background/50 p-2">
                <div className="text-[11px] text-muted-foreground">Projected Return</div>
                <div className="text-sm font-semibold">{projectionStats.changePct >= 0 ? "+" : ""}{projectionStats.changePct.toFixed(2)}%</div>
              </div>
              <div className="rounded-md border border-border/60 bg-background/50 p-2">
                <div className="text-[11px] text-muted-foreground">Max Drawdown</div>
                <div className="text-sm font-semibold">-{projectionStats.maxDrawdownPct.toFixed(2)}%</div>
              </div>
              <div className="rounded-md border border-border/60 bg-background/50 p-2">
                <div className="text-[11px] text-muted-foreground">Best Intraday</div>
                <div className="text-sm font-semibold">+{projectionStats.bestPointPct.toFixed(2)}%</div>
              </div>
            </div>
            <div className="h-64">
              <Line data={growthChartData} options={growthChartOptions} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
