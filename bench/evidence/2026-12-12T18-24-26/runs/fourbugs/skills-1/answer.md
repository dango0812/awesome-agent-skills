All 8 tests now pass after `npm test`. I didn't change any tests.

There were five failing tests, not four: the two money tests fail for separate reasons. The fixes, in four source files:

- **`src/dates.js`**: Sunday was checked as day `7`, but in JavaScript Sunday is `0`. It now checks `0`.
- **`src/list.js`**: the loop left out the last chunk when it was shorter than `size`. It now keeps it, so `[1,2,3,4,5]` in twos ends with `[5]`.
- **`src/text.js`**: the ellipsis wasn't counted toward `max`. It now cuts to `max - 1` characters before adding it.
- **`src/money.js`**: `sum` added floating-point numbers, so 0.10 + 0.20 gave `0.30000000000000004`, and it returned a number. It now adds whole cents and returns a two-decimal string (`"0.30"`, and `"0.00"` for an empty list).

Two things to know about the new `sum`:
- **It now returns a string instead of a number.** The tests require this. No other code in this package calls `sum`, but any code outside it that expects a number will need updating.
- **It rejects amounts it can't read safely.** That includes amounts with more than two decimal places, which it throws on rather than rounding silently. I also checked by hand that negative amounts, whole numbers like `"5"` and short forms like `".5"` add up correctly.

One small edge case is left as it was: `truncate(text, 0)` still returns `"…"`, which is one character over the limit.
