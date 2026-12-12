`npm test` now passes all 8 tests. I fixed four bugs in `src/` and didn't touch the tests.

1. **`src/dates.js`**: `isWeekend` checked for day 7, but `getUTCDay()` runs from 0 (Sunday) to 6 (Saturday), so Sunday was never a weekend day. It now checks for 0 or 6.
2. **`src/list.js`**: `chunk` dropped the last chunk when it was shorter than the others (`[5]` went missing). The loop now runs while `i < items.length`, and an empty list still gives `[]`.
3. **`src/text.js`**: `truncate` added the ellipsis after keeping `max` characters, so the result was one character too long. It now keeps `max - 1` characters and adds the ellipsis.
4. **`src/money.js`**: `sum` added floating-point numbers, so `0.10 + 0.20` came out as `0.30000000000000004`, and it returned a number while the tests expect a string. It now rounds each amount to whole cents, adds the cents, and returns a two-decimal string such as `"0.30"`, or `"0.00"` for an empty list. I also checked a few cases by hand: `["19.99","0.01"]` gives `20.00`, `["-0.10","0.05"]` gives `-0.05`, and `["-0.005"]` gives `0.00`, not `-0.00`.

**Things to know:**
- **`sum` now returns a string instead of a number**, because that's what the tests require. Any code that does maths on its result will need to convert it first. Nothing else in this package calls `sum`.

**Edge cases I left alone** (they're outside what the tests cover):
- **Amounts with more than two decimals:** `sum` rounds each one to the nearest cent. JavaScript rounding means `"1.005"` becomes `1.00`.
- **Blank or non-numeric amounts:** `sum` treats `""` as 0, and something like `"abc"` gives `"NaN.NaN"`. If you'd rather it raise an error on bad input, that's a small addition.
- **Emoji in `truncate`:** it cuts by character count, so it can split an emoji in half. For example, `truncate("ab👍cd", 4)` leaves half of the 👍.
- **`chunk` with a size of 0 or less:** it still loops forever, as it did before.
