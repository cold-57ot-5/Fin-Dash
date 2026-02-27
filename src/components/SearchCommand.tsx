import { useEffect, useState } from "react";
import { CommandDialog, CommandEmpty, CommandInput, CommandList } from "@/components/ui/command";
import { Button } from "@/components/ui/button";
import { Loader2, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import { searchStocks } from "@/lib/stockData";
import { Stock } from "@/lib/constants";

interface SearchCommandProps {
    renderAs?: 'button' | 'text';
    label?: string;
}

export default function SearchCommand({ renderAs = 'button', label = 'Search stocks' }: SearchCommandProps) {
    const [open, setOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [loading, setLoading] = useState(false);
    const [stocks, setStocks] = useState<Stock[]>([]);

    const isSearchMode = !!searchTerm.trim();
    const displayStocks = stocks;

    useEffect(() => {
        const onKeyDown = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
                e.preventDefault();
                setOpen(v => !v);
            }
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, []);

    useEffect(() => {
        const fetchStocks = async () => {
            setLoading(true);
            try {
                // Simulate API delay
                await new Promise(resolve => setTimeout(resolve, 300));
                const results = searchStocks(searchTerm.trim());
                setStocks(results);
            } catch (error) {
                console.error('Error searching stocks:', error);
                setStocks([]);
            } finally {
                setLoading(false);
            }
        };

        fetchStocks();
    }, [searchTerm]);

    const handleSelectStock = (symbol: string) => {
        setOpen(false);
        setSearchTerm("");
    };

    return (
        <>
            {renderAs === 'text' ? (
                <span 
                    onClick={() => setOpen(true)} 
                    className="cursor-pointer hover:text-primary transition-colors story-link"
                >
                    {label}
                </span>
            ) : (
                <Button 
                    onClick={() => setOpen(true)} 
                    className="gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-medium glow-on-hover"
                >
                    <TrendingUp className="h-4 w-4" />
                    {label}
                </Button>
            )}
            
            <CommandDialog open={open} onOpenChange={setOpen}>
                <div className="relative border-b border-border/60">
                    <CommandInput 
                        value={searchTerm} 
                        onValueChange={setSearchTerm} 
                        placeholder="Search stocks... (Ctrl+K)"
                        className="border-0 bg-transparent text-foreground placeholder:text-muted-foreground focus:ring-0 text-base h-14 pr-10" 
                    />
                    {loading && <Loader2 className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground animate-spin" />}
                </div>
                
                <CommandList className="max-h-[400px] no-scrollbar">
                    {loading ? (
                        <CommandEmpty className="py-6 text-center text-muted-foreground">
                            Loading stocks...
                        </CommandEmpty>
                    ) : displayStocks?.length === 0 ? (
                        <div className="py-6 px-4 text-center text-muted-foreground">
                            {isSearchMode ? 'No results found' : 'No stocks available'}
                        </div>
                    ) : (
                        <ul className="p-2">
                            <div className="py-2 px-3 text-sm font-medium text-muted-foreground bg-muted/30 rounded-md mb-2">
                                {isSearchMode ? 'Search results' : 'Popular stocks'} ({displayStocks?.length || 0})
                            </div>
                            {displayStocks?.map((stock) => (
                                <li key={stock.symbol} className="my-1">
                                    <Link
                                        to={`/stocks/${stock.symbol}`}
                                        onClick={() => handleSelectStock(stock.symbol)}
                                        className="flex items-center gap-3 px-3 py-3 rounded-md hover:bg-muted/50 transition-colors border-b border-border/30 last:border-b-0"
                                    >
                                        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10">
                                            <TrendingUp className="h-4 w-4 text-primary" />
                                        </div>
                                        <div className="flex-1">
                                            <div className="font-medium text-foreground text-base">
                                                {stock.name}
                                            </div>
                                            <div className="text-sm text-muted-foreground">
                                                {stock.symbol}
                                            </div>
                                        </div>
                                        {stock.changePercent !== undefined && (
                                            <div className={`text-sm font-medium ${stock.changePercent >= 0 ? 'text-secondary' : 'text-accent'}`}>
                                                {stock.changePercent >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%
                                            </div>
                                        )}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    )}
                </CommandList>
            </CommandDialog>
        </>
    );
}
