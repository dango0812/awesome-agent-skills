# The performance optimization workflow

The five step method for making something faster without guessing, from the first measurement to the guard that stops it getting slow again.

Keywords: performance optimization, make it faster, why is it slow, slow app, speed up, bottleneck, measure first, premature optimization, profile, keep or revert, regression guard, performance monitoring, rum, synthetic monitoring, symptom, 성능 최적화, 속도 개선, 느린 앱, 병목 찾기, 성능 측정, 성급한 최적화, 성능 모니터링, 왜 느린지

## When to use it

- A spec states a performance requirement, such as a load time budget or a response time target.
- Users or monitoring report slowness.
- Core Web Vitals are below the good thresholds.
- You suspect a change caused a regression.
- You are building something that handles large data or heavy traffic.
- Someone asks why code is slow or how to make it fast, even when the code is pasted inline and the fix looks obvious.

Do not use it without evidence of a problem. Optimization without a measured problem adds complexity that costs more than the speed it buys.

## The five steps

1. **Measure.** Establish a baseline with real data.
2. **Identify.** Find the actual bottleneck, not the assumed one.
3. **Fix.** Change only that bottleneck.
4. **Verify.** Measure again the same way. Keep or revert.
5. **Guard.** Add a budget check or monitor so it cannot regress silently.

## Step 1. Measure

Use both kinds of measurement.

- **Synthetic (lab).** Lighthouse, the DevTools Performance panel, a scripted browser run, a load test. Controlled and repeatable. Best for CI and for isolating one issue.
- **Real user monitoring (field).** The `web-vitals` library in the page, the Chrome UX Report. Needed to prove users actually got faster.

Frontend in code.

```js
import { onLCP, onINP, onCLS } from 'web-vitals';
onLCP(console.log);
onINP(console.log);
onCLS(console.log);
```

Backend. Response time logs, an application performance monitoring tool, database query logs with timings. For a quick look, `console.time('db-query')` and `console.timeEnd('db-query')` around the call.

## Where to start, by symptom

| What is slow | Check first | Then |
|---|---|---|
| First page load, large bundle | Bundle size and code splitting | `frontend-performance.md` |
| First page load, slow server response | TTFB in the DevTools Network waterfall | Long DNS, add `dns-prefetch` or `preconnect` for known origins. Long TCP or TLS, use HTTP/2, edge hosting and keep-alive. Long waiting, profile the backend, queries and caching |
| First page load, render blocking | CSS and scripts blocking in the waterfall | Defer scripts, inline critical CSS |
| UI freezes on click | Main thread profile, tasks over 50 ms | Break up long tasks |
| Typing lags in a form | Re-renders and controlled input cost | Stable props, smaller state |
| Animation jank | Layout thrashing, forced reflows | Batch reads then writes, animate transform and opacity |
| Slow after navigation, data | API timings and request waterfalls | Parallel fetches, preloading |
| Slow after navigation, rendering | Component render time, one fetch per item | Batch fetches |
| One endpoint slow | Database queries and indexes | `backend-performance.md` |
| Every endpoint slow at once | Connection pool, memory, CPU | `backend-performance.md` |
| Slow now and then | Lock contention, garbage collection pauses, outside services | Trace the slow requests |

## Step 2. Identify the bottleneck

Frontend.

| Symptom | Likely cause | How to look |
|---|---|---|
| Slow LCP | Large images, render blocking resources, slow server | Network waterfall, image sizes |
| High CLS | Images without dimensions, late content, font swaps | Layout shift attribution in DevTools |
| Poor INP | Heavy script on the main thread, large DOM updates | Long tasks in a Performance trace |
| Slow initial load | Large bundle, many requests | Bundle analyzer, code splitting |

Backend.

| Symptom | Likely cause | How to look |
|---|---|---|
| Slow API responses | One query per row, missing indexes, poor queries | Query log, query plans |
| Memory growth | Leaked references, unbounded caches, large payloads | Heap snapshots compared over time |
| CPU spikes | Heavy synchronous work, regex backtracking | CPU profile |
| High latency | Missing caching, repeated work, extra network hops | Request tracing through the stack |

## Step 3. Fix one thing

Fix the one bottleneck Step 2 found, nothing else. The usual suspects, each with a worked fix in the topic files.

- One query per row, unbounded lists, queries that ignore their index, connection pool exhaustion. See `backend-performance.md`.
- Missing or unsafe caching. See `caching.md`.
- Unoptimized images, needless re-renders, large bundles, long main thread tasks. See `frontend-performance.md`.

Open the one you need when you reach that code, not before.

## Step 4. Verify, keep or revert

A fix is a hypothesis until it is remeasured.

