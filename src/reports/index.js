'use strict';

const express = require('express');

const dailySales = require('./daily-sales');
const topCustomers = require('./top-customers');
const refundRate = require('./refund-rate');
const orderStatus = require('./order-status');
const revenueByCountry = require('./revenue-by-country');
const averageBasket = require('./average-basket');

const router = express.Router();

const REPORTS = {
  'daily-sales': dailySales,
  'top-customers': topCustomers,
  'refund-rate': refundRate,
  'order-status': orderStatus,
  'revenue-by-country': revenueByCountry,
  'average-basket': averageBasket,
};

router.get('/:name', async (req, res, next) => {
  try {
    const report = REPORTS[req.params.name];
    if (!report) return res.status(404).json({ error: 'Unknown report' });
    const [build, csv] = Object.values(report);
    const params = { from: req.query.from, to: req.query.to, limit: Number(req.query.limit) || 50 };
    if (req.query.format === 'csv') return res.type('text/csv').send(await csv(params));
    res.json(await build(params));
  } catch (err) {
    next(err);
  }
});

module.exports = router;
