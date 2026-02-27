import { Stock, WatchlistStock, POPULAR_STOCK_SYMBOLS } from "./constants";

// Mock stock data generator
const generateMockStockData = (symbol: string, name: string): Stock => {
    const basePrice = Math.random() * 500 + 50;
    const change = (Math.random() - 0.5) * 20;
    const changePercent = (change / basePrice) * 100;
    
    return {
        symbol,
        name,
        price: Number(basePrice.toFixed(2)),
        change: Number(change.toFixed(2)),
        changePercent: Number(changePercent.toFixed(2)),
        marketCap: `$${(Math.random() * 1000).toFixed(2)}B`,
        peRatio: Number((Math.random() * 50 + 5).toFixed(2)),
    };
};

// Popular stocks with names
const STOCK_NAMES: Record<string, string> = {
    'AAPL': 'Apple Inc.',
    'MSFT': 'Microsoft Corporation',
    'GOOGL': 'Alphabet Inc.',
    'AMZN': 'Amazon.com Inc.',
    'TSLA': 'Tesla Inc.',
    'META': 'Meta Platforms Inc.',
    'NVDA': 'NVIDIA Corporation',
    'NFLX': 'Netflix Inc.',
    'ORCL': 'Oracle Corporation',
    'CRM': 'Salesforce Inc.',
    'ADBE': 'Adobe Inc.',
    'INTC': 'Intel Corporation',
    'AMD': 'Advanced Micro Devices',
    'PYPL': 'PayPal Holdings',
    'UBER': 'Uber Technologies',
    'ZOOM': 'Zoom Video Communications',
    'SPOT': 'Spotify Technology',
    'SQ': 'Block Inc.',
    'SHOP': 'Shopify Inc.',
    'ROKU': 'Roku Inc.',
};

// Search stocks with mock data
export const searchStocks = (query?: string): Stock[] => {
    const trimmed = query?.trim().toLowerCase() || '';
    
    if (!trimmed) {
        // Return popular stocks
        return POPULAR_STOCK_SYMBOLS.slice(0, 10).map(symbol => 
            generateMockStockData(symbol, STOCK_NAMES[symbol] || symbol)
        );
    }
    
    // Filter stocks by query
    const filtered = Object.entries(STOCK_NAMES)
        .filter(([symbol, name]) => 
            symbol.toLowerCase().includes(trimmed) || 
            name.toLowerCase().includes(trimmed)
        )
        .slice(0, 15)
        .map(([symbol, name]) => generateMockStockData(symbol, name));
    
    return filtered;
};

// Get stock by symbol
export const getStock = (symbol: string): Stock | null => {
    const upperSymbol = symbol.toUpperCase();
    const name = STOCK_NAMES[upperSymbol];
    
    if (!name) return null;
    
    return generateMockStockData(upperSymbol, name);
};

// Watchlist management (using localStorage)
const WATCHLIST_KEY = 'wisefin_watchlist';

export const getWatchlist = (): WatchlistStock[] => {
    if (typeof window === 'undefined') return [];
    
    try {
        const stored = localStorage.getItem(WATCHLIST_KEY);
        if (!stored) return [];
        
        const watchlist: WatchlistStock[] = JSON.parse(stored);
        // Add current price data
        return watchlist.map(item => ({
            ...generateMockStockData(item.symbol, item.name),
            addedAt: item.addedAt ? new Date(item.addedAt) : new Date(),
        }));
    } catch (error) {
        console.error('Error loading watchlist:', error);
        return [];
    }
};

export const addToWatchlist = (symbol: string, name: string): boolean => {
    if (typeof window === 'undefined') return false;
    
    try {
        const watchlist = getWatchlist();
        
        // Check if already in watchlist
        if (watchlist.some(item => item.symbol === symbol)) {
            return false;
        }
        
        const newItem: WatchlistStock = {
            symbol,
            name,
            addedAt: new Date(),
        };
        
        const updated = [...watchlist, newItem];
        localStorage.setItem(WATCHLIST_KEY, JSON.stringify(updated));
        return true;
    } catch (error) {
        console.error('Error adding to watchlist:', error);
        return false;
    }
};

export const removeFromWatchlist = (symbol: string): boolean => {
    if (typeof window === 'undefined') return false;
    
    try {
        const watchlist = getWatchlist();
        const updated = watchlist.filter(item => item.symbol !== symbol);
        localStorage.setItem(WATCHLIST_KEY, JSON.stringify(updated));
        return true;
    } catch (error) {
        console.error('Error removing from watchlist:', error);
        return false;
    }
};

export const isInWatchlist = (symbol: string): boolean => {
    if (typeof window === 'undefined') return false;
    
    const watchlist = getWatchlist();
    return watchlist.some(item => item.symbol === symbol);
};
