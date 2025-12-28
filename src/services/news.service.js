// src/services/news.service.js
const axios = require('axios');
require('dotenv').config();

async function fetchNewsForSymbol(symbol) {
  // If you have a NEWS_API_KEY you can implement a real call.
  // For learning, we return a stubbed structure.
  // Example placeholder:
  return [
    {
      title: `${symbol} — Example headline for ${symbol}`,
      source: 'ExampleNews',
      publishedAt: new Date().toISOString(),
      url: 'https://example.com/article'
    }
  ];
}

async function fetchNewsForSymbols(symbols = []) {
  // naive: fetch for each symbol in sequence; for production parallelize with Promise.all
  const all = {};
  for (const s of symbols) {
    all[s] = await fetchNewsForSymbol(s);
  }
  return all;
}

module.exports = { fetchNewsForSymbols };
