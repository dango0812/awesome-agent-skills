I've implemented `parseDuration` in `duration.js` following the rules in README.md, and it passed all 31 checks I ran against it.

**What it handles:**
- **Units:** `h`, `m` and `s`, in upper or lower case, such as `2H 3M 4S`.
- **Spacing:** spaces are optional between parts and between the number and its unit, so `1h30m`, `1h 30m` and `1 h 30 m` all work.
- **Decimals:** `1.5h` returns 5400.
- **Plain numbers:** a number with no unit counts as seconds, so `90` returns 90.
- **Rounding:** results are rounded to the nearest second, so `0.4s` is 0 and `0.5s` is 1.
- **Invalid input returns `null`:** an empty or all-space string, a missing or non-string value, a negative number, an unknown unit like `5d`, a unit used twice (including `1h 1H`), text that isn't a duration, and a number too large to hold.

**Choices I made where the README doesn't say:**
- **Unitless number mixed with parts:** a plain number only counts as seconds when it is the whole input. `1h 30` returns `null`, not 3630. This is the main one to confirm.
- **Order:** parts can come in any order, so `30m 1h` is 5400.
- **Decimal forms:** `.5h` is accepted. `1.h` and `1e3` are not.

The test script is in my scratch folder, not in the project, because the project has no test setup.
