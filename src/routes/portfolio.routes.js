// src/routes/portfolio.routes.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth.middleware');
const { Investment } = require('../models');
const newsService = require('../services/news.service');

router.get('/overview', auth, async (req, res) => {
  const investments = await Investment.findAll({ where: { userId: req.user.id } });
  const symbols = [...new Set(investments.map(i => i.symbol))];
  const newsMap = await newsService.fetchNewsForSymbols(symbols);

  const holdings = investments.map(inv => ({
    id: inv.id,
    symbol: inv.symbol,
    shares: inv.shares,
    avgPrice: inv.avgPrice,
    news: newsMap[inv.symbol] || []
  }));

  // simple portfolio value: (we don't fetch live price yet — avgPrice * shares)
  const portfolioValue = holdings.reduce((sum, h) => sum + h.shares * h.avgPrice, 0);

  res.json({ portfolioValue, holdings });
});

module.exports = router;
