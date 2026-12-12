All 8 tests pass now. I didn't touch the tests. There were four bugs, one per file, and they caused five test failures because the `money.js` bug broke two tests.

- **`src/dates.js`**: `isWeekend` checked for day `7`, but `getUTCDay()` only returns 0 to 6. It now checks `0` (Sunday) and `6` (Saturday).
- **`src/list.js`**: `chunk` stopped as soon as fewer than `size` items were left, so it dropped the last short chunk. It now loops while `i < items.length`.
- **`src/money.js`**: `sum` added the amounts as floating-point numbers, which gave `0.30000000000000004`. It now adds them as whole cents and returns a two-decimal string such as `"0.30"`.
- **`src/text.js`**: `truncate` kept `max` characters and then added the ellipsis, so the result was one character too long. It now keeps `max - 1` characters, so the ellipsis counts toward the limit.

**Breaking change:** `sum` now returns a string (`"0.30"`, `"0.00"`) where it used to return a number, because that's what the tests expect. Any code that does arithmetic on its result will need updating.
