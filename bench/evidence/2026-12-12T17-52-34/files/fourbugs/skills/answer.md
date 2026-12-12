All 8 tests pass now; before the fixes, 3 passed and 5 failed. You said four places, and that's right: there were four bugs, one in each source file. The money bug just caused two of the failing tests. I didn't touch the tests.

- **`src/dates.js`**: `isWeekend` compared the day number to `7`, but `getUTCDay()` gives 0–6, so Sunday never counted. It now checks for `0` (Sunday) or `6` (Saturday).
- **`src/list.js`**: `chunk` stopped before a short last group, so `[5]` was dropped. The loop now runs until the end of the list (`i < items.length`).
- **`src/text.js`**: `truncate` kept `max` characters and then added the "…", making the result one character too long. It now keeps `max - 1` characters plus the "…". It also no longer breaks when `max` is 0.
- **`src/money.js`**: `sum` added plain decimal numbers, so `0.10 + 0.20` came out as `0.30000000000000004`, and it returned a number. The tests expect a string like `"0.30"`. It now adds whole cents and returns a two-decimal string, so an empty list gives `"0.00"`.

I also checked `sum` on cases the tests don't cover:
- `["19.99","0.10"]` gives `"20.09"`.
- Negatives work: `["-1.05","0.5"]` gives `"-0.55"`.
- Whole numbers work: `["5"]` gives `"5.00"`.

One limit: `sum` expects at most two decimal places. An amount like `"1.005"` gets rounded, and because of how computers store decimals it comes out as `"1.00"`, not `"1.01"`.
