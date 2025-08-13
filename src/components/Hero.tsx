import { Sparkles, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section className="relative overflow-hidden rounded-2xl glass-panel elevated p-8 md:p-12 animate-enter">
      <div className="absolute -top-24 -right-24 h-56 w-56 rounded-full bg-primary/20 blur-3xl" />
      <div className="absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-accent/20 blur-3xl" />
      <header className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight">
            Lovable Finance & Crypto Dashboard
          </h1>
          <p className="mt-3 text-muted-foreground max-w-2xl">
            Realtime markets, animated insights, and a playful portfolio simulator
            that makes tracking your money feel fun.
          </p>
          <div className="mt-6 flex gap-3">
            <Button variant="hero" className="hover-scale">
              <TrendingUp className="mr-1" /> Explore Markets
            </Button>
            <Button variant="glass" className="hover-scale">
              <Sparkles className="mr-1" /> Try Simulator
            </Button>
          </div>
        </div>
      </header>
    </section>
  );
};

export default Hero;
