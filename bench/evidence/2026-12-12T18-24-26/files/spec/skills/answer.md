I've implemented `parseDuration` in `duration.js`, and it passes 44 out of 44 checks against the rules in the README.

It accepts each part as a number and a unit (`h`, `m`, `s`, upper or lower case), with or without spaces between them. The total is rounded to the nearest second. Bad input returns `null`: a missing value, something that isn't a string, an empty or blank string, a negative number, an unknown unit, a unit used twice, or any leftover text.

The checks are in a test file in my scratch folder, run with Node's built-in test runner. They cover every README example and the edge cases above, plus very large numbers and non-English digits, both of which return `null`. The project had no test setup, so I didn't add a test file to it. I can move the tests in if you want them kept.

The README leaves a few cases open, so I made these choices:
- **A bare number is seconds only when it is the whole input.** `"90"` gives 90, but `"1h 30"` returns `null` rather than guessing whether the 30 means minutes or seconds.
- **Parts can come in any order and don't need spaces.** `"30m 1h"` and `"1h30m"` both work.
- **Rounding applies to the total, not to each part.** So `"1.5"` gives 2 and `"0.01m"` gives 1.
- **Some number formats are accepted and some aren't.** `.5h` is accepted. `1.h`, `+5` and `1e3` are rejected as not being durations. `0` is valid and returns 0.
