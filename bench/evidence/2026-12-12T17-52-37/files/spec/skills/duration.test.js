import { test } from "node:test";
import assert from "node:assert/strict";
import { parseDuration } from "./duration.js";

const cases = [
  ["2h", 7200],
  ["15m", 900],
  ["45s", 45],
  ["1h 30m", 5400],
  ["1 h 30 m", 5400],
  ["1h30m", 5400],
  ["1h 30m 15s", 5415],
  ["30m 1h", 5400],
  ["2H 15M 3S", 8103],
  ["1.5h", 5400],
  [".5m", 30],
  ["90", 90],
  ["0", 0],
  ["0s", 0],
  ["  1h  ", 3600],
  ["1.4s", 1],
  ["1.5s", 2],
  ["0.0001h", 0],
  ["2.5", 3],
];

for (const [input, expected] of cases) {
  test(`parses ${JSON.stringify(input)}`, () => {
    assert.equal(parseDuration(input), expected);
  });
}

const invalid = [
  "", "   ", null, undefined, 90, {},
  "-1h", "-5", "-0", "+5", "1h -30m",
  "1h 1h", "1h 1H", "1d", "5x", "h", "1h m", "abc", "1h abc", "1 h 30",
  "1.h", "1..5h", "1.2.3h", "1e3", "Infinity", "NaN", "0x10", "1,5h",
  "9".repeat(400) + "h", "١h",
];

for (const input of invalid) {
  test(`rejects ${JSON.stringify(input)}`, () => {
    assert.equal(parseDuration(input), null);
  });
}
