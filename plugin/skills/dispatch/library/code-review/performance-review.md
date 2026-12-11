# Performance review

What to look for in a diff that could make the product slow at its expected load, and the full checklist for backend, database, caching and frontend performance.

Keywords: performance review, n+1 query, missing index, explain analyze, query plan, pagination, algorithmic complexity, connection pool, caching, cache stampede, bundle size, core web vitals, lcp, inp, cls, ttfb, long tasks, render performance, 성능 리뷰, 성능 최적화, 느린 쿼리, 인덱스, 캐시, 번들 크기, 웹 바이탈, 렌더링 성능

## When to open this

- A diff adds queries, loops over data, list endpoints, caches, new dependencies, images, or UI that renders lists.
- Someone asks whether a change will be fast enough, or for a performance audit.

Judge against the expected load, not an imagined one. Find it in the README, deploy config or the spec, and say which load you assumed. A query in a loop over five fixed items is not a finding. The same loop over a user's whole history is.

Profiling slowness that already exists is `root-cause`, starting at [../root-cause/performance.md](../root-cause/performance.md). React and Next.js specific rules for waterfalls and server rendering are in [../ui-quality/react-perf-waterfalls-and-server.md](../ui-quality/react-perf-waterfalls-and-server.md).

## What to look for in a diff

### Queries in loops (N+1)

- ORM associations walked inside a loop without eager loading (`.includes` in Rails, `select_related` or `prefetch_related` in Django, `joinedload` or `selectinload` in SQLAlchemy, `include` in Prisma).
- Any query inside `each`, `map`, `forEach` or a `for` loop that could be one batched query.
- Nested serializers that trigger lazy loads per item.
- GraphQL resolvers that query per field or per item instead of batching, for example with DataLoader.

### Missing indexes

- A new `WHERE` on a column with no index. Check the migration files or the schema.
- A new `ORDER BY` on an unindexed column.
- A filter on two columns with no composite index.
- A new foreign key column with no index.

### Algorithmic cost

- Nested loops over collections, such as `Array.find` inside `Array.map`, which is quadratic. Build a `Map` or `Set` once and look up in it.
- Repeated linear searches that a hash lookup would replace.
- String building by concatenation in a loop in languages where that copies each time. Use a join or a builder.
- Sorting or filtering the same large collection several times.

### Unbounded work

- List endpoints or queries with no limit and no pagination.
- Responses that embed full nested objects where an ID with optional expansion would do.
- Memory that grows with input size, such as reading a whole file or table into memory.

### Blocking in async code

- Synchronous file reads, subprocesses or HTTP calls inside async handlers.
- `time.sleep()` or `Thread.sleep()` in an event loop handler.
- CPU-heavy work on the main thread or event loop with no worker.

### Frontend weight and rendering

- A new heavy production dependency (a full date library, the whole of lodash, jQuery) where a smaller one or the platform would do.
- Barrel imports that pull a whole library when one function is needed, if the bundler cannot tree-shake it.
- Large images or fonts committed without optimization.
- No code splitting for route-level chunks.
- Sequential fetches that could run in parallel with `Promise.all`.
- New objects or arrays created in render that defeat memoization, and expensive work in render with no memo.
- Reading then writing layout properties in a loop (layout thrashing).
- Below-the-fold images without `loading="lazy"`.

## Backend checklist

### Database

- No N+1 patterns. Use eager loading or joins.
- Queries that filter or sort have suitable indexes.
- List endpoints are paginated. Never an unbounded `SELECT *`.
- Connection pooling is configured.
- Slow query logging is on.

### Reading query plans

1. Capture `EXPLAIN ANALYZE` before the fix. It is the baseline.
2. A sequential scan on a large table needs a reason. The index is missing, unusable, or truly not worth it.
3. Estimated and actual row counts should be within about ten times of each other. If not, refresh statistics (`ANALYZE`) before touching indexes.
4. A sort node that a composite index could absorb is a candidate.
5. Re-check the plan after the change. An index that did not change the plan gets reverted.

