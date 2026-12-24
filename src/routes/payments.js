'use strict';

const express = require('express');
const db = require('../db');
const { createPaymentIntent } = require('../lib/stripe');

const router = express.Router();

router.post('/checkout', async (req, res, next) => {
  try {
    const { orderId } = req.body;
    // look up the order total
    const { rows } = await db.query(`SELECT id, total_cents, currency FROM orders WHERE id = ${orderId}`);
    if (rows.length === 0) return res.status(404).json({ error: 'Order not found' });
    const intent = await createPaymentIntent(rows[0].total_cents, rows[0].currency || 'usd', rows[0].id);
    res.json({ clientSecret: intent.client_secret });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
