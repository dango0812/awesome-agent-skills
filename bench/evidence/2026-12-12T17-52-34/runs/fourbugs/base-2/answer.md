All 8 tests pass now, and I didn't change any test files. There were actually five failing tests, not four. The money module had two, and a dates test was cut off the top of the output I first looked at.

- **`src/dates.js`**: `getUTCDay()` gives 0 for Sunday and 6 for Saturday, but the code checked for 6 or 7, so Sunday never counted as a weekend. It now checks for 6 or 0.
- **`src/list.js`**: `chunk` stopped before the last chunk if that chunk was shorter than `size`, so `[5]` was dropped. It now loops while `i < items.length`.
- **`src/money.js`**: `sum` added numbers directly, which gave `0.30000000000000004`, and it returned a number when the tests expect a string. It now adds everything up as whole cents and returns a two-decimal string, like `"0.30"` or `"0.00"`.
- **`src/text.js`**: `truncate` kept `max` characters and then added the "…", so the result was one character too long. It now keeps `max - 1` characters, so the total length is `max` including the "…".

One thing to know: `sum` now returns a string instead of a number, because that's what the tests expect. Any code that does arithmetic with its result will need to convert it first.
