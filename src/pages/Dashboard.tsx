import TradingViewWidget from "@/components/TradingViewWidget";
import ParticleBackground from "@/components/ParticleBackground";
import {
    HEATMAP_WIDGET_CONFIG,
    MARKET_DATA_WIDGET_CONFIG,
    MARKET_OVERVIEW_WIDGET_CONFIG,
    TOP_STORIES_WIDGET_CONFIG
} from "@/lib/constants";

const Dashboard = () => {
    const scriptUrl = `https://s3.tradingview.com/external-embedding/embed-widget-`;

    return (
        <div className="relative">
            <ParticleBackground />
            
            <div className="relative z-10 space-y-8">
                <div className="mb-6">
                    <h1 className="text-4xl font-bold mb-2 story-link inline-block">Dashboard</h1>
                    <p className="text-muted-foreground">Track your investments and market trends</p>
                </div>

                <section className="grid w-full gap-8 grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
                    <div className="md:col-span-1 xl:col-span-1">
                        <TradingViewWidget
                            title="Market Overview"
                            scriptUrl={`${scriptUrl}market-overview.js`}
                            config={MARKET_OVERVIEW_WIDGET_CONFIG}
                            className="custom-chart elevated"
                            height={600}
                        />
                    </div>
                    <div className="md:col-span-1 xl:col-span-2">
                        <TradingViewWidget
                            title="Stock Heatmap"
                            scriptUrl={`${scriptUrl}stock-heatmap.js`}
                            config={HEATMAP_WIDGET_CONFIG}
                            className="elevated"
                            height={600}
                        />
                    </div>
                </section>

                <section className="grid w-full gap-8 grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
                    <div className="h-full md:col-span-1 xl:col-span-1">
                        <TradingViewWidget
                            title="Top Stories"
                            scriptUrl={`${scriptUrl}timeline.js`}
                            config={TOP_STORIES_WIDGET_CONFIG}
                            className="elevated"
                            height={600}
                        />
                    </div>
                    <div className="h-full md:col-span-1 xl:col-span-2">
                        <TradingViewWidget
                            title="Market Data"
                            scriptUrl={`${scriptUrl}market-quotes.js`}
                            config={MARKET_DATA_WIDGET_CONFIG}
                            className="elevated"
                            height={600}
                        />
                    </div>
                </section>
            </div>
        </div>
    );
}

export default Dashboard;
