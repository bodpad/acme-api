'use strict';

const request = require('supertest');

jest.mock('../src/db', () => ({ query: jest.fn() }));
const db = require('../src/db');
const app = require('../src/app');

beforeEach(() => db.query.mockReset());

describe('GET /orders', () => {
  test('lists orders with default paging', async () => {
    db.query.mockResolvedValue({ rows: [] });
    const res = await request(app).get('/orders');
    expect(res.status).toBe(200);
    expect(db.query.mock.calls[0][1]).toEqual([20, 0]);
  });

  test('caps limit at 100', async () => {
    db.query.mockResolvedValue({ rows: [] });
    const res = await request(app).get('/orders?limit=500');
    expect(res.status).toBe(200);
    expect(db.query.mock.calls[0][1]).toEqual([100, 0]);
  });

  test('second page skips the first', async () => {
    db.query.mockResolvedValue({ rows: [] });
    const res = await request(app).get('/orders?page=2');
    expect(res.status).toBe(200);
    expect(db.query.mock.calls[0][1]).toEqual([20, 20]);
  });

  test('treats page 0 as page 1', async () => {
    db.query.mockResolvedValue({ rows: [] });
    const res = await request(app).get('/orders?page=0');
    expect(res.status).toBe(200);
    expect(db.query.mock.calls[0][1]).toEqual([20, 0]);
  });

  test('ignores a non-numeric limit', async () => {
    db.query.mockResolvedValue({ rows: [] });
    const res = await request(app).get('/orders?limit=abc');
    expect(res.status).toBe(200);
    expect(db.query.mock.calls[0][1]).toEqual([20, 0]);
  });

});

describe('GET /orders/:id', () => {
  test('404 when missing', async () => {
    db.query.mockResolvedValue({ rows: [] });
    const res = await request(app).get('/orders/42');
    expect(res.status).toBe(404);
  });

  test('returns the order', async () => {
    db.query.mockResolvedValue({ rows: [{ id: 42, status: 'new' }] });
    const res = await request(app).get('/orders/42');
    expect(res.body).toEqual({ id: 42, status: 'new' });
  });
});

describe('POST /orders', () => {
  test('rejects a missing customerId', async () => {
    const res = await request(app).post('/orders').send({ items: [{ sku: 'W1' }] });
    expect(res.status).toBe(400);
    expect(db.query).not.toHaveBeenCalled();
  });

  test('rejects empty items', async () => {
    const res = await request(app).post('/orders').send({ customerId: 1, items: [] });
    expect(res.status).toBe(400);
    expect(db.query).not.toHaveBeenCalled();
  });

  test('rejects items that are not an array', async () => {
    const res = await request(app).post('/orders').send({ customerId: 1, items: 'W1' });
    expect(res.status).toBe(400);
    expect(db.query).not.toHaveBeenCalled();
  });

  test('creates an order', async () => {
    db.query.mockResolvedValue({ rows: [{ id: 7 }] });
    const res = await request(app).post('/orders').send({ customerId: 1, items: [{ sku: 'W1', qty: 2 }] });
    expect(res.status).toBe(201);
    expect(res.body).toEqual({ id: 7 });
  });

  test('500 when the database fails', async () => {
    db.query.mockRejectedValue(new Error('boom'));
    jest.spyOn(console, 'error').mockImplementation(() => {});
    const res = await request(app).post('/orders').send({ customerId: 1, items: [{ sku: 'W1' }] });
    expect(res.status).toBe(500);
  });
});
