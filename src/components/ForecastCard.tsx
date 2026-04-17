import { useMemo, useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler,
  ChartData,
  ChartOptions,
  TooltipItem,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { Slider } from "@/components/ui/slider";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend, Filler);

export default function ForecastCard() {
  const [growth, setGrowth] = useState(10);
  const [vol, setVol] = useState(18);
  const [horizon, setHorizon] = useState(24);
  const [initialCapital, setInitialCapital] = useState(10000);

  const { chartData, expectedValue, downsideValue, upsideValue, var95 } = useMemo(() => {
    const months = Array.from({ length: horizon + 1 }, (_, i) => i);
    const monthlyDrift = growth / 100 / 12;
    const monthlyVol = vol / 100 / Math.sqrt(12);

    const medianPath: number[] = [];
    const p90Path: number[] = [];
    const p10Path: number[] = [];

    months.forEach((m) => {
      const driftComponent = (monthlyDrift - 0.5 * monthlyVol * monthlyVol) * m;
      const sigmaT = monthlyVol * Math.sqrt(m);
      const median = initialCapital * Math.exp(driftComponent);
      const p90 = median * Math.exp(1.2816 * sigmaT);
      const p10 = median * Math.exp(-1.2816 * sigmaT);
      medianPath.push(median);
      p90Path.push(p90);
      p10Path.push(p10);
    });

    const data: ChartData<"line"> = {
      labels: months.map((m) => `${m}m`),
      datasets: [
        {
          label: "10th Percentile",
          data: p10Path,
          borderColor: "rgba(15, 23, 42, 0)",
          pointRadius: 0,
        },
        {
          label: "Confidence Range (10-90)",
          data: p90Path,
          borderColor: "rgba(15, 23, 42, 0)",
          backgroundColor: "rgba(14, 116, 144, 0.17)",
          fill: "-1",
          pointRadius: 0,
        },
        {
          label: "Expected Path",
          data: medianPath,
          borderColor: "rgba(2, 132, 199, 1)",
          backgroundColor: "rgba(2, 132, 199, 0.16)",
          borderWidth: 2.4,
          tension: 0.33,
          pointRadius: 0,
          fill: true,
        },
      ],
    };

    const endExpected = medianPath[medianPath.length - 1] ?? initialCapital;
    const endDownside = p10Path[p10Path.length - 1] ?? initialCapital;
    const endUpside = p90Path[p90Path.length - 1] ?? initialCapital;
    const lossAt95 = Math.max(0, initialCapital - endDownside);

    return {
      chartData: data,
      expectedValue: endExpected,
      downsideValue: endDownside,
      upsideValue: endUpside,
      var95: lossAt95,
    };
  }, [growth, horizon, initialCapital, vol]);

  const chartOptions = useMemo<ChartOptions<"line">>(() => ({
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: "index", intersect: false },
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          usePointStyle: true,
          boxWidth: 8,
          color: "hsl(var(--foreground))",
        },
      },
      tooltip: {
        callbacks: {
          label: (ctx: TooltipItem<"line">) => `${ctx.dataset.label}: $${Number(ctx.parsed.y || 0).toLocaleString()}`,
        },
      },
    },
    scales: {
      x: {
        grid: { color: "rgba(148, 163, 184, 0.14)" },
        ticks: { maxTicksLimit: 8, color: "hsl(var(--muted-foreground))" },
      },
      y: {
        grid: { color: "rgba(148, 163, 184, 0.14)" },
        ticks: {
          color: "hsl(var(--muted-foreground))",
          callback: (value) => `$${Number(value).toLocaleString()}`,
        },
      },
    },
  }), []);

  const expectedReturnPct = ((expectedValue - initialCapital) / Math.max(1, initialCapital)) * 100;

  return (
    <section className="glass-panel rounded-xl p-4">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-lg font-semibold">Forecasting Tools</h2>
        <div className="text-xs text-muted-foreground">Probabilistic outlook model</div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-4">
        <div className="rounded-md border border-border/60 bg-background/60 p-2">
          <div className="text-[11px] text-muted-foreground">Expected End Value</div>
          <div className="text-sm font-semibold">${expectedValue.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
        </div>
        <div className="rounded-md border border-border/60 bg-background/60 p-2">
          <div className="text-[11px] text-muted-foreground">Expected Return</div>
          <div className="text-sm font-semibold">{expectedReturnPct >= 0 ? "+" : ""}{expectedReturnPct.toFixed(2)}%</div>
        </div>
        <div className="rounded-md border border-border/60 bg-background/60 p-2">
          <div className="text-[11px] text-muted-foreground">10th Percentile</div>
          <div className="text-sm font-semibold">${downsideValue.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
        </div>
        <div className="rounded-md border border-border/60 bg-background/60 p-2">
          <div className="text-[11px] text-muted-foreground">Potential Upside</div>
          <div className="text-sm font-semibold">${upsideValue.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2 rounded-lg border border-border/60 bg-background/60 p-3">
          <div className="h-72">
            <Line data={chartData} options={chartOptions} />
          </div>
        </div>
        <div className="space-y-6">
          <div>
            <div className="flex items-center justify-between mb-2 text-sm"><span>Initial Capital</span><span>${initialCapital.toLocaleString()}</span></div>
            <Slider value={[initialCapital]} onValueChange={([v]) => setInitialCapital(v)} min={1000} max={100000} step={500} aria-label="Initial capital slider" />
          </div>
          <div>
            <div className="flex items-center justify-between mb-2 text-sm"><span>Growth</span><span>{growth}%</span></div>
            <Slider value={[growth]} onValueChange={([v]) => setGrowth(v)} min={-10} max={25} step={1} aria-label="Growth slider" />
          </div>
          <div>
            <div className="flex items-center justify-between mb-2 text-sm"><span>Volatility</span><span>{vol}%</span></div>
            <Slider value={[vol]} onValueChange={([v]) => setVol(v)} min={5} max={40} step={1} aria-label="Volatility slider" />
          </div>
          <div>
            <div className="flex items-center justify-between mb-2 text-sm"><span>Horizon</span><span>{horizon} months</span></div>
            <Slider value={[horizon]} onValueChange={([v]) => setHorizon(v)} min={6} max={60} step={1} aria-label="Horizon slider" />
          </div>
          <div className="rounded-md border border-border/60 bg-background/60 p-2 text-sm">
            <div className="text-[11px] text-muted-foreground mb-1">95% Value-at-Risk</div>
            <div className="font-semibold">-${var95.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
