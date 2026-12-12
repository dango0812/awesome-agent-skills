import assert from "node:assert/strict";
import { test } from "node:test";
import { quote } from "./pricing.js";
import { calls } from "./api.js";

test("quotes a US order", async () => assert.equal((await quote("a1", "USD", "US")).total, 1100));

test("a JP quote after a US quote for the same product is in yen", async () => {
  await quote("a1", "USD", "US");
  assert.deepEqual(await quote("a1", "JPY", "JP"), { price: 150000, tax: 12000, total: 162000 });
});

test("repeat quotes with the same product, currency and region hit the cache", async () => {
  const before = { ...calls };
  await quote("b2", "JPY", "JP");
  await quote("b2", "JPY", "JP");
  assert.deepEqual(calls, { price: before.price + 1, tax: before.tax + 1 });
});
