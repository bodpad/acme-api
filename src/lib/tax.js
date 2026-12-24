'use strict';

const countries = require('../data/countries.json');

const BY_CODE = new Map(countries.map((c) => [c.code, c]));

function taxFor(countryCode, netCents) {
  const c = BY_CODE.get(String(countryCode).toUpperCase());
  if (!c) throw new Error(`Unknown country ${countryCode}`);
  return Math.round(netCents * c.vatRate);
}

module.exports = { taxFor, BY_CODE };
