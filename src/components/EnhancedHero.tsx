
import { Sparkles, TrendingUp, Zap, DollarSign, Target, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import StatCard from "./StatCard";

const EnhancedHero = () => {
  return (
    <section className="relative overflow-hidden rounded-2xl glass-panel elevated p-8 md:p-12 animate-enter">
      {/* Animated background elements */}
      <div className="absolute -top-24 -right-24 h-56 w-56 rounded-full bg-primary/20 blur-3xl animate-float" />
      <div className="absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-accent/20 blur-3xl animate-float" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 h-32 w-32 rounded-full bg-secondary/10 blur-2xl animate-pulse" />
      
      <header className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-8">
        <div>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
            WISEFIN & Crypto Dashboard
          </h1>
          <p className="mt-3 text-muted-foreground max-w-2xl">
            Realtime markets, animated insights, and a playful portfolio simulator
            that makes tracking your money feel fun.
          </p>
          <div className="mt-6 flex gap-3">
            <Button variant="hero" className="hover-scale relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              <TrendingUp className="mr-1" /> Explore Markets
            </Button>
            <Button
              variant="glass"
              className="hover-scale"
              onClick={() => document.getElementById("portfolio")?.scrollIntoView({ behavior: "smooth", block: "center" })}
            >
              <Sparkles className="mr-1" /> Try Simulator
            </Button>
          </div>
        </div>
      </header>

      {/* Quick stats grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard
          title="Portfolio Value"
          value="$124,567"
          change="+12.4%"
          changeType="positive"
          icon={DollarSign}
          delay={0}
        />
        <StatCard
          title="24h Profit"
          value="$2,341"
          change="+5.2%"
          changeType="positive"
          icon={TrendingUp}
          delay={200}
        />
        <StatCard
          title="Active Positions"
          value="8"
          change="2 new"
          changeType="neutral"
          icon={Target}
          delay={400}
        />
      </div>
    </section>
  );
};

export default EnhancedHero;
