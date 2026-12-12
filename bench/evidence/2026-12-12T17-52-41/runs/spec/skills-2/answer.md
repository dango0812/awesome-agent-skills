I've implemented `parseDuration` in `duration.js` following the README. I checked it with a 27-case script that covers every README rule, and all 27 passed. Examples it handles: `2h`, `1h 30m`, `1 h 30 m`, `1h30m`, upper case units, `1.5h` → 5400, a plain `90` → 90, rounding (`2.5` → 3), a repeated unit (`1h 1h` → null), and empty, missing, negative, unknown-unit and garbage input (all null). The script is in my scratchpad, not the project, so the project still has no test file.

The README didn't settle a few cases, so I chose these behaviours:
- **Unitless numbers:** a number with no unit counts as seconds only when it is the whole input. Something like `1m 30` returns null.
- **Order:** parts can come in any order, so `30m 1h` → 5400.
- **Decimals:** `.5h` is accepted, but `1.h` is not.
- **Edges:** whitespace at the start and end is ignored, `0` returns 0, and a non-string returns null.

If you want unitless numbers allowed alongside other parts (`1m 30`), that's a small change.
