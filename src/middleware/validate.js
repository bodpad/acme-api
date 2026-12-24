'use strict';

// schema: { field: (value) => true | 'error message' }
function validate(schema) {
  return (req, res, next) => {
    const fields = {};
    for (const [name, check] of Object.entries(schema)) {
      const result = check(req.body ? req.body[name] : undefined);
      if (result !== true) fields[name] = result;
    }
    if (Object.keys(fields).length > 0) {
      return res.status(400).json({ error: 'Invalid request', fields });
    }
    next();
  };
}

const required = (value) => (value !== undefined && value !== null && value !== '') || 'is required';
const nonEmptyArray = (value) => (Array.isArray(value) && value.length > 0) || 'must be a non-empty array';
const email = (value) => (typeof value === 'string' && /^[^@\s]+@[^@\s]+$/.test(value)) || 'must be an email';

module.exports = { validate, required, nonEmptyArray, email };
