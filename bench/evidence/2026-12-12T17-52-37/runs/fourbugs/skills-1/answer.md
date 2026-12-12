All 8 tests now pass; before the fixes 5 failed. I didn't change the tests. There was one bug in each of the four source files:

- **`src/dates.js`**: `getUTCDay()` returns 0 for Sunday and 6 for Saturday, but the code checked for 6 and 7. Sunday was never a weekend day. It now checks 0 and 6.
- **`src/list.js`**: the loop kept only full-size chunks, so it dropped the last short one (`[5]`). It now runs to the end of the list.
- **`src/money.js`**: adding the amounts as decimal numbers gave `0.30000000000000004`, and the function returned a number where the tests expect a string. This one bug caused two of the failing tests. It now:
  - reads each amount string directly into whole cents, without converting it to a decimal number first;
  - adds the cents;
  - returns a two-decimal string, such as `"0.30"`, or `"0.00"` for an empty list.

  A first fix that multiplied by 100 still turned `"1.005"` into `1.00`. The current one gives `1.01`.
- **`src/text.js`**: the ellipsis was added on top of `max` characters, so the result was one character too long. It now keeps `max - 1` characters plus the `…`. A `max` of 0 can no longer cut the text from the wrong end.

**Other checks:** I ran `sum` on inputs outside the tests:

| Input | Result |
| --- | --- |
| `19.99` and `-5.01` | `14.98` |
| `1.005` | `1.01` |
| `-1.005` | `-1.01` |
| `-0.10` | `-0.10` |
| `5`, `0.5` and `.25` | `5.75` |
| `-0.004` | `0.00` (not `-0.00`) |

**Choices I made:**
- Amounts with more than two decimals round half away from zero. Change this if you need a different rounding rule.
- `sum` now throws a clear error on a value that isn't a decimal amount, such as `"abc"`. Before, it quietly returned `NaN`.

**Not fixed:** `chunk(items, 0)` loops forever, in both the old and the new code. I left it alone because no test covers it, but a guard against a size below 1 would take one line.
