import assert from 'node:assert/strict';
import { test } from 'node:test';
import { advanceDemo, demoSteps, sampleOrder, splitAccounts, stationOrders, total } from '../src/shared/marketing/restaurante-flow-demo.mjs';

test('the sample order totals 9500', () => {
  assert.equal(sampleOrder.length, 4);
  assert.equal(total, 9500);
});
test('station separation includes each line exactly once', () => {
  assert.deepEqual(stationOrders.map(({ station, lines }) => [station, lines.map(({ id }) => id)]), [
    ['Cocina', ['A1', 'B1']], ['Bebidas', ['A2', 'B2']],
  ]);
});
test('the split uses only the selected person consumption', () => {
  assert.deepEqual(splitAccounts.map(({ person, total }) => [person, total]), [['A', 4500], ['B', 5000]]);
  assert.deepEqual(splitAccounts.flatMap(({ lines }) => lines.map(({ id }) => id)).sort(), sampleOrder.map(({ id }) => id).sort());
  assert.equal(splitAccounts.reduce((sum, account) => sum + account.total, 0), total);
});
test('the walk is bounded: no further charge or repeated stage', () => {
  assert.equal(demoSteps.length, 4);
  assert.deepEqual([0, 1, 2, 3].map(advanceDemo), [1, 2, 3, 3]);
});
