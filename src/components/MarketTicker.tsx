import { useMemo } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { useBinancePrices } from "@/hooks/useBinancePrices";

const defaultSymbols = ["BTCUSDT", "ETHUSDT", "SOLUSDT", "XRPUSDT", "BNBUSDT"];

export default function MarketTicker({ symbols = defaultSymbols }: { symbols?: string[] }) {
  const prices = useBinancePrices(symbols);
  const items = useMemo(() => {
    return symbols.map((s) => prices[s] ?? { symbol: s, price: NaN, changePercent: 0 });
  }, [symbols, prices]);

  return (
    <section aria-label="Realtime Market Ticker" className="glass-panel rounded-xl p-3 overflow-hidden">
      <div className="flex gap-4 animate-slide-in-right">
        <div className="flex w-full overflow-x-auto no-scrollbar gap-4">
          {items.map((it) => {
            const up = (it.changePercent ?? 0) >= 0;
            return (
              <div
                key={it.symbol}
                className="min-w-44 shrink-0 rounded-lg px-4 py-3 border border-border/60 bg-background/60 hover-scale"
                role="group"
                aria-label={`${it.symbol} ticker`}
              >
                <div className="text-xs text-muted-foreground">{it.symbol}</div>
                <div className="mt-1 text-lg font-semibold tracking-tight">
                  {Number.isFinite(it.price) ? it.price.toLocaleString(undefined, { maximumFractionDigits: 4 }) : "…"}
                </div>
                <div className={`mt-0.5 inline-flex items-center text-xs ${up ? "text-secondary" : "text-destructive"}`}>
                  {up ? <ArrowUpRight className="h-3.5 w-3.5 mr-1" /> : <ArrowDownRight className="h-3.5 w-3.5 mr-1" />}
                  {(it.changePercent ?? 0).toFixed(2)}%
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
