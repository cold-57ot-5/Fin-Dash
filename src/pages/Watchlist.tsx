import { useState, useEffect } from "react";
import { getWatchlist } from "@/lib/stockData";
import { WatchlistStock } from "@/lib/constants";
import ParticleBackground from "@/components/ParticleBackground";
import WatchlistButton from "@/components/WatchlistButton";
import SearchCommand from "@/components/SearchCommand";
import TradingViewWidget from "@/components/TradingViewWidget";
import { Link } from "react-router-dom";
import { Star, TrendingUp, TrendingDown } from "lucide-react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

const Watchlist = () => {
    const [watchlist, setWatchlist] = useState<WatchlistStock[]>([]);
    const scriptUrl = 'https://s3.tradingview.com/external-embedding/embed-widget-mini-symbol-overview.js';

    useEffect(() => {
        loadWatchlist();
    }, []);

    const loadWatchlist = () => {
        const stocks = getWatchlist();
        setWatchlist(stocks);
    };

    const handleWatchlistChange = () => {
        // Reload watchlist when a stock is added or removed
        loadWatchlist();
    };

    // Mini chart config for each stock
    const getMiniChartConfig = (symbol: string) => ({
        symbol: symbol.toUpperCase(),
        width: '100%',
        height: '100%',
        locale: 'en',
        dateRange: '1D',
        colorTheme: 'dark',
        isTransparent: true,
        autosize: true,
        largeChartUrl: '',
        chartOnly: true,
        noTimeScale: false,
    });

    return (
        <div className="relative">
            <ParticleBackground />

            <div className="relative z-10 space-y-8">
                {/* Header */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                        <h1 className="text-4xl font-bold mb-2 story-link inline-block">Watchlist</h1>
                        <p className="text-muted-foreground">Track your favorite stocks</p>
                    </div>
                    <SearchCommand label="Add stock" />
                </div>

                {/* Watchlist Content */}
                {watchlist.length === 0 ? (
                    <div className="glass-panel elevated rounded-lg p-12 text-center">
                        <div className="flex flex-col items-center justify-center">
                            <div className="w-16 h-16 rounded-full bg-muted/30 flex items-center justify-center mb-4">
                                <Star className="h-8 w-8 text-muted-foreground" />
                            </div>
                            <h2 className="text-xl font-semibold text-foreground mb-2">
                                Your watchlist is empty
                            </h2>
                            <p className="text-muted-foreground mb-6 max-w-md">
                                Start tracking stocks by adding them to your watchlist. Click "Add stock" to get started.
                            </p>
                            <SearchCommand label="Add your first stock" />
                        </div>
                    </div>
                ) : (
                    <div className="glass-panel elevated rounded-lg overflow-hidden">
                        <Table>
                            <TableHeader>
                                <TableRow className="hover:bg-transparent border-border/60">
                                    <TableHead className="font-semibold text-muted-foreground">Company</TableHead>
                                    <TableHead className="font-semibold text-muted-foreground">Symbol</TableHead>
                                    <TableHead className="font-semibold text-muted-foreground">Chart</TableHead>
                                    <TableHead className="font-semibold text-muted-foreground text-right">Price</TableHead>
                                    <TableHead className="font-semibold text-muted-foreground text-right">Change</TableHead>
                                    <TableHead className="font-semibold text-muted-foreground text-right">% Change</TableHead>
                                    <TableHead className="font-semibold text-muted-foreground text-right">Market Cap</TableHead>
                                    <TableHead className="font-semibold text-muted-foreground text-center">Action</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {watchlist.map((stock) => (
                                    <TableRow 
                                        key={stock.symbol} 
                                        className="border-border/60 hover:bg-muted/30 transition-colors"
                                    >
                                        <TableCell className="font-medium">
                                            <Link 
                                                to={`/stocks/${stock.symbol}`}
                                                className="story-link inline-block text-foreground hover:text-primary"
                                            >
                                                {stock.name}
                                            </Link>
                                        </TableCell>
                                        <TableCell>
                                            <span className="font-mono text-sm text-muted-foreground">
                                                {stock.symbol}
                                            </span>
                                        </TableCell>
                                        <TableCell>
                                            <div style={{ width: '180px', height: '60px' }}>
                                                <TradingViewWidget
                                                    scriptUrl={scriptUrl}
                                                    config={getMiniChartConfig(stock.symbol)}
                                                    height={60}
                                                />
                                            </div>
                                        </TableCell>
                                        <TableCell className="text-right font-semibold">
                                            ${stock.price?.toFixed(2)}
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <span className={`flex items-center justify-end gap-1 ${
                                                (stock.change ?? 0) >= 0 ? 'text-secondary' : 'text-accent'
                                            }`}>
                                                {(stock.change ?? 0) >= 0 ? (
                                                    <TrendingUp className="h-3 w-3" />
                                                ) : (
                                                    <TrendingDown className="h-3 w-3" />
                                                )}
                                                {(stock.change ?? 0) >= 0 ? '+' : ''}
                                                {stock.change?.toFixed(2)}
                                            </span>
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <span className={`font-medium ${
                                                (stock.changePercent ?? 0) >= 0 ? 'text-secondary' : 'text-accent'
                                            }`}>
                                                {(stock.changePercent ?? 0) >= 0 ? '+' : ''}
                                                {stock.changePercent?.toFixed(2)}%
                                            </span>
                                        </TableCell>
                                        <TableCell className="text-right text-muted-foreground">
                                            {stock.marketCap}
                                        </TableCell>
                                        <TableCell className="text-center">
                                            <div className="flex justify-center">
                                                <WatchlistButton
                                                    symbol={stock.symbol}
                                                    name={stock.name}
                                                    type="icon"
                                                    onWatchlistChange={handleWatchlistChange}
                                                />
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                )}

                {/* Stats Section */}
                {watchlist.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="glass-panel elevated rounded-lg p-6">
                            <div className="text-sm text-muted-foreground mb-1">Total Stocks</div>
                            <div className="text-3xl font-bold text-foreground">{watchlist.length}</div>
                        </div>
                        <div className="glass-panel elevated rounded-lg p-6">
                            <div className="text-sm text-muted-foreground mb-1">Gainers</div>
                            <div className="text-3xl font-bold text-secondary">
                                {watchlist.filter(s => (s.changePercent ?? 0) >= 0).length}
                            </div>
                        </div>
                        <div className="glass-panel elevated rounded-lg p-6">
                            <div className="text-sm text-muted-foreground mb-1">Losers</div>
                            <div className="text-3xl font-bold text-accent">
                                {watchlist.filter(s => (s.changePercent ?? 0) < 0).length}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Watchlist;