`EXPLAIN ANALYZE` runs the query. For a statement that writes, wrap it in a transaction you roll back.

### Index strategy

- In a composite index, put equality columns first, then range or sort columns.
- Cover the query's shape, filter plus sort, not one column alone.
- Consider a covering index for hot read paths, so the database can answer from the index alone.
- Do not index a low-selectivity column for its common value. A partial index (`WHERE status = 'failed'`) still serves the rare-value query.
- Use an expression index when the query applies a function, such as `lower(email)`.
- Use a full-text or trigram index for searches with a leading wildcard. A B-tree cannot help `LIKE '%term'`.
- Measure write cost on write-heavy tables. Every index taxes every insert and update.
- Drop unused and duplicate indexes. They cost writes and buy nothing.

Creating an index on a big table can lock it. See [data-and-migrations.md](data-and-migrations.md).

### Connection pools

- One pool per process, never per request or per module.
- Instances times pool size stays under the database's `max_connections`.
- Set a connection timeout so exhaustion fails fast instead of queueing forever.
- Before resizing an exhausted pool, find what holds connections. Long transactions, a missing `await`, leaked clients.
- Serverless and autoscaling apps should sit behind a pooling proxy such as PgBouncer or RDS Proxy rather than a bigger pool.

### API

- p95 response time under about 200 ms for ordinary reads, unless the spec says otherwise.
- No heavy synchronous computation in request handlers.
- Bulk operations instead of loops of single calls.
- Response compression (gzip or brotli).
- Caching where it is measured to help.

### Infrastructure

- A CDN for static assets.
- Servers close to users, or edge deployment where it fits.
- Horizontal scaling configured, if needed.
- A health check endpoint for the load balancer.

## Caching

Cache only what you measured as expensive. Caching a fast call adds a hop and buys nothing.

### Patterns

| Pattern | How it works | Use when | Watch for |
|---|---|---|---|
| Cache-aside | the app checks the cache, and on a miss reads the origin and fills the cache | the default for read-heavy data | every miss hits the origin, so protect hot keys |
| Read-through | the cache layer loads on a miss | you want one load path, not one per call site | a slow origin looks like a slow cache |
| Write-through | writes go to cache and origin together | reads must never see stale data after a write | adds latency to every write |
| Write-behind | writes go to the cache, the origin updates later | write-heavy and the origin is the bottleneck | data is lost if the cache dies before the flush |

### Negative caching

Cache misses too. A key that never exists, probed in a loop, otherwise sends every request to the origin.

- Store an explicit not-found marker with a shorter time to live than real entries.
- Keep that time short enough that a newly created record appears soon.
- Never cache an origin error as not found, or one bad minute lasts much longer.

### Stampede protection

When a hot key expires, every concurrent request can hit the origin at once. Coalesce them so one fetch serves all waiters.

```ts
const inFlight = new Map<string, Promise<unknown>>();

function loadOnce<T>(key: string, fetcher: () => Promise<T>): Promise<T> {
  const existing = inFlight.get(key) as Promise<T> | undefined;
  if (existing) return existing;
  const p = fetcher().finally(() => inFlight.delete(key));
  inFlight.set(key, p);
  return p;
}
```

Run here on Node 24. Ten concurrent calls made one fetch. This works within one process. A shared cache needs a distributed lock, or `stale-while-revalidate` so waiters get the stale value instead of blocking.

### Cache checklist

- The cached call was measured as slow first.
- It is read far more often than written.
- The key includes every input the response varies on. Tenant, viewer, locale, permissions, feature flags.
- No per-user data under a key that does not identify the user. That is a data leak, not a slowdown.
- One invalidation strategy (time to live, events or tags, or versioned keys), not an accidental mix.
- The acceptable staleness is written down.
- Hot keys have stampede protection.
- Misses are cached briefly. Errors are never cached.
- An eviction policy and memory ceiling are set. An unbounded cache is a memory leak.
- The hit rate is monitored.
- Nothing is cached whose staleness is a correctness bug, such as balances, permissions, or stock at checkout.
- A new cache does not let requests skip an auth, quota or consent check. See [concurrency-and-state.md](concurrency-and-state.md).

