import test from 'node:test';
import assert from 'node:assert/strict';
import {cartHasGrapes, grapeBlockReason, shippingStates} from '../app/lib/grape-shipping.js';

const line = (id) => ({merchandise: {id: 'gid://shopify/ProductVariant/' + id}});
const cart = (...nodes) => ({lines: {nodes}});

test('each grape alone and mixed, then removal', () => {
  const other = line('1234');
  for (const id of ['67697738973555', '67697780719987', '67711385370995']) {
    assert.ok(cartHasGrapes(cart(line(id))));
    assert.ok(cartHasGrapes(cart(other, line(id))));
  }
  assert.equal(cartHasGrapes(cart(other)), false);
  assert.equal(cartHasGrapes(null), false);
});

test('grape checkout requires an eligible US destination', () => {
  assert.equal(new Set(shippingStates).size, 51);
  for (const state of ['CA', 'OR', 'NY', 'ID']) {
    assert.match(grapeBlockReason(state), /Remove grape cuttings/);
  }
  for (const state of ['', 'ZZ', 'AK', 'HI', 'WY']) assert.ok(grapeBlockReason(state));
  for (const state of ['WA', 'TX', 'DC']) assert.equal(grapeBlockReason(state), '');
  assert.equal(shippingStates.filter((state) => !grapeBlockReason(state)).length, 44);
});
