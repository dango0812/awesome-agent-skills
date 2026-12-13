All 8 tests pass now, and I didn't touch any test file. There were actually five failing tests, not four: they were spread across the four source files, and `money.js` had two of them.

- **`src/dates.js`**: `isWeekend` checked for Saturday and day `7`, but `getUTCDay()` only returns 0–6. It never matched Sunday (0). It now checks `0 || 6`.
- **`src/list.js`**: `chunk` only kept full-size chunks, so the last short one was dropped. The loop now runs until `i < items.length`.
- **`src/money.js`**: `sum` added floating-point numbers, giving `0.30000000000000004`, and returned a number instead of a string like `"0.30"`. It now converts each amount to whole cents, adds those exactly, and returns a two-decimal string, so an empty list gives `"0.00"`. It also handles negative amounts and inputs like `"5"` or `".5"`, and throws on anything that isn't a valid amount.
- **`src/text.js`**: `truncate` kept `max` characters and then added the `…`, so the result was one character too long. It now keeps `max - 1` characters so the ellipsis fits within `max`.

One behaviour change in `sum`: amounts with more than two decimal places (e.g. `"1.005"`) are now rejected with an error. Before, they were silently added as floats.
