'use strict';

function escape(v) {
  const s = v === null || v === undefined ? '' : String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

function toCsv({ columns, rows }) {
  return [columns.map(escape).join(','), ...rows.map((r) => r.map(escape).join(','))].join('\n') + '\n';
}

module.exports = { toCsv, escape };
