import assert from "node:assert/strict";
import { test } from "node:test";
import { total } from "./cart.js";

test("sums items", () => assert.equal(total([{ price: 500, qty: 2 }, { price: 250, qty: 1 }]), 1250));
test("applies a discount to one item", () => assert.equal(total([{ price: 1000, qty: 1 }], { percent: 10 }), 900));
test("applies a discount to every item, whatever the order", () => {
  assert.equal(total([{ price: 1500, qty: 1 }, { price: 1000, qty: 1 }], { percent: 10 }), 2250);
  assert.equal(total([{ price: 1000, qty: 1 }, { price: 1500, qty: 1 }], { percent: 10 }), 2250);
});
test("applies a discount across quantities", () => assert.equal(total([{ price: 500, qty: 2 }, { price: 250, qty: 1 }], { percent: 10 }), 1125));
test("empty cart with a discount is zero", () => assert.equal(total([], { percent: 10 }), 0));
