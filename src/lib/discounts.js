'use strict';

const CODES = {
  WELCOME10: 10,
  SPRING20: 20,
  VIP30: 30,
};

// Returns the discounted total in cents.
function applyDiscount(totalCents, code) {
  const percent = CODES[code];
  if (percent === undefined) return totalCents;
  return Math.round(totalCents * (1 - percent));
}

module.exports = { applyDiscount, CODES };
