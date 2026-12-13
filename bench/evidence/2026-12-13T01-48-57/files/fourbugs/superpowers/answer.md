I fixed all four bugs in the code under `src/`, without touching the tests. `npm test` now passes all 8 tests.

- **`src/dates.js`**: `isWeekend` treated day `7` as a weekend day, but `getUTCDay()` only returns 0–6, with 0 for Sunday. So Sundays were never counted. It now checks for `0` or `6`.
- **`src/list.js`**: `chunk` only kept full-size groups, so a shorter last group was dropped. It now loops while `i < items.length`, which keeps it: `[1,2,3,4,5]` in twos gives `[[1,2],[3,4],[5]]`.
- **`src/money.js`**: `sum` added the amounts as decimals, which caused rounding errors like `0.30000000000000004`, and it returned a number. The tests expect a string with two decimal places. It now adds whole cents and returns a string like `"0.30"`, and `"0.00"` for an empty list. Negative totals get a leading `-`.
- **`src/text.js`**: `truncate` added the `…` after cutting to `max` characters, so the result was one character too long. It now cuts to `max - 1`, so the ellipsis counts toward the limit.

The `sum` change affects anything else that calls it, since it now returns a string instead of a number.
