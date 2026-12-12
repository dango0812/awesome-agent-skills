import { test } from "node:test";
import assert from "node:assert/strict";
import { parseDuration } from "./duration.js";

test("single parts", () => {
  assert.equal(parseDuration("2h"), 7200);
  assert.equal(parseDuration("15m"), 900);
  assert.equal(parseDuration("45s"), 45);
});

test("upper case units", () => {
  assert.equal(parseDuration("2H"), 7200);
  assert.equal(parseDuration("1H 30M 5S"), 5405);
});

test("multiple parts with and without spaces", () => {
  assert.equal(parseDuration("1h30m"), 5400);
  assert.equal(parseDuration("1h 30m"), 5400);
  assert.equal(parseDuration("1 h 30 m"), 5400);
  assert.equal(parseDuration("  1h 30m  "), 5400);
  assert.equal(parseDuration("30m 1h"), 5400);
});

test("decimals", () => {
  assert.equal(parseDuration("1.5h"), 5400);
  assert.equal(parseDuration(".5m"), 30);
});

test("plain number counts as seconds", () => {
  assert.equal(parseDuration("90"), 90);
  assert.equal(parseDuration("0"), 0);
  assert.equal(parseDuration("2.5"), 3);
});

test("rounds to the nearest second", () => {
  assert.equal(parseDuration("1.4s"), 1);
  assert.equal(parseDuration("1.6s"), 2);
  assert.equal(parseDuration("0.01m"), 1);
});

test("invalid input returns null", () => {
  for (const bad of [
    "", "   ", undefined, null, 42, "-5", "-1h", "1h -30m", "5d", "1x",
    "1h 1h", "1h 2H", "abc", "h", "1h abc", "1.2.3h", "1.h", "1h 30", "1hh",
  ]) {
    assert.equal(parseDuration(bad), null, `expected null for ${JSON.stringify(bad)}`);
  }
});
