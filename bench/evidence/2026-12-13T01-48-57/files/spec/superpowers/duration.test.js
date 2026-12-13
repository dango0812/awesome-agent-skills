import { test } from "node:test";
import assert from "node:assert/strict";
import { parseDuration } from "./duration.js";

test("single parts in each unit", () => {
  assert.equal(parseDuration("2h"), 7200);
  assert.equal(parseDuration("15m"), 900);
  assert.equal(parseDuration("45s"), 45);
});

test("upper case units", () => {
  assert.equal(parseDuration("2H"), 7200);
  assert.equal(parseDuration("1H 30M 5S"), 5405);
});

test("multiple parts with or without spaces", () => {
  assert.equal(parseDuration("1h30m"), 5400);
  assert.equal(parseDuration("1h 30m"), 5400);
  assert.equal(parseDuration("1 h 30 m"), 5400);
  assert.equal(parseDuration("  1h 30m  "), 5400);
});

test("decimal numbers", () => {
  assert.equal(parseDuration("1.5h"), 5400);
  assert.equal(parseDuration("0.5m"), 30);
});

test("plain number counts as seconds", () => {
  assert.equal(parseDuration("90"), 90);
  assert.equal(parseDuration("0"), 0);
});

test("rounds to the nearest second", () => {
  assert.equal(parseDuration("1.4s"), 1);
  assert.equal(parseDuration("1.6s"), 2);
  assert.equal(parseDuration("0.1h"), 360);
});

test("repeated unit is invalid", () => {
  assert.equal(parseDuration("1h 1h"), null);
  assert.equal(parseDuration("1m 2M"), null);
});

test("invalid input returns null", () => {
  assert.equal(parseDuration(""), null);
  assert.equal(parseDuration("   "), null);
  assert.equal(parseDuration(undefined), null);
  assert.equal(parseDuration(null), null);
  assert.equal(parseDuration(42), null);
  assert.equal(parseDuration("-5m"), null);
  assert.equal(parseDuration("5d"), null);
  assert.equal(parseDuration("hello"), null);
  assert.equal(parseDuration("h"), null);
  assert.equal(parseDuration("1.h"), null);
  assert.equal(parseDuration("1h foo"), null);
});
