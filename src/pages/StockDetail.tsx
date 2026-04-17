import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getStock } from "@/lib/stockData";
import { Stock } from "@/lib/constants";
import ParticleBackground from "@/components/ParticleBackground";
import WatchlistButton from "@/components/WatchlistButton";
import TradingViewWidget from "@/components/TradingViewWidget";
import { CANDLE_CHART_WIDGET_CONFIG, SYMBOL_INFO_WIDGET_CONFIG } from "@/lib/constants";
import { TrendingUp, TrendingDown, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const StockDetail = () => {
    const { symbol } = useParams<{ symbol: string }>();
    const [stock, setStock] = useState<Stock | null>(null);
    const scriptUrl = `https://s3.tradingview.com/external-embedding/embed-widget-`;


    useEffect(() => {
        if (symbol) {
            const stockData = getStock(symbol);
            setStock(stockData);
        }
    }, [symbol]);

    if (!stock) {
        return (
            <div className="relative">
                <ParticleBackground />
                <div className="relative z-10 glass-panel elevated rounded-lg p-12 text-center">
                    <h2 className="text-2xl font-bold text-foreground mb-2">Stock not found</h2>
                    <p className="text-muted-foreground mb-6">The stock symbol you're looking for doesn't exist.</p>
                    <Link to="/dashboard">
                        <Button>Back to Dashboard</Button>
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="relative">
            <ParticleBackground />

            <div className="relative z-10 space-y-8">
                {/* Back Button */}
                <Link to="/watchlist">
                    <Button variant="ghost" className="gap-2 hover:bg-muted/50">
                        <ArrowLeft className="h-4 w-4" />
                        Back to Watchlist
                    </Button>
                </Link>

                {/* Stock Header */}
                <div className="glass-panel elevated rounded-lg p-6">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                        <div>
                            <h1 className="text-3xl font-bold mb-1 story-link inline-block">{stock.name}</h1>
                            <p className="text-muted-foreground font-mono">{stock.symbol}</p>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="text-right">
                                <div className="text-3xl font-bold text-foreground">
                                    ${stock.price?.toFixed(2)}
                                </div>
                                <div className={`flex items-center gap-1 text-sm font-medium ${
                                    (stock.changePercent ?? 0) >= 0 ? 'text-secondary' : 'text-accent'
                                }`}>
                                    {(stock.changePercent ?? 0) >= 0 ? (
                                        <TrendingUp className="h-4 w-4" />
                                    ) : (
                                        <TrendingDown className="h-4 w-4" />
                                    )}
                                    {(stock.change ?? 0) >= 0 ? '+' : ''}{stock.change?.toFixed(2)} (
                                    {(stock.changePercent ?? 0) >= 0 ? '+' : ''}{stock.changePercent?.toFixed(2)}%)
                                </div>
                            </div>
                            <div className="w-px h-12 bg-border/60" />
                            <WatchlistButton
                                symbol={stock.symbol}
                                name={stock.name}
                                type="icon"
                            />
                        </div>
                    </div>
                </div>

                {/* Stock Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="glass-panel elevated rounded-lg p-6">
                        <div className="text-sm text-muted-foreground mb-1">Market Cap</div>
                        <div className="text-2xl font-bold text-foreground">{stock.marketCap}</div>
                    </div>
                    <div className="glass-panel elevated rounded-lg p-6">
                        <div className="text-sm text-muted-foreground mb-1">P/E Ratio</div>
                        <div className="text-2xl font-bold text-foreground">{stock.peRatio}</div>
                    </div>
                    <div className="glass-panel elevated rounded-lg p-6">
                        <div className="text-sm text-muted-foreground mb-1">24h Volume</div>
                        <div className="text-2xl font-bold text-foreground">
                            ${(Math.random() * 100).toFixed(2)}M
                        </div>
                    </div>
                </div>

                {/* Symbol Info Widget */}
                <TradingViewWidget
                    scriptUrl={`${scriptUrl}symbol-info.js`}
                    config={SYMBOL_INFO_WIDGET_CONFIG(stock.symbol)}
                    height={170}
                    className="elevated"
                />

                {/* Chart */}
                <TradingViewWidget
                    title="Price Chart"
                    scriptUrl={`${scriptUrl}advanced-chart.js`}
                    config={CANDLE_CHART_WIDGET_CONFIG(stock.symbol)}
                    height={600}
                    className="elevated"
                />

                {/* Action Button */}
                <div className="glass-panel elevated rounded-lg p-6">
                    <WatchlistButton
                        symbol={stock.symbol}
                        name={stock.name}
                        showTrashIcon
                    />
                </div>

                {/* Sentiment Analysis (TradingView Technical Analysis Widget) */}
                <div className="glass-panel elevated rounded-lg p-6 mt-6">
                    <h2 className="text-xl font-bold mb-2 text-foreground">Market Sentiment (Technical Analysis)</h2>
                    <p className="text-muted-foreground mb-2">
                        Real-time technical sentiment for <span className="font-mono font-semibold">{stock.symbol}</span> powered by TradingView.
                    </p>
                    <div style={{ minHeight: 400 }}>
                        {/* Format symbol for TradingView: NASDAQ:MSFT, NYSE:AAPL, etc. */}
                        {(() => {
                            let tvSymbol = stock.symbol.toUpperCase();
                            // Guess exchange prefix for common US stocks
                            if (["AAPL","MSFT","GOOGL","META","INTC","NVDA","AMD","TSLA","AMZN"].includes(tvSymbol)) {
                                tvSymbol = `NASDAQ:${tvSymbol}`;
                            } else if (["JPM","WFC","BAC","HSBC","C","MA","V","WMT","ORCL"].includes(tvSymbol)) {
                                tvSymbol = `NYSE:${tvSymbol}`;
                            }
                            return (
                                <iframe
                                    title="TradingView Technical Analysis"
                                    width="100%"
                                    height="400"
                                    frameBorder="0"
                                    src={`https://s.tradingview.com/embed-widget/technical-analysis/?symbol=${tvSymbol}&interval=1D&theme=dark&locale=en`}
                                    style={{ background: '#141414' }}
                                    allowFullScreen
                                    onError={(e) => {
                                        e.target.style.display = 'none';
                                        const fallback = document.getElementById('tv-fallback');
                                        if (fallback) fallback.style.display = 'block';
                                    }}
                                ></iframe>
                            );
                        })()}
                        <div id="tv-fallback" style={{display:'none',color:'#fff',background:'#141414',padding:'2rem',textAlign:'center'}}>
                            Unable to load TradingView sentiment for this symbol.
                        </div>
                    </div>
                    <div className="mt-4 text-xs text-muted-foreground">
                        This widget provides a summary of buy/sell/neutral signals based on popular technical indicators. Use it as a proxy for market sentiment.
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StockDetail;
