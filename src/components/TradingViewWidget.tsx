import React, { memo } from 'react';
import { useTheme } from 'next-themes';
import useTradingViewWidget from "@/hooks/useTradingViewWidget";
import { cn } from "@/lib/utils";

interface TradingViewWidgetProps {
    title?: string;
    scriptUrl: string;
    config: Record<string, unknown>;
    height?: number;
    className?: string;
}

const TradingViewWidget = ({ title, scriptUrl, config, height = 600, className }: TradingViewWidgetProps) => {
    const { theme, resolvedTheme } = useTheme();
    
    // Use resolvedTheme to get the actual current theme (handles system theme too)
    const currentTheme = resolvedTheme || theme || 'dark';
    
    // Update config with current theme
    const themedConfig = {
        ...config,
        colorTheme: currentTheme === 'dark' ? 'dark' : 'light',
        theme: currentTheme === 'dark' ? 'dark' : 'light',
    };
    
    const containerRef = useTradingViewWidget(scriptUrl, themedConfig, height);

    return (
        <div className="w-full">
            {title && (
                <h3 className="font-semibold text-2xl text-foreground mb-5 story-link inline-block">
                    {title}
                </h3>
            )}
            <div className={cn('tradingview-widget-container', className)} ref={containerRef}>
                <div className="tradingview-widget-container__widget" style={{ height, width: "100%" }} />
            </div>
        </div>
    );
}

export default memo(TradingViewWidget);
