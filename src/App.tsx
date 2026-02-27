import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Dashboard from "./pages/Dashboard";
import Watchlist from "./pages/Watchlist";
import StockDetail from "./pages/StockDetail";
import Pricing from "./pages/Pricing";
import Payment from "./pages/Payment";
import Invoice from "./pages/Invoice";
import NotFound from "./pages/NotFound";
import ThemeProvider from "@/components/ThemeProvider";
import { ThemeToggle } from "@/components/ThemeToggle";
import SearchCommand from "@/components/SearchCommand";

const queryClient = new QueryClient();

const App = () => (
  <ThemeProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <div className="min-h-screen flex flex-col">
            <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border/60">
              <nav className="container mx-auto px-4 h-14 flex items-center justify-between">
                <a href="/" className="font-semibold tracking-tight story-link">WISE-FIN</a>
                <div className="flex items-center gap-6">
                  <a href="/dashboard" className="text-sm font-medium hover:text-primary transition-colors story-link">Dashboard</a>
                  <a href="/watchlist" className="text-sm font-medium hover:text-primary transition-colors story-link">Watchlist</a>
                  <a href="/pricing" className="text-sm font-medium hover:text-primary transition-colors story-link">Pricing</a>
                  <SearchCommand renderAs="text" label="Search" />
                  <ThemeToggle />
                </div>
              </nav>
            </header>
            <main className="container mx-auto px-4 py-6 flex-1">
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/watchlist" element={<Watchlist />} />
                <Route path="/pricing" element={<Pricing />} />
                <Route path="/payment" element={<Payment />} />
                <Route path="/invoice" element={<Invoice />} />
                <Route path="/stocks/:symbol" element={<StockDetail />} />
                {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
          </div>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </ThemeProvider>
);

export default App;
