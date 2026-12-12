I implemented `parseDuration` in `duration.js` following the README. I ran 25 quick checks against it and all passed. Examples:

- **Valid input:** `2h` gives 7200, `1h 30m`, `1 h 30 m` and `1H30M` all give 5400, `1.5h` gives 5400, `90` gives 90, and `0.5s` rounds to 1.
- **Invalid input returns `null`:** `1h 1h`, `""`, a string of only spaces, `undefined`/`null`, `-5m`, `3d`, `abc` and `1 2h`.

How it works: if the whole input is a bare number, that's seconds. Otherwise it reads the text as number-plus-unit parts and adds them up. It rejects any unit other than h, m or s, and any unit that appears twice. The total is rounded to the nearest second at the end.

Two cases the README doesn't settle, so I made a choice:

- **A number with no unit after other parts:** `1h 30` returns `null`. A bare number only counts as seconds when it's the entire input, because someone could mean either 30 minutes or 30 seconds there. If you'd rather it count as seconds, that's a small change.
- **Number formats:** only plain decimals like `1.5` and `.5` are accepted. Exponent form like `1e3` is rejected.
