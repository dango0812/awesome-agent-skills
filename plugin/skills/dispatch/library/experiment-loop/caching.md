# Caching for performance

When a cache is worth it, which layer to use, how to key and invalidate it safely, and how to stop a hot key from taking down the origin.

Keywords: caching, cache, cache key, cache invalidation, ttl, stale-while-revalidate, cache stampede, thundering herd, request coalescing, cache-aside, read-through, write-through, write-behind, negative caching, redis, memcached, lru, cdn, cache-control, hit rate, 캐싱, 캐시, 캐시 키, 캐시 무효화, 캐시 스탬피드, 요청 병합, 캐시 적중률, 만료 시간

## Cache only what earns it

Cache what is costly to produce and read far more often than it changes. Caching a query that was already fast adds a network hop, a staleness bug and an eviction policy to maintain, in exchange for nothing. Measure the call as costly first.

Never cache anything whose staleness is a correctness bug. Account balances, permissions, stock at checkout. Never cache errors as if they were results.

## Pick the layer

| Layer | Seen by | Use when | Cost |
|---|---|---|---|
| In process (a `Map`, an LRU) | One instance | Small, hot data where each instance may be stale on its own | Instances drift apart. Invalidation reaches only one |
| Shared (Redis, Memcached) | All instances | Instances must agree, or the value is costly to compute | A network hop and another service to run and watch |
| CDN or edge | Everyone, per URL | Public responses that are identical for a given key | Invalidation is the hard part. Assume you cannot recall a bad response quickly |

## The key decides correctness

Every input that changes the response belongs in the key. Tenant, viewer, locale, permissions, feature flags, API version. A key that leaves out the viewer is how one user's data reaches another, and it ships looking like a performance win. For HTTP caches the same rule applies through the URL and the `Vary` header, and private responses need `Cache-Control: private`.

## Pick one invalidation strategy

| Strategy | Trade-off |
|---|---|
| TTL | Simplest. You accept staleness up to the TTL, so write the acceptable window down |
| Event or tag based | Fresh on write, but every writer must know the cache layout |
| Versioned keys, such as `user:42:profile:v7` | Never invalidate, just stop reading old keys. Costs memory until eviction |

Choose one on purpose rather than an accidental mix. Write the staleness window down instead of letting it be whatever TTL someone typed.

## Read and write patterns

| Pattern | How it works | Use when | Watch for |
|---|---|---|---|
| Cache-aside (lazy) | The app checks the cache, on a miss reads the origin and fills the cache | The default. Read heavy, a cold first hit is fine | Every miss hits the origin, so protect hot keys from stampedes |
| Read-through | The cache layer loads from the origin on a miss | You want the load path in one place | Hides origin latency. A slow origin looks like a slow cache |
| Write-through | Writes go to cache and origin together, synchronously | Reads must never see a stale value after a write | Adds cache latency to every write |
| Write-behind (write-back) | Writes hit the cache, the origin is updated later | Write heavy and the origin is the bottleneck | Data is lost if the cache dies before the flush. Needs durability you can defend |

## Simple examples

A process level TTL cache for rarely changing config.

```ts
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes
let cachedConfig: AppConfig | null = null;
let cacheExpiry = 0;

async function getAppConfig(): Promise<AppConfig> {
  if (cachedConfig && Date.now() < cacheExpiry) return cachedConfig;
  cachedConfig = await db.config.findFirst();
  cacheExpiry = Date.now() + CACHE_TTL;
  return cachedConfig;
}
```

HTTP caching in Express.

```ts
// Static assets with content hashed names can be cached for a year and never revalidated.
app.use('/static', express.static('public', { maxAge: '1y', immutable: true }));

// A public API response cached for 5 minutes.
res.set('Cache-Control', 'public, max-age=300');
```

`immutable` is only safe when the file name changes whenever the content changes.

## Stampede protection

When a hot key expires, every concurrent request misses together and the origin takes the full load at once. That is how a cache causes an outage instead of preventing one.

Two fixes.

- Serve the stale value while one request recomputes (`stale-while-revalidate` in HTTP, or the same idea in your cache code).
- Coalesce concurrent misses behind one in-flight promise, so N waiters cause one recompute.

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

A lab run of this pattern on Node 24, with 20 concurrent callers on one key, made one origin call, and a rejected fetch cleared its key so the next caller retried. This works within one process. For a shared cache across instances, use a distributed lock or `stale-while-revalidate` so waiters get the stale value instead of blocking.

## Negative caching

Cache the absence of a result too. A key that misses every time (a nonexistent ID probed in a loop, a missing asset) sends every request to the origin.

- Store an explicit not found marker with a shorter TTL than positive entries.
- Keep that TTL short enough that a newly created record appears promptly.
- Never let an origin error become a negative entry, or one bad minute turns into many.

## Cache checklist

- [ ] The cached call was measured as costly first.
- [ ] The read to write ratio justifies a cache.
- [ ] The key holds every input the response varies on. Tenant, viewer, locale, permissions, feature flags.
- [ ] No per user data under a key that does not identify the user.
- [ ] One invalidation strategy, chosen on purpose.
- [ ] The acceptable staleness window is written down.
- [ ] Hot keys have stampede protection.
- [ ] Negative results cached with a shorter TTL. Errors never cached.
- [ ] An eviction policy and a memory ceiling are set. An unbounded cache is a memory leak.
- [ ] The hit rate is monitored. A cache nobody measures is an assumption, and a low hit rate is pure overhead.
- [ ] Nothing cached whose staleness is a correctness bug.

## Anti-patterns

| Anti-pattern | Effect | Fix |
|---|---|---|
| Cache key missing the viewer | One user's data served to another | Key on tenant, viewer, locale and permissions |
| Unbounded cache | A memory leak dressed as an optimization | Eviction policy and memory ceiling |
| Stampede on a hot key | The origin takes the full load at expiry | Coalesce misses or serve stale while revalidating |
| Caching a fast call | Extra hop and staleness for nothing | Measure first, remove the cache |

## Related

- [backend-performance.md](backend-performance.md), shared keyword api latency, fix the query before caching around it.
- [frontend-performance.md](frontend-performance.md), shared keyword cache-control, browser and CDN caching of assets.
- [performance-workflow.md](performance-workflow.md), shared keyword cache, the keep or revert rule for a new cache.
- [../ui-quality/react-perf-waterfalls-and-server.md](../ui-quality/react-perf-waterfalls-and-server.md), shared keyword lru cache, per request and cross request caching in React servers.
