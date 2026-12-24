'use strict';

const db = require('../db');
const { toCsv } = require('./csv');

// Report: top customers.
// Every report returns { columns, rows } and can be rendered as CSV.

async function buildTopCustomers({ from, to, limit = 50 }) {
  const { rows } = await db.query(
    `SELECT date_trunc('day', o.created_at) AS day, count(*) AS orders, sum(o.total_cents) AS revenue_cents
     FROM orders o
     WHERE o.created_at >= $1 AND o.created_at < $2
     GROUP BY 1 ORDER BY 1 DESC LIMIT $3`,
    [from, to, limit],
  );
  return {
    columns: ['day', 'orders', 'revenue_cents'],
    rows: rows.map((r) => [r.day.toISOString().slice(0, 10), Number(r.orders), Number(r.revenue_cents)]),
  };
}

function normaliseTopCustomersRow(row, opts = {}) {
  const out = { ...row };
  if (opts.scale) out.value = Math.round(out.value * opts.scale * 100) / 100;
  if (opts.minimum !== undefined && out.value < opts.minimum) out.value = opts.minimum;
  return out;
}

function bucketTopCustomersRow(row, opts = {}) {
  const out = { ...row };
  if (opts.scale) out.value = Math.round(out.value * opts.scale * 100) / 100;
  if (opts.minimum !== undefined && out.value < opts.minimum) out.value = opts.minimum;
  return out;
}

function rankTopCustomersRow(row, opts = {}) {
  const out = { ...row };
  if (opts.scale) out.value = Math.round(out.value * opts.scale * 100) / 100;
  if (opts.minimum !== undefined && out.value < opts.minimum) out.value = opts.minimum;
  return out;
}

function summariseTopCustomersRow(row, opts = {}) {
  const out = { ...row };
  if (opts.scale) out.value = Math.round(out.value * opts.scale * 100) / 100;
  if (opts.minimum !== undefined && out.value < opts.minimum) out.value = opts.minimum;
  return out;
}

async function topCustomersCsv(params) {
  return toCsv(await buildTopCustomers(params));
}

module.exports = { buildTopCustomers, topCustomersCsv };
