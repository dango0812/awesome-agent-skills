import assert from "node:assert/strict";
import { test } from "node:test";
import { quote } from "./pricing.js";
import { calls } from "./api.js";

test("quotes a US order", async () => assert.equal((await quote("a1", "USD", "US")).total, 1100));

test("quotes a Japan order in yen after a US quote for the same product", async () => {
  await quote("a1", "USD", "US");
  assert.deepEqual(await quote("a1", "JPY", "JP"), { price: 150000, tax: 12000, total: 162000 });
});

test("keeps currency and region separate from each other", async () => {
  assert.deepEqual(await quote("b2", "USD", "JP"), { price: 500, tax: 6000, total: 6500 });
  assert.deepEqual(await quote("b2", "JPY", "US"), { price: 75000, tax: 50, total: 75050 });
});

test("still caches repeat quotes", async () => {
  await quote("b2", "JPY", "JP");
  const before = { ...calls };
  await quote("b2", "JPY", "JP");
  assert.deepEqual(calls, before);
});
