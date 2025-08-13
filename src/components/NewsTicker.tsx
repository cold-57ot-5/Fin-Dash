
import { useEffect, useState } from 'react';
import { TrendingUp, TrendingDown, Zap } from 'lucide-react';

const mockNews = [
  { text: "Bitcoin surges 5% amid institutional adoption", trend: "up" },
  { text: "Ethereum 2.0 staking rewards reach new high", trend: "up" },
  { text: "DeFi protocol launches innovative yield farming", trend: "neutral" },
  { text: "Major bank announces crypto custody services", trend: "up" },
  { text: "Regulatory clarity boosts market confidence", trend: "up" },
  { text: "New Layer 2 solution reduces gas fees by 90%", trend: "neutral" },
];

export default function NewsTicker() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % mockNews.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const currentNews = mockNews[currentIndex];
  const TrendIcon = currentNews.trend === "up" ? TrendingUp : 
                   currentNews.trend === "down" ? TrendingDown : Zap;

  return (
    <div className="glass-panel rounded-full px-6 py-3 mb-6 overflow-hidden relative">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 text-sm font-medium">
          <span className="w-2 h-2 bg-destructive rounded-full animate-pulse"></span>
          LIVE
        </div>
        
        <div className="flex-1 relative h-6 overflow-hidden">
          <div 
            key={currentIndex}
            className="absolute inset-0 flex items-center gap-2 animate-slide-in-right"
          >
            <TrendIcon className={`h-4 w-4 ${
              currentNews.trend === "up" ? "text-secondary" : 
              currentNews.trend === "down" ? "text-destructive" : "text-accent"
            }`} />
            <span className="text-sm">{currentNews.text}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