## Frontend checklist

### Core Web Vitals

| Metric | Good | Needs improvement | Poor |
|---|---|---|---|
| LCP, Largest Contentful Paint | 2.5 s or less | up to 4.0 s | over 4.0 s |
| INP, Interaction to Next Paint | 200 ms or less | up to 500 ms | over 500 ms |
| CLS, Cumulative Layout Shift | 0.1 or less | up to 0.25 | over 0.25 |
| TTFB, Time to First Byte (supporting metric) | 800 ms or less | up to 1800 ms | over 1800 ms |

These match the thresholds in the web-vitals library 6.2.3, checked here. Judge them at the 75th percentile of real user visits.

When TTFB is slow, read the network waterfall in the browser's dev tools.

- Slow DNS. Add `<link rel="dns-prefetch">` or `<link rel="preconnect">` for known origins.
- Slow connection setup. Enable HTTP/2 or HTTP/3, consider the edge, check keep-alive.
- Slow server. Profile the backend, check slow queries, add caching.

### Images

- Modern formats such as WebP or AVIF.
- Responsive sizes with `srcset` and `sizes`.
- Explicit `width` and `height` on images and `<source>` elements, to prevent layout shift.
- Below-the-fold images use `loading="lazy"` and `decoding="async"`.
- The hero or LCP image uses `fetchpriority="high"` and is never lazy.

### JavaScript

- Initial bundle around 200 KB gzipped or less, as a working budget.
- Code splitting with dynamic `import()` for routes and heavy features.
- Tree shaking works. The dependency ships ES modules and marks `sideEffects: false` where true.
- No blocking scripts in `<head>`. Use `defer` or `async`.
- Heavy computation moved to Web Workers where it fits.
- `React.memo`, `useMemo` and `useCallback` only where profiling shows a benefit.
- Long tasks over 50 ms are broken up. This is the main lever for INP. Yield to the main thread inside long loops, with `scheduler.yield()` where the browser supports it and a `setTimeout` fallback elsewhere. `scheduler.postTask()` sets priorities. Prefer yielding over `isInputPending()`, which browsers now steer away from (not verified here across browsers).
- `requestIdleCallback` for deferrable work such as analytics flushes, prefetch and warmup.
- Non-critical work (analytics, logging) moved out of event handlers so the visual response is not delayed.
- Third-party scripts loaded with `async` or `defer`, audited for size, and fronted by a lightweight facade when heavy, such as chat widgets and video embeds.

### CSS

- Critical CSS inlined or preloaded.
- No render-blocking CSS for non-critical styles.
- No CSS-in-JS runtime cost in production. Extract at build time.

### Fonts

- Two or three families at most, two or three weights each.
- WOFF2 only.
- Self-hosted where possible, since a font host adds connection round trips.
- Fonts needed for the LCP element preloaded with `<link rel="preload" as="font" type="font/woff2" crossorigin>`.
- `font-display: swap`, or `optional` for non-critical fonts.
- Subset with `unicode-range` so each page ships only the glyphs it needs.
- A variable font when many weights or styles are needed.
- Fallback font metrics tuned with `size-adjust`, `ascent-override` and `descent-override` to reduce shift on swap.
- A system font stack considered before any custom font.

### Network

- Static assets cached with a long `max-age` and content-hashed names.
- API responses cached with `Cache-Control` where suitable.
- HTTP/2 or HTTP/3.
- `preconnect` for known origins.
- `fetchpriority` on critical non-image resources too, such as a key preload or an above-the-fold script.
- No needless redirects.

### Rendering

