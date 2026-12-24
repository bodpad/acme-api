'use strict';

const { validate, required } = require('../src/middleware/validate');

test('answers 400 with the failing fields', () => {
  const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };
  const next = jest.fn();
  validate({ name: required })({ body: {} }, res, next);
  expect(res.status).toHaveBeenCalledWith(400);
  expect(res.json).toHaveBeenCalledWith({ error: 'Invalid request', fields: { name: 'is required' } });
  expect(next).not.toHaveBeenCalled();
});
