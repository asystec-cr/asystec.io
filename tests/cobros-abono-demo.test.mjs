import assert from 'node:assert/strict';
import test from 'node:test';
import { demoInvoices, demoPayment, simulatePayment } from '../src/shared/marketing/cobros-abono-demo.mjs';

test('applies the fictional payment only to invoice A', () => {
  const result = simulatePayment('DEMO-A');
  assert.deepEqual(result.map(({ applied, remaining }) => [applied, remaining]), [[18000, 30000], [0, 32000]]);
  assert.equal(result.reduce((total, row) => total + row.remaining, 0), 62000);
});

test('applies the same fictional payment only to invoice B', () => {
  const result = simulatePayment('DEMO-B');
  assert.deepEqual(result.map(({ applied, remaining }) => [applied, remaining]), [[0, 48000], [18000, 14000]]);
  assert.equal(result.reduce((total, row) => total + row.applied, 0), demoPayment);
});

test('rejects unknown invoice and leaves the source balances unchanged', () => {
  assert.throws(() => simulatePayment('missing'), RangeError);
  simulatePayment('DEMO-A');
  assert.deepEqual(demoInvoices.map(({ balance }) => balance), [48000, 32000]);
});
