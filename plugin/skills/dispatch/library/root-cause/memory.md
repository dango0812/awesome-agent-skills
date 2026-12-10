# Memory growth and leaks

How to tell a leak from normal growth, find what is being kept alive with heap snapshots or allocation tracking, and fix the reference that holds it.

Keywords: memory leak, memory growth, out of memory, oom, heap out of memory, heap snapshot, writeheapsnapshot, tracemalloc, heap limit, max-old-space-size, rss, retained size, detached dom, event listener leak, unbounded cache, oomkilled, exit code 137, 메모리 누수, 메모리 증가, 메모리 부족, 힙 스냅샷, 힙 메모리, 메모리 프로파일링, 누수 원인

## Is it a leak?

Memory that grows is not always a leak. Caches warm up, pools fill, and garbage collectors run late on purpose. A leak is memory that keeps growing with repeated work and never comes back after collection.

The test. Run the same operation many times in a loop, force or wait for garbage collection, and measure after each round. If the floor keeps rising round after round, something is retaining memory. If it rises and then levels off, it is a high water mark.

In Node, `node --expose-gc` makes `globalThis.gc()` available so the measurement is after a full collection. In the lab, a handler that pushed a closure into a module level array grew the heap from 15.6 MB to 27.2 MB to 38.7 MB over three rounds of twenty thousand calls, after a forced collection each time.

```js
const mb = () => (process.memoryUsage().heapUsed / 1e6).toFixed(1);
for (let round = 1; round <= 5; round++) {
  for (let i = 0; i < 20000; i++) handle(i);
  globalThis.gc?.();
  console.log(`round ${round} heapUsed ${mb()} MB`);
}
```

Know which number you are reading.

| Field | Meaning |
|---|---|
| `rss` | All memory the process holds, as the `OS` sees it |
| `heapUsed`, `heapTotal` | The JavaScript heap, used and reserved |
| `external`, `arrayBuffers` | Memory outside the heap, such as `Buffer` contents. A 50 MB buffer showed as `external` and `arrayBuffers` near 50 MB while `heapUsed` stayed near 4 MB (checked) |

A leak in `external` (buffers, native modules) does not show in heap snapshots. Watch `rss` and `external` too.

## Out of memory symptoms

- Node prints `FATAL ERROR: Reached heap limit Allocation failed - JavaScript heap out of memory`. The heap limit is set by V8 and can be changed with `--max-old-space-size=<MB>`. Raising it buys time. It does not fix a leak.
- In a container, the process disappears with exit code 137 and the orchestrator reports `OOMKilled`. The app often logs nothing.
- In Python, `MemoryError`, or the `OS` kills the process.
- In the browser, the tab crashes or slows down more and more over a long session.

## Find what is retained, Node

1. Take a heap snapshot after warm-up, run the suspect operation many times, collect garbage, take a second snapshot.
2. Compare the two. The types whose count grew by about the number of operations are the leak, or are held by it.
3. Follow the retainers of one leaked object up to a root (a module variable, a global, an event emitter, a timer, a cache).

Ways to write a snapshot.

```js
import { writeHeapSnapshot } from 'node:v8';
console.log('wrote', writeHeapSnapshot(`after-${Date.now()}.heapsnapshot`));
```

`node --heapsnapshot-near-heap-limit=1 app.js` writes one automatically just before the process runs out of heap. With a 40 MB limit in the lab it wrote the snapshot, then crashed with the heap limit error. `node --heap-prof` records where allocations happened, see `../experiment-loop/profiling-tools.md`. Snapshots open in the Memory panel of Chrome DevTools, where the comparison view and the retainers tree do steps 2 and 3.

An agent without a browser can compare two snapshots by object type with a short script. Run on the lab snapshots, it showed forty thousand new `Session` objects and forty thousand closures and contexts between round 1 and round 3, which is two per call and matches the leaking closure.

