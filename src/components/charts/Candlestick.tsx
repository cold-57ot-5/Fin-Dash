import { useEffect, useRef } from "react";
import { createChart, ColorType, ISeriesApi, UTCTimestamp } from "lightweight-charts";

function fetchKlines(symbol: string) {
  const url = `https://api.binance.com/api/v3/klines?symbol=${symbol}&interval=1m&limit=200`;
  return fetch(url).then((r) => r.json());
}

export default function Candlestick({ symbol = "BTCUSDT" }: { symbol?: string }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const seriesRef = useRef<ISeriesApi<"Candlestick"> | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const getRgbFromHslVar = (cssVar: string) => {
      // Convert our HSL variable (e.g., "230 15% 12%") to an rgb() string that the chart library accepts
      const hslVal = getComputedStyle(document.documentElement)
        .getPropertyValue(cssVar)
        .trim();
      const probe = document.createElement("span");
      probe.style.color = `hsl(${hslVal})`;
      document.body.appendChild(probe);
      const rgb = getComputedStyle(probe).color; // e.g., "rgb(23, 23, 23)"
      document.body.removeChild(probe);
      return rgb;
    };

    const chart = createChart(containerRef.current, {
      layout: {
        background: { type: ColorType.Solid, color: "transparent" },
        textColor: getRgbFromHslVar("--foreground"),
      },
      grid: {
        vertLines: { color: "rgba(0,0,0,0.04)" },
        horzLines: { color: "rgba(0,0,0,0.06)" },
      },
      autoSize: true,
      rightPriceScale: { borderVisible: false },
      timeScale: { borderVisible: false },
    });
    const series = chart.addCandlestickSeries({
      upColor: "#10b981",
      downColor: "#ef4444",
      borderVisible: false,
      wickUpColor: "#10b981",
      wickDownColor: "#ef4444",
    });
    seriesRef.current = series;

    function handleResize() {
      chart.timeScale().fitContent();
    }
    window.addEventListener("resize", handleResize);

    fetchKlines(symbol)
      .then((data) => {
        const mapped = data.map((k: any) => ({
          time: Math.floor(k[0] / 1000) as UTCTimestamp,
          open: parseFloat(k[1]),
          high: parseFloat(k[2]),
          low: parseFloat(k[3]),
          close: parseFloat(k[4]),
        }));
        series.setData(mapped);
        chart.timeScale().fitContent();
      })
      .catch((e) => console.error("Failed to load klines", e));

    const ws = new WebSocket(`wss://stream.binance.com:9443/ws/${symbol.toLowerCase()}@kline_1m`);
    ws.onmessage = (ev) => {
      try {
        const msg = JSON.parse(ev.data);
        const k = msg?.k;
        if (!k) return;
        const bar = {
          time: Math.floor(k.t / 1000) as UTCTimestamp,
          open: parseFloat(k.o),
          high: parseFloat(k.h),
          low: parseFloat(k.l),
          close: parseFloat(k.c),
        };
        series.update(bar);
      } catch (e) {
        // ignore
      }
    };

    return () => {
      window.removeEventListener("resize", handleResize);
      ws.close();
      chart.remove();
    };
  }, [symbol]);

  return (
    <section className="glass-panel rounded-xl p-4">
      <h2 className="text-lg font-semibold mb-3">{symbol} Candlestick</h2>
      <div ref={containerRef} className="h-[280px] w-full" />
    </section>
  );
}
