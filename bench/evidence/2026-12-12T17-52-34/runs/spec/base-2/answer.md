I've implemented `parseDuration` in `duration.js`, and every point in the README now holds. I checked it by running about 25 sample inputs through it by hand; the project has no test suite.

- **Valid input:** `2h` gives 7200, `1h 30m` and `1 h 30 m` give 5400, `1H30M` gives 5400, `1.5h` gives 5400, and a plain `90` gives 90. Results are rounded, so `1.6s` gives 2.
- **Invalid input returns `null`:** a repeated unit (`1h 1H`), an empty or blank string, `null`/`undefined`, negatives (`-5`, `-1h`), an unknown unit (`5x`) and plain text (`abc`).

Where the README doesn't say, I made these choices:
- **Unitless number:** it only counts as seconds when it's the whole input. `1h 30` is rejected rather than read as 1h 30s.
- **Order and spacing:** parts can come in any order (`5 s 2 m` gives 125) and need no spaces between them (`1h30m15s` gives 5415).
- **Decimals:** `.5m` is accepted (30), but `1.h` is rejected.
- **Zero:** `0` and `0s` are valid and return 0.
