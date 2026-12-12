All 8 tests pass now. Before the fix 5 tests failed, not 4, because `money.js` had two failing tests. The bugs were in four files, and I didn't touch the tests.

- **`src/dates.js`**: `isWeekend` checked for day `7`, which `getUTCDay()` never returns. Sunday is `0`, so Sundays weren't counted as weekend days. It now checks `0 || 6`.
- **`src/list.js`**: `chunk` stopped looping when fewer than `size` items were left, so it dropped the last short chunk. The loop now runs while `i < items.length`.
- **`src/text.js`**: `truncate` kept `max` characters and then added the ellipsis, so the result was one character too long. It now keeps `max - 1` characters plus `…`.
- **`src/money.js`**: `sum` added the amounts as floats, giving `0.30000000000000004`, and returned a number when the tests expect a string. It now parses each decimal string into whole cents with BigInt, adds them exactly, and returns a two-decimal string like `"0.30"` or `"0.00"`.

**Behaviour changes to check:**
- **Return type:** `sum` now returns a string instead of a number, which is what the tests require. Any existing callers that expect a number will need updating.
- **Invalid amounts:** `sum` now throws on an amount it can't read, such as `"abc"` or anything with more than two decimal places. Before, it would quietly return `NaN`.

I also tried negative and mixed inputs by hand: `["19.99","-20","5","0.5"]` gives `"5.49"` and `["-0.25"]` gives `"-0.25"`.
