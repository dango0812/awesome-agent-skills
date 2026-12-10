# Profiling and measurement tools

The commands and panels for finding where time and memory go, in the browser, in Node, in Python and in the database, and how to use a profile without fooling yourself.

Keywords: profiling, profiler, cpu profile, flame graph, heap snapshot, memory leak, lighthouse cli, devtools performance panel, cpu throttling, bundle analyzer, webpack-bundle-analyzer, vite-bundle-visualizer, node --cpu-prof, cprofile, explain analyze, console.time, hyperfine, timing, 프로파일링, 프로파일러, CPU 프로파일, 힙 스냅샷, 메모리 누수, 번들 분석, 성능 측정 도구

## Profile apart from measurement

A profiler slows the work it watches, sometimes a lot. Use profiles to name the limiter, then take the numbers you report from separate runs with the profiler off. Never compare a profiled run with an unprofiled one.

## Browser

| Tool | Use for |
|---|---|
| DevTools Performance panel, record while you load or interact | Long tasks, layout and style work, which script runs on a click |
| DevTools CPU throttling at 4 to 6 times slowdown | Seeing what a mid range phone sees. A real mid range Android device is better |
| DevTools Network panel | The waterfall, TTFB phases (DNS, connection, TLS, waiting), render blocking files, third-party hosts |
| DevTools Memory panel, heap snapshots | Leaks. Take one, do the action several times, take another, compare what grew |
| Lighthouse in DevTools or the CLI | A lab score and an audit list. Run several times, scores vary |
| `web-vitals` library | Field numbers from real users, with an attribution build for causes |
| CrUX Vis and the Chrome UX Report | Real Chrome user data for public sites, rolling 28 day window |

Lighthouse from the command line.

```bash
npx lighthouse http://localhost:3000 --output json --output-path ./report.json
```

Add `--chrome-flags="--headless"` on a machine without a display. Lighthouse needs a Chrome or Chromium install.

## Bundles

```bash
# webpack. Produce stats first, for example with webpack --profile --json > stats.json
npx webpack-bundle-analyzer stats.json

# Vite
npx vite-bundle-visualizer

# Size checks against a budget
npx size-limit
npx bundlesize
```

Look for one dependency much larger than expected, the same library twice at different versions, and code that only one rare route needs sitting in the main chunk.

## Node

```bash
# CPU profile. Writes a .cpuprofile file you can open in the DevTools Performance panel.
node --cpu-prof --cpu-prof-dir=profiles app.js

# Heap allocation profile. Writes a .heapprofile file for the DevTools Memory panel.
node --heap-prof --heap-prof-dir=heap app.js

# Attach DevTools to a running process, then open chrome://inspect
node --inspect app.js
```

Both profile flags were run with Node 24 on Windows for this card and wrote their files. For quick timing in code, `console.time('label')` and `console.timeEnd('label')`, or `performance.now()` around the call.

## Python

```bash
python -m cProfile -s cumtime script.py
```

Sorting by cumulative time shows which call trees cost the most. Sorting by `tottime` shows where time is spent inside each function itself. Checked with Python 3.12. Sampling profilers such as py-spy can attach to a running process with less overhead. Not run here.

## Command line timings

`hyperfine` runs a command many times with warmup and reports the mean, spread and comparisons, for example `hyperfine --warmup 1 'cmd a' 'cmd b'`. It was not installed on the lab machine, so it is not verified here. The npm package with the same name is unrelated. Without it, use the interleaved Node script in `noise-and-baselines.md`.

## Database

- `EXPLAIN ANALYZE` on the slow query, before and after the change. See `backend-performance.md` for how to read it.
- The slow query log. In PostgreSQL, `log_min_duration_statement` set to a threshold in milliseconds.
- Usage statistics for indexes, such as `pg_stat_user_indexes`, to find indexes nothing reads.
- The `pg_stat_statements` extension in PostgreSQL, to rank queries by total time across all calls.

## Servers in production

- Application performance monitoring and distributed tracing show which hop in a request is slow.
- Response time logs with p50, p95 and p99, not just the average. Averages hide the slow tail.
- Load tests with realistic data and concurrency for anything you will report as end to end.

## Related

- [performance-workflow.md](performance-workflow.md), shared keyword profiling, where profiling fits in the method.
- [vet-the-number.md](vet-the-number.md), shared keyword profiler, naming the limiter from a profile.
- [noise-and-baselines.md](noise-and-baselines.md), shared keyword timing, repeated interleaved timings.
- [web-page-benchmark.md](web-page-benchmark.md), shared keyword lighthouse cli, scripted page timings.
- [backend-performance.md](backend-performance.md), shared keyword explain analyze, reading query plans.
- [frontend-performance.md](frontend-performance.md), shared keyword bundle analyzer, acting on what the tools find.
