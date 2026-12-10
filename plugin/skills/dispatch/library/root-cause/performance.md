# Debugging a slowdown

How to find why something is slow or got slower, by naming the kind of slowness, measuring before reading code, bisecting a regression, and reading a profile or a query plan to the line that costs the time.

Keywords: slow, slowdown, performance regression, got slower, latency, hang, freeze, cpu profile, self time, total time, cprofile, pstats, query plan, explain query plan, n+1, event loop blocked, event loop delay, gc pause, tail latency, p99, 느려짐, 성능 저하, 성능 회귀, 응답 지연, 멈춤, 프로파일 분석, 실행 계획, 병목 원인

## Where this fits

This topic is about finding the cause of one known slowdown. The general method for making things faster, the profiling tools by platform, baselines and noise, and the fix checklists live in the experiment loop card.

- The five step optimization workflow and where to start by symptom, in `../experiment-loop/performance-workflow.md`.
- Profiler commands for the browser, Node, Python and databases, in `../experiment-loop/profiling-tools.md`.
- Baselines, noise and deciding whether a difference is real, in `../experiment-loop/noise-and-baselines.md`.
- Backend fixes (one query per row, indexes, pools), in `../experiment-loop/backend-performance.md`.
- Frontend fixes and the `INP` investigation, in `../experiment-loop/frontend-performance.md`.
- React request waterfalls and server rendering costs, in `../ui-quality/react-perf-waterfalls-and-server.md`.

## Logs mislead on performance

Do not add logs and read timestamps to find a slowdown. Logs add their own cost, miss the work between them, and point at whatever you happened to log. Measure first, with a timer around the whole operation, then a profiler or a query plan. Fix second.

## Name the kind of slowness

| Kind | Signs | First move |
|---|---|---|
| Regression | It was fast at a known commit or version | Measure both, then bisect with a timing check |
| Always slow | No known fast state | Profile the slow operation |
| Slow sometimes | Most requests fine, a tail is slow | Look at p95 and p99, not the average. Trace the slow ones |
| Slow with size | Fine on small data, slow on real data | Check growth. Double the input and see if time doubles or quadruples |
| Everything slow at once | Every endpoint or page degrades together | Shared resource. Connection pool, `CPU`, memory, garbage collection, a lock |
| Hang | Never finishes | Get a stack of every thread while it hangs, below |
| Slow only in one environment | Fast locally, slow in staging or `CI` | Compare data size, hardware, config, network, debug flags |

## Step 1. A baseline and a loop

Time the exact operation the user reported, on realistic data, several times, and take the median. Keep the command. This is the loop. It must show the slow number now, and later the fixed number. For how many runs and how to judge a difference against noise, see `../experiment-loop/noise-and-baselines.md`.

## Step 2. If it is a regression, bisect

When a known version was fast, the quickest path to the cause is often bisecting with a check that fails when the median is over a budget. The script and the rules for setting the budget are in `bisecting.md`. In the lab it found the commit that replaced a set lookup with a linear search (3 ms to over 300 ms) in four checks.

Before a full bisect, look at what changed between the two points. A new dependency version, a changed query, a removed index, a new loop inside a loop, a cache that is now bypassed, a debug flag left on.

## Step 3. Profile and read it right

Record a profile of the slow operation. The commands per platform are in `../experiment-loop/profiling-tools.md`. Then read it with these rules.

- Self time is time spent in the function itself. Total time (cumulative) includes everything it calls. Start from the functions with the largest self time. Then walk up to the caller that decides how often they run.
- A function with a big total and small self time is a coordinator. The cost is below it.
- Sampling profilers miss very short calls and charge inlined functions to their callers. In the lab, a hot `isPrime` loop that V8 inlined showed up as the anonymous top level function, not under its own name.
- Profile the real case, with realistic data. A profile of a tiny input shows startup cost.
- One profile is a hint. Confirm the suspect by changing it and timing again.

A short Node script that lists the functions with the most self time from a `.cpuprofile` file, so an agent can read a profile without opening DevTools. Run on a profile written by `node --cpu-prof` with Node 24.

```js
// usage: node top-self.mjs <file.cpuprofile>
import { readFileSync } from 'node:fs';
const p = JSON.parse(readFileSync(process.argv[2], 'utf8'));
const byId = new Map(p.nodes.map((n) => [n.id, n]));
const self = new Map();
p.samples.forEach((id, i) => {
  const f = byId.get(id).callFrame;
  const key = `${f.functionName || '(anonymous)'} ${f.url.split('/').pop()}:${f.lineNumber + 1}`;
  self.set(key, (self.get(key) || 0) + (p.timeDeltas[i] || 0));
});
[...self].sort((a, b) => b[1] - a[1]).slice(0, 10)
  .forEach(([k, us]) => console.log((us / 1000).toFixed(1).padStart(8), 'ms', k));
```

