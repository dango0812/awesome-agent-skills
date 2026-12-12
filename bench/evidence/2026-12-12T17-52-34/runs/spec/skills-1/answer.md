`parseDuration` in `duration.js` now works as the README describes. I added `duration.test.js` with tests for every rule in the README, and all 7 tests pass (`node --test duration.test.js`).

The README left a few things open, so I made these calls:

- **Number with no unit:** it counts as seconds only when it's the whole input, like `"90"`. Something like `"1h 30"` returns `null`. The README could also be read as treating the `30` as seconds; that's a one-line change if you prefer it.
- **Unit order:** parts can come in any order, so `"30m 1h"` returns 5400.
- **Decimal forms:** `".5m"` is accepted (30 seconds). `"1."` is not.
- **Spacing:** spaces at the start and end are ignored, and parts can be written without spaces between them, as in `"1h30m"`.
- **Repeated units:** case doesn't matter, so `"1h 2H"` is invalid like `"1h 1h"`.
- **Non-text input:** anything that isn't text, such as `42`, returns `null`.
- **Rounding:** rounding happens on the total, not on each part. Halves round up, so `"2.5"` returns 3.
