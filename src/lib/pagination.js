'use strict';

const MAX_LIMIT = 100;

// Turns ?page=&limit= into a LIMIT/OFFSET pair. Pages start at 1.
function paginate(query) {
  const limit = Math.min(Number(query.limit) || 20, MAX_LIMIT);
  const page = Math.max(Number(query.page) || 1, 1);
  return { limit, offset: (page - 1) * limit };
}

module.exports = { paginate, MAX_LIMIT };
