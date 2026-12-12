I implemented `parseDuration` in `duration.js` following the README. All 26 test cases I wrote passed when run with Node. The project has no test suite, so I kept the script in my scratch folder rather than adding it.

How it handles input:
- **Parts:** each part is a number and a unit (`h`, `m`, `s`, upper or lower case). Spaces are allowed between parts and between the number and unit. `1h30m` with no spaces also works.
- **Decimals:** numbers can have decimals, so `1.5h` gives 5400 and `.5m` gives 30. The total is rounded to the nearest second.
- **Plain numbers:** a number with no unit counts as seconds, so `"90"` gives 90.
- **Returns `null`:** for an empty or whitespace-only string, a missing value, negatives, unknown units, a unit used twice (`1h 1H`), and any other text.

The README didn't settle three cases, so I chose:
- **Unitless numbers only on their own.** `"1h 30"` returns `null` instead of 3630, because the README says each part has a unit. If you'd rather treat the trailing 30 as seconds, that's a small change.
- **Only strings are accepted.** Passing the number `90` returns `null`, since the README describes parsing text.
- **Dangling decimal points are rejected.** `1.h` and commas between parts (`1h,30m`) return `null`.
