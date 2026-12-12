`parseDuration` in `duration.js` now does what the README describes, and all 11 tests pass (`node --test duration.test.js`, Node v24).

**What it handles:**
- Parts like `2h`, `15m`, `45s`, with upper-case units too.
- Spaces between parts and between the number and its unit are optional, so `1h30m`, `1h 30m` and `1 h 30 m` all work. Spaces at the start or end are ignored.
- Decimals work (`1.5h` → 5400), and a plain number on its own is seconds (`90` → 90).
- The total is rounded once at the end, with halves going up (`1.5s` → 2).
- It returns `null` for:
  - a repeated unit, including `1h 1H`
  - an empty or blank string, and any input that isn't a string
  - negative numbers
  - unknown units
  - leftover text, such as `1h abc`
  - numbers too large to count

**Where the README was open, I chose:**
- **A unitless number is accepted only as the whole input.** `90` is valid, but `1m 30` returns `null`. If `1m 30` should mean 90 seconds, that's a one-line change.
- **Units can come in any order,** so `30m 1h` is 5400. The README doesn't require hours, then minutes, then seconds.
- **Numbers need a digit on both sides of the decimal point.** `.5h`, `1.h`, `1e3` and `+1h` all return `null`.
- **Parts can only be separated by spaces.** Commas, as in `1h,30m`, are invalid.

I also added `duration.test.js`, since the project had no tests. It covers each README rule and the edge cases above.
