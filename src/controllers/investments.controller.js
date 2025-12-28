// src/controllers/investments.controller.js
const { Investment } = require('../models');

exports.create = async (req, res) => {
  const { symbol, shares, avgPrice } = req.body;
  if (!symbol || !shares || !avgPrice) return res.status(400).json({ error: 'symbol, shares, avgPrice required' });

  const inv = await Investment.create({
    symbol: symbol.toUpperCase(),
    shares,
    avgPrice,
    userId: req.user.id,
  });
  res.status(201).json(inv);
};

exports.list = async (req, res) => {
  const investments = await Investment.findAll({ where: { userId: req.user.id } });
  res.json(investments);
};

exports.delete = async (req, res) => {
  const { id } = req.params;
  const inv = await Investment.findOne({ where: { id, userId: req.user.id } });
  if (!inv) return res.status(404).json({ error: 'Investment not found' });
  await inv.destroy();
  res.status(204).send();
};


exports.getAll = async (req, res) => {
  res.json({ message: 'Get all investments' });
};

exports.create = async (req, res) => {
  res.json({ message: 'Create investment' });
};

exports.getById = async (req, res) => {
  res.json({ message: 'Get investment by ID' });
};

exports.update = async (req, res) => {
  res.json({ message: 'Update investment' });
};

exports.delete = async (req, res) => {
  res.json({ message: 'Delete investment' });
};