- Remeasure exactly as you measured the baseline. Same command, conditions and fixed budget (wall time, sample count or request count). A cold cache baseline against a warm cache result measures the cache.
- Change one thing at a time. Three optimizations together give one number nobody can attribute. If they must ship together, measure each alone first.
- Beat the noise, not just the mean. A 3 percent gain inside a 5 percent run to run spread is not a gain. It is another sample.

| Result against the baseline | Action |
|---|---|
| Past the threshold, tests green | Keep. Commit with the before and after numbers |
| Within noise | Revert |
| Worse | Revert |
| Better, a test went red | Revert. A regression that looks like a win |

Neutral is a revert. Teams skip this because the change is already written and throwing it away feels wasteful, so it lands unmeasured and the code gathers complexity that never paid for itself. Code you keep, you maintain forever.

Correctness gates the metric. The suite stays green and the number moves. A speedup that drops work the product needed (a validation, a fresh read, an `await` that mattered) is a regression.

Log every attempt, kept and reverted, in a ledger. See `experiment-log.md`.

## Step 5. Guard against regression

Guard the metric the user feels, the same LCP, INP or p95 latency that justified the fix, not every number available.

- **Synthetic CI gate.** A performance budget checked before merge. Repeat noisy measurements or compare a median or trend so normal variance does not make it flaky.
- **Field monitoring.** Alert on a meaningful move in the p75 of real user data. Use the attribution build of `web-vitals` to find the cause. Treat CrUX's rolling window as confirmation, not an alert.

When either guard fires, go back to Step 1 and take a fresh baseline before proposing another fix. Budget values and CI commands are in `web-vitals-and-budgets.md`.

## Excuses and the answer to each

| Excuse | Answer |
|---|---|
| We will optimize later | Performance debt compounds. Fix obvious anti-patterns now, defer micro work |
| It is fast on my machine | Your machine is not the user's. Profile on representative hardware and networks |
| This optimization is obvious | Unmeasured means unknown. Profile first |
| Users will not notice 100 ms | Small delays do show up in conversion and engagement. Measure your own case |
| The framework handles performance | Frameworks do not fix one query per row or an oversized bundle |
| The query is slow, add an index | Read the plan first. The index may exist and be unusable, and every index slows writes |
| Just cache it | Caching a cheap call adds a staleness bug for nothing. Cache what is costly and read far more than written |
| Raise the pool size | A pool bigger than the database can serve moves the queue somewhere harder to see. Find what holds connections |
| It did not help much but does not hurt | Neutral changes are reverted. You pay upkeep on them forever |
| We already wrote it | Sunk cost. The measurement does not care |
| The gain is obvious, no need to remeasure | Then remeasuring is cheap and proves it |

## Red flags

- Optimization with no profiling data behind it.
- One query per row in data fetching.
- An index added without a query plan before and after.
- A cache key that leaves out an input the response depends on (tenant, locale, viewer).
- A cache with no stated staleness window and no invalidation strategy.
- Pool size raised after exhaustion without finding what holds connections.
- List endpoints without pagination.
- Images without dimensions, lazy loading or responsive sizes.
- Bundle size growing without review.
- No performance monitoring in production.
- `React.memo` and `useMemo` everywhere. Overuse costs as much as underuse.
- Optimizations kept without a remeasurement.
- Several optimizations in one measurement.
- A win that needed a test changed, skipped or deleted.
- The same failed optimization tried twice because nobody logged the first try.

## Verification checklist

- [ ] Before and after measurements exist, with specific numbers.
- [ ] The after run was measured the same way as the baseline.
- [ ] The gain is larger than the run to run spread.
- [ ] Changes that did not beat the baseline were reverted.
- [ ] Every attempt is logged, kept and reverted alike.
- [ ] The specific bottleneck was named and addressed.
- [ ] Core Web Vitals are within the good thresholds, where they apply.
- [ ] Bundle size did not grow meaningfully.
- [ ] No one query per row in new data fetching code.
- [ ] Any new index has a plan before and after, and its write cost was weighed.
- [ ] Any new cache states its key and how it goes stale.
- [ ] The user facing metric has a CI budget or field monitor.
- [ ] Existing tests still pass.

## Related

- [frontend-performance.md](frontend-performance.md), shared keyword bottleneck, frontend fixes by layer.
- [backend-performance.md](backend-performance.md), shared keyword slow app, database, API and pool fixes.
- [caching.md](caching.md), shared keyword speed up, when and how to cache.
- [profiling-tools.md](profiling-tools.md), shared keyword profile, the tools for steps 1 and 2.
- [vet-the-number.md](vet-the-number.md), shared keyword keep or revert, checks before claiming a gain.
- [web-vitals-and-budgets.md](web-vitals-and-budgets.md), shared keyword performance monitoring, thresholds and CI gates.
- [../ui-quality/react-perf-waterfalls-and-server.md](../ui-quality/react-perf-waterfalls-and-server.md), shared keyword performance optimization, React and Next.js specific rules.
