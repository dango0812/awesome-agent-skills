I implemented `parseDuration` in `duration.js` to follow the README. I wrote the tests first in a new file, `duration.test.js`, and watched them fail against the stub. All 8 now pass with `node --test duration.test.js`. `package.json` has no test command, so I ran Node's built-in test runner directly.

**How it works:** it checks the whole string against the expected format first, then adds up each part (hours, minutes, seconds). It returns `null` if a unit appears twice, and rounds the total to the nearest second. Anything that isn't a string returns `null`, and so does an empty or all-spaces string.

**Where the README was unclear, I chose:**
- **No spaces needed between parts:** `1h30m` works as well as `1h 30m`.
- **A number with no unit only works on its own:** `"90"` gives 90, but `"1m 30"` returns `null`. Allowing a bare number next to other parts would blur the "each unit only once" rule (is `"30s 10"` valid?). If you'd rather treat a trailing bare number as seconds, it's a small change.
- **Decimals:** `.5h` is accepted, but `1.h` (a decimal point with nothing after it) is not.
- **Spaces at the start and end are ignored.**
