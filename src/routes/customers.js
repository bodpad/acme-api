'use strict';

const express = require('express');
const db = require('../db');
const { validate, required, email } = require('../middleware/validate');

const router = express.Router();

router.get('/:id', async (req, res, next) => {
  try {
    const { rows } = await db.query('SELECT id, name, email FROM customers WHERE id = $1', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ error: 'Customer not found' });
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
});

router.post('/', validate({ name: required, email }), async (req, res, next) => {
  try {
    const { name, email: address } = req.body;
    const { rows } = await db.query(
      'INSERT INTO customers (name, email) VALUES ($1, $2) RETURNING id',
      [name, address],
    );
    res.status(201).json({ id: rows[0].id });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
