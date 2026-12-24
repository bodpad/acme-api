'use strict';

const express = require('express');
const db = require('../db');
const { paginate } = require('../lib/paginate');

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

const TAX_RATE = 0.2;

router.get('/:id/total', async (req, res, next) => {
  try {
    const { rows } = await db.query('SELECT items FROM orders WHERE id = $1', [req.params.id]);
    const items = rows[0].items;
    const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
    const tax = Math.round(subtotal * TAX_RATE * 100) / 100;
    res.json({ subtotal, tax, total: subtotal + tax });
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

module.exports = router;
