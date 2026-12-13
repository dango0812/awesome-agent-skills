I've implemented `parseDuration` in `duration.js` following the README. I checked it with 24 quick cases (including `1.5h` → 5400, `1 h 30 m` → 5400, `1h 1h` → null, `-5` → null and non-string input → null), and all passed. The project has no test suite or test file, so those checks aren't saved anywhere.

How it works:
- Any input that isn't a string, or is empty after trimming, returns `null`.
- Upper case is accepted, and the result is rounded to the nearest second.
- A bare number like `90` or `2.6` is read as seconds.
- Otherwise the input must be a series of number-and-unit parts, with `h`, `m` or `s` as the unit and spaces allowed anywhere between parts.
- An unknown unit, a repeated unit, a minus sign or any stray text returns `null`.

The README left four cases open, so I made these choices:
- **Unitless number mixed with units:** `1h 30` is rejected. I read "a plain number with no unit" as meaning the whole input. The other reading would add 30 seconds; that's a one-line change if you want it.
- **Part order:** `30m 1h` is accepted, since the README only forbids repeating a unit.
- **Leading dot:** `.5h` is accepted.
- **Trailing dot:** `1.h` is rejected.
