'use strict';

const express = require('express');
const orders = require('./routes/orders');
const customers = require('./routes/customers');
const payments = require('./routes/payments');

const app = express();
app.use(express.json());

app.get('/health', (req, res) => res.json({ ok: true }));
app.use('/orders', orders);
app.use('/customers', customers);
app.use('/payments', payments);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal error' });
});

module.exports = app;
