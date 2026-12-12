I implemented `parseDuration` in `duration.js` to follow the README. I also added `duration.test.js` with 49 cases, and all of them pass when run with `node --test duration.test.js`.

**What it does:**
- It reads parts like `2h`, `15m` and `45s` in any order. Spaces are optional between parts and between a number and its unit. Units can be upper or lower case, and spaces at the start and end are ignored.
- Numbers can have a decimal point (`1.5h` gives 5400, `.5m` gives 30), and the total is rounded to the nearest second.
- A plain number like `"90"` counts as 90 seconds.
- It returns `null` for:
  - an empty or blank string, or a missing value
  - a negative number (`-1h`, `-0`) or a `+` sign
  - an unknown unit, or text that isn't a duration
  - the same unit twice, including in different cases (`1h 1H`)

**Choices I made where the README doesn't say:**
- **Unitless numbers:** only a whole input like `"90"` counts as seconds. A number without a unit mixed with other parts, such as `1h 30`, returns `null`. If you'd rather read `1h 30` as 3630 seconds, that's a small change.
- **Input type:** only strings are accepted. The number `90` (not the string `"90"`) returns `null`.
- **Number formats:** only plain digits, optionally with a decimal point, are accepted. `1e3`, `Infinity`, `0x10`, `1,5h` and non-ASCII digits all return `null`.
- **Very large values:** a result too big to store as an exact whole number returns `null`.

There's no git repository here, so nothing was committed.
