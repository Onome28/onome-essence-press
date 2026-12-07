import { test } from 'node:test';
import assert from 'node:assert/strict';
import { priceOrder } from '../netlify/lib/order.js';

test('prices come from the menu, not the request', () => {
  const r = priceOrder([{ id: 'bo', qty: 2 }, { id: 'hp', qty: 1 }]);
  assert.equal(r.ok, true);
  assert.equal(r.totalNaira, 9000 * 2 + 7500);
});

test('rejects unknown products', () => {
  assert.equal(priceOrder([{ id: 'nope', qty: 1 }]).ok, false);
});

test('rejects bad quantities', () => {
  assert.equal(priceOrder([{ id: 'bo', qty: 0 }]).ok, false);
  assert.equal(priceOrder([{ id: 'bo', qty: 21 }]).ok, false);
  assert.equal(priceOrder([{ id: 'bo', qty: 1.5 }]).ok, false);
  assert.equal(priceOrder([{ id: 'bo', qty: '2' }]).ok, false);
});

test('rejects empty and oversized carts', () => {
  assert.equal(priceOrder([]).ok, false);
  assert.equal(priceOrder(Array.from({ length: 21 }, (_, i) => ({ id: 'bo', qty: i + 1 }))).ok, false);
});
