'use strict';

const express = require('express');
const db = require('../db');
const { paginate } = require('../lib/paginate');
const { applyDiscount } = require('../lib/discounts');

const router = express.Router();

router.get('/', async (req, res, next) => {
  try {
    const { limit, offset } = paginate(req.query);
    const { rows } = await db.query(
      'SELECT id, customer_id, status, created_at FROM orders ORDER BY created_at DESC LIMIT $1 OFFSET $2',
      [limit, offset],
    );
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const { rows } = await db.query('SELECT * FROM orders WHERE id = $1', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ error: 'Order not found' });
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const { customerId, items } = req.body;
    if (!customerId || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'customerId and items are required' });
    }
    const { rows } = await db.query(
      'INSERT INTO orders (customer_id, items, status) VALUES ($1, $2, $3) RETURNING id',
      [customerId, JSON.stringify(items), 'new'],
    );
    res.status(201).json({ id: rows[0].id });
  } catch (err) {
    next(err);
  }
});

router.post('/:id/discount', async (req, res, next) => {
  try {
    const { rows } = await db.query('SELECT total_cents FROM orders WHERE id = $1', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ error: 'Order not found' });
    const total = applyDiscount(rows[0].total_cents, req.body.code);
    await db.query('UPDATE orders SET total_cents = $1 WHERE id = $2', [total, req.params.id]);
    res.json({ totalCents: total });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
