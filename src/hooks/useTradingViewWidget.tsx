import { useEffect, useRef, useState } from "react";

const useTradingViewWidget = (scriptUrl: string, config: Record<string, unknown>, height = 600) => {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const [error, setError] = useState(false);
    const configRef = useRef<string>('');

    useEffect(() => {
        if (!containerRef.current) return;
        
        // Check if config has changed
        const currentConfig = JSON.stringify(config);
        const configChanged = configRef.current !== currentConfig;
        
        // Skip if already loaded and config hasn't changed
        if (containerRef.current.dataset.loaded && !configChanged) return;
        
        // Update config ref
        configRef.current = currentConfig;
        
        // Clear and reload widget
        containerRef.current.innerHTML = `<div class="tradingview-widget-container__widget" style="width: 100%; height: ${height}px;"></div>`;
        delete containerRef.current.dataset.loaded;

        const script = document.createElement("script");
        script.src = scriptUrl;
        script.async = true;
        script.innerHTML = JSON.stringify(config);

        script.onerror = () => {
            setError(true);
            if (containerRef.current) {
                containerRef.current.innerHTML = `
                    <div class="flex items-center justify-center h-full glass-panel elevated rounded-lg" style="height: ${height}px;">
                        <div class="text-center">
                            <div class="text-4xl mb-3">📈</div>
                            <div class="text-foreground text-lg font-semibold mb-1">TradingView Widget</div>
                            <div class="text-muted-foreground text-sm">Unable to load widget</div>
                            <div class="text-muted-foreground text-xs mt-2">Check network connection</div>
                        </div>
                    </div>
                `;
            }
        };

        script.onload = () => {
            if (containerRef.current) {
                containerRef.current.dataset.loaded = 'true';
            }
        };

        containerRef.current.appendChild(script);

        return () => {
            if (containerRef.current) {
                containerRef.current.innerHTML = '';
                delete containerRef.current.dataset.loaded;
            }
        };
    }, [scriptUrl, config, height]);

    return containerRef;
}

export default useTradingViewWidget;
