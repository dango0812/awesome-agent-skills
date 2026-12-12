All 8 tests pass now; before the fix 5 failed. Four bugs caused them, and I didn't touch the tests.

- **`src/dates.js`**: Sunday never counted as a weekend day. The code checked for day `7`, but JavaScript numbers Sunday as `0`. It now checks for `0` or `6`.
- **`src/list.js`**: `chunk` dropped the last short chunk, so `[1,2,3,4,5]` in twos lost the `[5]`. It now keeps going until every item is used.
- **`src/money.js`**: this one bug caused two of the failures. `sum` added the amounts as decimal numbers, so `0.10 + 0.20` came out as `0.30000000000000004`, and it returned a number when the tests expect a string. It now adds whole cents and returns a two-decimal string such as `"0.30"` or `"0.00"`. **This changes what `sum` returns, so any code that uses the result as a number will need updating.**
- **`src/text.js`**: `truncate` didn't count the "…" toward the limit, so the result was one character too long. It now keeps `max - 1` characters plus the "…". If `max` is 0 or less, it returns an empty string instead of a bare "…".

I also tried a few cases outside the tests: a negative total (`-1.05 + 0.5` gives `-0.55`), whole amounts (`"5"` gives `5.00`), and Saturday counting as a weekend day. All worked. One limit: `sum` expects at most two decimal places. An input like `"1.005"` rounds to `1.00`, not `1.01`.