- No layout thrashing. Batch reads, then batch writes.
- Animations use `transform` and `opacity`.
- Long lists are virtualized.
- No needless full-page re-renders.
- Off-screen sections use `content-visibility: auto` with `contain-intrinsic-size`.
- No `unload` handlers, which block the back and forward cache. `Cache-Control: no-store` on HTML can also keep pages out of it.

## Measuring

1. Start from field data, such as the Chrome UX Report or the project's real user monitoring, before optimizing.
2. Record a trace in the dev tools Performance panel while interacting, and look for long tasks triggered by clicks and keys.
3. Test on mid-range hardware, or with 4 to 6 times CPU throttling. INP problems often hide on fast laptops.

```bash
npx lighthouse http://localhost:3000 --output json --output-path ./report.json
npx vite-bundle-visualizer           # or webpack-bundle-analyzer for webpack stats
```

```js
import { onLCP, onINP, onCLS } from 'web-vitals';
onLCP(console.log);
onINP(console.log);
onCLS(console.log);

// Interaction detail from the attribution build. Alias it if both builds share a module.
import { onINP as onINPWithAttribution } from 'web-vitals/attribution';
onINPWithAttribution(({ value, attribution }) => {
  const { interactionTarget, inputDelay, processingDuration, presentationDelay } = attribution;
  console.log({ value, interactionTarget, inputDelay, processingDuration, presentationDelay });
});
```

The attribution fields above exist in web-vitals 6.2.3, checked here. The Lighthouse and bundle tool commands were not run here.

## Anti-patterns

| Anti-pattern | Impact | Fix |
|---|---|---|
| N+1 queries | database load grows with every row | joins, eager loading or batching |
| Unbounded queries | memory exhaustion and timeouts | paginate, add a limit |
| Missing indexes | reads slow down as data grows | index filtered and sorted columns |
| Indexing without reading the plan | write cost paid, read gain unproven | plan before and after, revert if unchanged |
| Redundant or unused indexes | every write pays | check usage stats and drop them |
| A pool per request | exhausts the database's connections | one pool per process, a proxy for serverless |
| A cache key missing the viewer | one user's data shown to another | key on tenant, viewer, locale, permissions |
| An unbounded cache | a memory leak | eviction and a memory ceiling |
| A stampede on a hot key | the origin takes the full load at expiry | coalesce, or serve stale while revalidating |
| Layout thrashing | jank and dropped frames | batch reads, then writes |
| Unoptimized images | slow LCP | modern formats, responsive sizes, lazy loading |
| Large bundles | slow startup | split, tree-shake, audit dependencies |
| A blocked main thread | poor INP | yield in long tasks, move work to workers |
| Memory leaks | growth until a crash | clean up listeners, intervals and references |

## Rating performance findings

- Must fix. Unbounded work on a path that real data will make huge, a missing index on a hot query over a large table, a cache key that can serve one user's data to another.
- Should fix. N+1 on a list endpoint at the expected load, a heavy new dependency, a waterfall on a key page.
- Do not flag. A loop over a small fixed set, a micro-optimization with no measured cost, memoization absent where nothing is slow.

Put a number on it where you can. Rows expected, calls per request, kilobytes added.

## Related

- [concurrency-and-state.md](concurrency-and-state.md) shares "blocking". Event loop blocking and caches that skip checks.
- [data-and-migrations.md](data-and-migrations.md) shares "index". Index creation and lock time in migrations.
- [api-design.md](api-design.md) shares "pagination". Designing list endpoints.
- [../root-cause/performance.md](../root-cause/performance.md) shares "profiling". Finding the cause of measured slowness.
- [../ui-quality/react-perf-waterfalls-and-server.md](../ui-quality/react-perf-waterfalls-and-server.md) shares "waterfall". React and Next.js rules.
- [../ship-it/observability.md](../ship-it/observability.md) shares "latency". Measuring p95 and p99 in production.
- [../ship-it/launch-checklist.md](../ship-it/launch-checklist.md) shares "core web vitals". Performance gates before launch.
