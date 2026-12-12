All 8 tests pass now, and I didn't touch the test files. You mentioned four failures, but `npm test` actually showed five. Two of them came from the same function, so there were four bugs to fix:

- **`src/dates.js`**: `isWeekend` treated 7 as Saturday, but `getUTCDay()` returns 0 for Sunday and 6 for Saturday. It now checks for 0 or 6.
- **`src/list.js`**: `chunk` dropped the last chunk when it was shorter than the others. It now keeps it.
- **`src/text.js`**: `truncate` added the ellipsis after cutting to `max` characters, so the result was one character too long. It now cuts to `max - 1` so the ellipsis fits within `max`.
- **`src/money.js`** (both failures): `sum` added the amounts as floating-point numbers, so 0.10 + 0.20 gave 0.30000000000000004, and it returned a number where the tests expect a string like `"0.30"`. It now adds in whole cents and returns a string with two decimal places, so an empty list gives `"0.00"`.

**Behaviour change in `sum`:** it now throws an error for input it can't read as money, such as more than two decimal places or text that isn't a number. Before, that input just produced a wrong or `NaN` result.

As an extra check outside the tests, mixed input with a negative, a whole number and one decimal place came out right: `["19.99","-20","5","0.5"]` gives `"5.49"`.
