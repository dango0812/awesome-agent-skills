import assert from "node:assert/strict";
import { test } from "node:test";
import { quote } from "./pricing.js";
import { calls } from "./api.js";

test("quotes a US order", async () => assert.equal((await quote("a1", "USD", "US")).total, 1100));

test("a Japan quote after a US quote is in yen with JP tax", async () => {
  await quote("a1", "USD", "US");
  assert.deepEqual(await quote("a1", "JPY", "JP"), { price: 150000, tax: 12000, total: 162000 });
});

test("a US quote after a Japan quote is still in dollars", async () => {
  await quote("b2", "JPY", "JP");
  assert.deepEqual(await quote("b2", "USD", "US"), { price: 500, tax: 50, total: 550 });
});

test("repeat quotes for the same product, currency and region are cached", async () => {
  await quote("a1", "JPY", "JP");
  const before = { ...calls };
  await quote("a1", "JPY", "JP");
  assert.deepEqual(calls, before);
});
