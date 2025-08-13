import Hero from "@/components/Hero";
import MarketTicker from "@/components/MarketTicker";
import Candlestick from "@/components/charts/Candlestick";
import PortfolioSimulator from "@/components/PortfolioSimulator";
import ForecastCard from "@/components/ForecastCard";
import DashboardGrid from "@/components/DashboardGrid";

const sections = [
  { id: "candles" },
  { id: "portfolio" },
  { id: "forecast" },
];

const Index = () => {
  return (
    <div className="space-y-6">
      <Hero />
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
  );
};

export default Index;
