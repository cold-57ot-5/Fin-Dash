import { useEffect, useRef, useState } from "react";

export type MiniTicker = {
  s: string; // symbol
  c: string; // close price as string
  P?: string; // percent change
  v?: string; // volume
};

export type Price = {
  symbol: string;
  price: number;
  changePercent?: number;
  volume?: number;
};

// Normalize symbol to Binance format (e.g., BTCUSDT)
const toBinanceSymbol = (s: string) => s.replace("/", "").toUpperCase();

export function useBinancePrices(symbols: string[]) {
  const [prices, setPrices] = useState<Record<string, Price>>({});
  const wsRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    if (!symbols.length) return;
    const streams = symbols
      .map((s) => `${toBinanceSymbol(s).toLowerCase()}@miniTicker`)
      .join("/");
    const url = `wss://stream.binance.com:9443/stream?streams=${streams}`;

    const ws = new WebSocket(url);
    wsRef.current = ws;

    ws.onmessage = (ev) => {
      try {
        const data = JSON.parse(ev.data);
        const p: MiniTicker | undefined = data?.data;
        if (!p?.s || !p?.c) return;
        setPrices((prev) => ({
          ...prev,
          [p.s]: {
            symbol: p.s,
            price: parseFloat(p.c),
            changePercent: p.P ? parseFloat(p.P) : prev[p.s]?.changePercent,
            volume: p.v ? parseFloat(p.v) : prev[p.s]?.volume,
          },
        }));
      } catch (e) {
        console.error("Failed to parse Binance WS message", e);
      }
    };

    ws.onerror = (e) => console.error("Binance WS error", e);

    return () => {
      ws.close();
    };
  }, [symbols.join(",")]);

  return prices;
}