In Python, save the profile and sort it two ways. Run with Python 3.12.

```bash
python -m cProfile -o out.prof slow.py
python -c "import pstats; pstats.Stats('out.prof').sort_stats('tottime').print_stats(10)"   # self time
python -c "import pstats; pstats.Stats('out.prof').sort_stats('cumtime').print_stats(10)"   # total time
```

In the lab, sorting by `tottime` put the built-in `all` and its generator at the top, which pointed straight at a trial division loop called eight thousand times.

## Step 4. Databases and outside calls

When the time is in the database or in calls to other services, the profile shows waiting, not work.

- Count the queries for one request. One query per row in a loop (N+1) is the most common cause. Turn on the query log of the `ORM` or driver, or count statements in a test. Python's `sqlite3` connection has `set_trace_callback`, which calls a function for every statement (checked here).
- Read the plan of the slow query. A full scan where an index should be used, a sort a composite index could absorb, estimated rows far from actual rows. In SQLite, `EXPLAIN QUERY PLAN` showed `SCAN orders` plus a temporary sort before an index on `(customer_id, created)`, and `SEARCH orders USING COVERING INDEX` after it (checked here). For PostgreSQL, use `EXPLAIN ANALYZE` and read `../experiment-loop/backend-performance.md`.
- For outside services, log the duration and attempt count of each call (metadata only, see `logging-and-probes.md`). Retries with backoff can turn one slow dependency into a very slow request.
- When every endpoint slows at once and the database looks idle, suspect connection pool exhaustion. The signature and the checklist are in `../experiment-loop/backend-performance.md`.

## Step 5. The event loop and garbage collection

In Node, one slow synchronous handler delays every other request. Measure the event loop delay. This was run with Node 24, and a handler that blocked for 300 ms showed a maximum delay of 301 ms.

```js
import { monitorEventLoopDelay } from 'node:perf_hooks';
const h = monitorEventLoopDelay({ resolution: 10 });
h.enable();
// ... run the workload ...
h.disable();
console.log('max ms', (h.max / 1e6).toFixed(0), 'p99 ms', (h.percentile(99) / 1e6).toFixed(0));
```

Look for synchronous file or crypto calls (`node --trace-sync-io` prints a stack for each after the first tick), large `JSON.parse` or `JSON.stringify`, regular expressions with catastrophic backtracking, and big loops in request handlers.

For pauses that come and go, check garbage collection. `node --trace-gc app.js` prints each collection and its duration (checked here). Frequent long collections mean too much allocation or a heap near its limit. See `memory.md`.

In the browser, long tasks over 50 ms block input. The Performance panel shows them. The `INP` investigation is in `../experiment-loop/frontend-performance.md`.

## Hangs

A hang is not a slow operation. Get a stack of every thread while it is stuck.

- Python. `faulthandler.dump_traceback_later(30, exit=True)` prints every thread's stack after 30 seconds. In the lab it showed two threads each waiting on the lock the other held. A sampling tool such as `py-spy dump --pid <pid>` attaches to a running process (not installed here, not verified).
- Node. Start with `--inspect`, attach DevTools, and press pause to see where it is. A process that never exits often has an open handle (a timer, a socket, a server). `node --trace-exit` and the test runner's open handle reports help (not run here).
- Databases. Look at the active queries and the locks they wait on (in PostgreSQL, `pg_stat_activity` and `pg_locks`).
- Deadlocks and lock order are covered in `concurrency.md`.

## Step 6. Fix, measure, guard

1. Change one thing at the cause.
2. Time it again with the same loop and compare medians against the noise.
3. Keep a guard so it does not come back. A test with a generous time budget, a query count assertion, or a benchmark in `CI`. See `../experiment-loop/performance-workflow.md`.
4. The report gives the before and after numbers, how they were measured, and the cause as a mechanism.

## Related

- [../experiment-loop/performance-workflow.md](../experiment-loop/performance-workflow.md): performance, the optimization workflow and where to start by symptom.
- [../experiment-loop/profiling-tools.md](../experiment-loop/profiling-tools.md): profiler, commands for each platform.
- [../experiment-loop/backend-performance.md](../experiment-loop/backend-performance.md): query plan, n+1 and pool fixes.
- [../experiment-loop/frontend-performance.md](../experiment-loop/frontend-performance.md): long tasks, page speed fixes.
- [bisecting.md](bisecting.md): performance regression, bisecting with a timing check.
- [memory.md](memory.md): gc pause, memory growth that shows up as slowness.
- [concurrency.md](concurrency.md): hang, deadlocks and lock contention.
