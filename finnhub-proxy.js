

import express from 'express';
import fetch from 'node-fetch';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;
const FINNHUB_API_KEY = process.env.FINNHUB_API_KEY || 'd6h3a81r01qnjncn73qgd6h3a81r01qnjncn73r0';

app.use(cors());

app.get('/api/sentiment', async (req, res) => {
  const { symbol } = req.query;
  if (!symbol) {
    return res.status(400).json({ error: 'Missing symbol parameter' });
  }
  try {
    const url = `https://finnhub.io/api/v1/news-sentiment?symbol=${symbol}&token=${FINNHUB_API_KEY}`;
    const response = await fetch(url);
    if (!response.ok) {
      const errorText = await response.text();
      console.error('Finnhub API error:', response.status, response.statusText, errorText);
      return res.status(response.status).json({ error: `Finnhub error: ${response.statusText}`, details: errorText });
    }
    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.listen(PORT, () => {
  console.log(`Finnhub proxy server running on port ${PORT}`);
});
