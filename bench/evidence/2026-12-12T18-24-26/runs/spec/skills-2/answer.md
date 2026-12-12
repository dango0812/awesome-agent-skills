I've implemented `parseDuration` in `duration.js` following the README, and all 8 tests pass (`node --test duration.test.js`).

It handles every rule in the README:
- **Units:** `h`, `m` and `s`, in upper or lower case.
- **Spaces:** optional between parts and between a number and its unit, so `1h30m`, `1h 30m` and `1 h 30 m` all work.
- **Decimals:** `1.5h` returns 5400.
- **Plain number:** a number with no unit counts as seconds.
- **Rounding:** the result is rounded to the nearest second.
- **Repeated units:** `1h 1h` is rejected.
- **Invalid input returns `null`:** an empty or missing value, anything that isn't a string, a negative number, an unknown unit, or text that isn't a duration.

The README doesn't cover a few cases, so I made these choices:
- **Plain number mixed with units:** a number without a unit is only accepted when it is the whole input. `90` gives 90 seconds, but `1h 30` returns `null`, since the trailing number could mean minutes or seconds.
- **Order of parts:** parts can come in any order, so `30m 1h` works.
- **Number formats:** `.5m` is accepted. `1.h`, `+1h` and exponent forms like `1e3s` are rejected.
- **Very large numbers:** if the total overflows to Infinity, the result is `null`.

I also added a new file, `duration.test.js`, which covers all of these cases using Node's built-in test runner.
