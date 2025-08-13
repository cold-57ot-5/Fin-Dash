
import EnhancedHero from "@/components/EnhancedHero";
import MarketTicker from "@/components/MarketTicker";
import NewsTicker from "@/components/NewsTicker";
import Candlestick from "@/components/charts/Candlestick";
import PortfolioSimulator from "@/components/PortfolioSimulator";
import ForecastCard from "@/components/ForecastCard";
import DashboardGrid from "@/components/DashboardGrid";
import ParticleBackground from "@/components/ParticleBackground";
import FloatingActionButton from "@/components/FloatingActionButton";
import SoundManager from "@/components/SoundManager";

const sections = [
  { id: "candles" },
  { id: "portfolio" },
  { id: "forecast" },
];

const Index = () => {
  return (
    <div className="relative">
      <ParticleBackground />
      <SoundManager />
      
      <div className="relative z-10 space-y-6">
        <EnhancedHero />
        <NewsTicker />
        <MarketTicker />
        <DashboardGrid
          items={sections}
          render={(id) => {
            switch (id) {
              case "candles":
                return <Candlestick symbol="BTCUSDT" />;
              case "portfolio":
                return <PortfolioSimulator />;
              case "forecast":
                return <ForecastCard />;
              default:
                return null;
            }
          }}
        />
      </div>
      
      <FloatingActionButton />
    </div>
  );
};

export default Index;