```js
// usage: node count-objects.mjs before.heapsnapshot after.heapsnapshot
import { readFileSync } from 'node:fs';
function counts(file) {
  const snap = JSON.parse(readFileSync(file, 'utf8'));
  const { node_fields, node_types } = snap.snapshot.meta;
  const step = node_fields.length;
  const typeAt = node_fields.indexOf('type'), nameAt = node_fields.indexOf('name'), sizeAt = node_fields.indexOf('self_size');
  const out = new Map();
  for (let i = 0; i < snap.nodes.length; i += step) {
    const type = node_types[0][snap.nodes[i + typeAt]];
    if (type !== 'object' && type !== 'closure') continue;
    const name = snap.strings[snap.nodes[i + nameAt]];
    const c = out.get(name) || { n: 0, bytes: 0 };
    c.n++; c.bytes += snap.nodes[i + sizeAt]; out.set(name, c);
  }
  return out;
}
const a = counts(process.argv[2]), b = counts(process.argv[3]);
[...b].map(([name, c]) => [name, c.n - (a.get(name)?.n || 0), c.bytes - (a.get(name)?.bytes || 0)])
  .sort((x, y) => y[1] - x[1]).slice(0, 10)
  .forEach(([name, dn, db]) => console.log(String(dn).padStart(8), 'objects', String(db).padStart(10), 'bytes', name));
```

Snapshots are large (tens of megabytes for a small app) and they pause the process while being written. Take them in a test or staging environment, not on a busy production server, unless you have no other way.

## Find what is retained, Python

`tracemalloc` compares allocations between two points by source line. Run with Python 3.12, it pointed at the line that stored each new entry in a module level dict, 20.5 MB over twenty thousand entries.

```python
import tracemalloc
tracemalloc.start(10)                 # keep 10 frames per allocation
before = tracemalloc.take_snapshot()
for i in range(20000):
    handle(i)
after = tracemalloc.take_snapshot()
for stat in after.compare_to(before, 'lineno')[:10]:
    print(stat)
```

Use `'traceback'` instead of `'lineno'` to see the call chain that allocated. `gc.get_referrers(obj)` shows who holds one object. Third party tools such as `objgraph` draw reference chains (not installed here, not verified).

Constant strings may be shared. In the lab, `'x' * 1000` stored twenty thousand times took almost no memory, because Python folded it into one constant. Make test data unique when you measure.

## Find what is retained, browser

Use the Memory panel. Take a snapshot, do the action (open and close a dialog, navigate away and back) several times, take another, and compare. Look for detached `DOM` nodes (removed from the page but still referenced from JavaScript) and growing arrays of listeners. The allocation timeline shows objects created during the action that were never freed.

## Usual causes

| Cause | Typical shape | Fix |
|---|---|---|
| Event listeners never removed | `emitter.on(...)` or `addEventListener` in code that runs per request or per mount | Remove in cleanup. Node warns `MaxListenersExceededWarning` when more than ten pile up on one event |
| Timers never cleared | `setInterval` per component or per connection | Clear in cleanup or on close |
| Caches with no limit | A module level `Map` keyed by id, a memoize with no eviction | A size limit or a time limit. An unbounded cache is a leak with a nicer name |
| Closures holding large objects | A callback stored long term that captured a request or a buffer | Capture only what is needed |
| Global collections | Arrays of sessions, logs, results that only grow | Bound them, or write to storage |
| Unbounded queues | Producers faster than consumers | Backpressure, a bounded queue |
| Detached `DOM` | Removed nodes still referenced from state or a closure | Drop the reference on unmount |
| Reference cycles with finalizers | Older Python patterns with `__del__` | Break the cycle, or use `weakref` |
| Native memory | Buffers, image libraries, database drivers | Watch `rss` and `external`, close native handles |

`WeakMap`, `WeakRef` and Python's `weakref` let you attach data to an object without keeping it alive. Use them for caches keyed by objects.

## Fix and prove it

1. Remove the reference that retains the memory, at the place that creates it.
2. Rerun the same loop as at the start. The floor after collection must stay flat over many rounds.
3. Keep a test that runs the operation many times and asserts the heap stays within a bound, if the project can afford it. Make the bound generous so it does not flake.
4. Report the before and after growth per round, and what held the memory.

## Related

- [performance.md](performance.md): gc pause, memory pressure that shows up as slowness.
- [crashes-and-errors.md](crashes-and-errors.md): exit code 137, crashes from running out of memory.
- [feedback-loops.md](feedback-loops.md): loop, the repeated operation that shows growth.
- [../experiment-loop/profiling-tools.md](../experiment-loop/profiling-tools.md): heap snapshot, profiler commands per platform.
- [../experiment-loop/caching.md](../experiment-loop/caching.md): unbounded cache, eviction and memory ceilings for caches.
