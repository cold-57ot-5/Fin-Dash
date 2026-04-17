import { useEffect, useState } from "react";

const API_KEY = "d6h38h9r01qnjncn6uigd6h38h9r01qnjncn6uj0";

export interface SentimentData {
  symbol: string;
  sentiment: {
    bullishPercent: number;
    bearishPercent: number;
    neutralPercent: number;
    companyNewsScore: number;
    sectorAverageBullishPercent: number;
    sectorAverageBearishPercent: number;
    sectorAverageNeutralPercent: number;
  } | null;
  error?: string;
}

export function useFinnhubSentiment(symbol: string | undefined): SentimentData {
  const [sentiment, setSentiment] = useState<SentimentData>({ symbol: symbol || "", sentiment: null });

  useEffect(() => {
    if (!symbol) return;
    const fetchSentiment = async () => {
      let errorMsg = "";
      let res, data;
      try {
        // Use local proxy server
        res = await fetch(`http://localhost:4000/api/sentiment?symbol=${symbol}`);
        if (!res.ok) {
          errorMsg = `HTTP ${res.status}: ${res.statusText}`;
          throw new Error(errorMsg);
        }
        data = await res.json();
        if (!data.sentiment) {
          errorMsg = "No sentiment data returned.";
          throw new Error(errorMsg);
        }
        setSentiment({
          symbol,
          sentiment: {
            bullishPercent: data.sentiment.bullishPercent || 0,
            bearishPercent: data.sentiment.bearishPercent || 0,
            neutralPercent: data.sentiment.neutralPercent || 0,
            companyNewsScore: data.companyNewsScore || 0,
            sectorAverageBullishPercent: data.sectorAverageBullishPercent || 0,
            sectorAverageBearishPercent: data.sectorAverageBearishPercent || 0,
            sectorAverageNeutralPercent: data.sectorAverageNeutralPercent || 0,
          },
        });
      } catch (error: any) {
        // Log error and response for debugging
        // eslint-disable-next-line no-console
        console.error("Finnhub sentiment fetch error:", errorMsg, error, res, data);
        setSentiment({ symbol: symbol, sentiment: null, error: errorMsg || error.message });
      }
    };
    fetchSentiment();
  }, [symbol]);

  return sentiment;
}
