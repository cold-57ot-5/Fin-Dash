import React, { useState, useEffect } from "react";
import { addToWatchlist, removeFromWatchlist, isInWatchlist } from "@/lib/stockData";
import { toast } from "sonner";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";

interface WatchlistButtonProps {
    symbol: string;
    name: string;
    type?: "button" | "icon";
    showTrashIcon?: boolean;
    onWatchlistChange?: (symbol: string, isAdded: boolean) => void;
}

const WatchlistButton = ({
    symbol,
    name,
    type = "button",
    showTrashIcon = false,
    onWatchlistChange,
}: WatchlistButtonProps) => {
    const [added, setAdded] = useState<boolean>(false);
    const [isLoading, setIsLoading] = useState<boolean>(false);

    useEffect(() => {
        setAdded(isInWatchlist(symbol));
    }, [symbol]);

    const label = type === "icon" ? "" : (added ? "Remove from Watchlist" : "Add to Watchlist");

    const handleClick = async () => {
        try {
            setIsLoading(true);
            const next = !added;

            if (next) {
                const success = addToWatchlist(symbol, name);
                if (success) {
                    toast.success("Added to watchlist");
                    setAdded(true);
                } else {
                    toast.error("Failed to add to watchlist");
                }
            } else {
                const success = removeFromWatchlist(symbol);
                if (success) {
                    toast.success("Removed from watchlist");
                    setAdded(false);
                } else {
                    toast.error("Failed to remove from watchlist");
                }
            }

            onWatchlistChange?.(symbol, next);
        } catch (error) {
            console.error("Error updating watchlist:", error);
            toast.error("Failed to update watchlist");
        } finally {
            setIsLoading(false);
        }
    };

    if (type === "icon") {
        return (
            <button
                title={added ? `Remove ${symbol} from watchlist` : `Add ${symbol} to watchlist`}
                aria-label={added ? `Remove ${symbol} from watchlist` : `Add ${symbol} to watchlist`}
                className={`transition-all duration-200 ${added ? "text-accent" : "text-muted-foreground hover:text-accent"}`}
                onClick={handleClick}
                disabled={isLoading}
            >
                <Star
                    className="w-5 h-5"
                    fill={added ? "currentColor" : "none"}
                    strokeWidth={1.5}
                />
            </button>
        );
    }

    return (
        <Button
            onClick={handleClick}
            disabled={isLoading}
            variant={added ? "destructive" : "default"}
            className={`w-full font-semibold ${added ? "" : "bg-primary hover:bg-primary/90 text-primary-foreground glow-on-hover"}`}
        >
            {showTrashIcon && added ? (
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="w-5 h-5 mr-2"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                </svg>
            ) : null}
            <span>{isLoading ? "Loading..." : label}</span>
        </Button>
    );
};

export default WatchlistButton;
