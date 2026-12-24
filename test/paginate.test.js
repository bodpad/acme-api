'use strict';

const { paginate, MAX_LIMIT } = require('../src/lib/paginate');

describe('paginate', () => {
  test('defaults to page 1, 20 per page', () => {
    expect(paginate({})).toEqual({ limit: 20, offset: 0 });
  });

  test('computes the offset from the page', () => {
    expect(paginate({ page: '3', limit: '10' })).toEqual({ limit: 10, offset: 20 });
  });

  test('caps the limit', () => {
    expect(paginate({ limit: '1000' }).limit).toBe(MAX_LIMIT);
  });

  test('treats page 0 and negative pages as page 1', () => {
    expect(paginate({ page: '0' }).offset).toBe(0);
    expect(paginate({ page: '-4' }).offset).toBe(0);
  });

  test('ignores non-numeric input', () => {
    expect(paginate({ page: 'abc', limit: 'x' })).toEqual({ limit: 20, offset: 0 });
  });
});
