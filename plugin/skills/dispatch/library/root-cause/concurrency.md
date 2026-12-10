# Races, deadlocks and shared state

How to debug bugs that depend on the order in which concurrent work runs, from lost updates and check-then-act races to deadlocks, duplicate delivery and state shared between requests.

Keywords: race condition, data race, lost update, check then act, deadlock, livelock, lock ordering, mutex, concurrency bug, async await interleaving, shared state, thread safety, optimistic locking, idempotency, duplicate messages, message ordering, 동시성, 경쟁 상태, 레이스 컨디션, 데드락, 교착 상태, 공유 상태, 락, 동시성 버그, 멱등성

## What makes these bugs hard

They depend on timing, so they appear rarely, vanish under a debugger, and come back under load. The method is the same as for any bug, with one change. The loop aims for a higher failure rate rather than a clean repro (`feedback-loops.md`), and the strongest evidence is a delay inserted at one point that makes the failure nearly certain.

## Where concurrency hides

It is not only threads.

- Every `await` in JavaScript or Python `asyncio` is a point where other work can run. Code that reads, awaits, then writes can interleave with another call of itself.
- Several requests in one server process share module level variables.
- Several processes or servers share a database, a cache, a file or a queue.
- Background jobs and retries run alongside the request that started them.
- Browsers fire events, timers and network responses in orders you did not plan for. A response for an old search can arrive after the response for a new one.

## The common shapes

| Shape | What happens | Sign |
|---|---|---|
| Lost update | Two callers read the same value, each writes back its own result, one write is lost | Totals or counters lower than expected |
| Check then act | Check that a name is free, then create it. Another caller creates it in between | Duplicates despite a check |
| Stale response | An older request finishes last and overwrites newer state | The page shows results for the previous input |
| Use after teardown | A callback runs after the object, connection or test was closed | Errors after a test ends, writes to a closed handle |
| Deadlock | Two workers each hold a lock the other needs | A hang with no error, threads all waiting |
| Livelock and retry storms | Workers keep backing off and retrying into each other | High activity, no progress |
| Duplicate delivery | A queue delivers a message twice, a client retries a request that already succeeded | Double charges, double emails |
| Out of order delivery | Events arrive in a different order than sent | State moves backward |
| Shared request state | A module level variable holds one user's data while another request reads it | Data from one user shown to another |

## A lost update you can run

In the lab this failed every time with Node 24. Two withdrawals of 30 and 50 from 100 left 50 or 70 instead of 20, because each read the balance before the other wrote.

```js
const db = { balance: 100 };
const delay = (ms) => new Promise((r) => setTimeout(r, ms));
async function withdraw(amount, jitter) {
  const current = db.balance;      // read
  await delay(jitter);             // any await lets another caller run
  db.balance = current - amount;   // write back a stale value
}
await Promise.all([withdraw(30, Math.random() * 5), withdraw(50, Math.random() * 5)]);
```

The same with threads in Python 3.12. Four threads each adding one a hundred thousand times, with a yield now and then, ended at 100000 instead of 400000. Python's global interpreter lock does not make a read followed by a write atomic.

## Debugging steps

1. Write down the shared thing. Which variable, row, file, key or message is touched by more than one worker?
2. List every place that reads it and every place that writes it.
3. Find the window. Between which read and which write can another worker run? Every `await`, every I/O call, every lock release is a candidate.
4. Widen the window on purpose. Add a delay at that point and run two workers at once. If the failure becomes nearly certain, the hypothesis is confirmed.
5. Log with timestamps and a worker id at each read and write, then line the logs up by time. The interleaving shows directly.

## Deadlocks and hangs

- Get every thread's stack while it is stuck. In Python, `faulthandler.dump_traceback_later(30, exit=True)` does it after 30 seconds. In the lab, it showed one thread waiting on lock B while holding A, and the other waiting on A while holding B. For other runtimes, a thread dump tool such as `jstack` for the Java virtual machine, or the debugger's pause button, gives the same view (not run here).
- In a database, look at the waiting queries and the locks they wait for. PostgreSQL detects deadlocks between transactions and aborts one with an error that names both. Lock timeouts look like slowness instead.
- The fix is a consistent order. Every worker takes locks in the same global order, holds them as briefly as possible, and never awaits slow work while holding one. Timeouts on lock waits turn a silent hang into an error you can see.

## Fix directions

Pick the one that fits the shape. Each of the first three was run in the lab.

- Serialize work per key in one process. A small queue per key made the Node example come out at 20 every time.

```js
const queues = new Map();
function serialize(key, fn) {                    // run calls for one key one after another
  const prev = queues.get(key) || Promise.resolve();
  const next = prev.then(fn, fn);
  queues.set(key, next.catch(() => {}));
  return next;
}
```

- Do the read and the write in one atomic step where the data lives. In `SQL`, `UPDATE acct SET balance = balance - 30 WHERE id = 1` instead of reading the balance into the app and writing it back.
- Optimistic locking with a version column. The update includes `AND version = ?` and bumps the version. When it changes zero rows, someone else got there first, so reread and retry. In SQLite, the first of two updates based on the same version changed one row and the second changed zero.
- A unique constraint in the database for check then act. Let the insert fail and handle the error, instead of checking first.
- Pessimistic locks (`SELECT ... FOR UPDATE`) when conflicts are frequent and retries are costly.
- Idempotency keys for operations that may be retried or delivered twice. Store the key with the result and return the stored result on a repeat.
- For stale responses in the browser, cancel the old request (`AbortController`) or ignore responses whose request id is not the latest.
- Remove shared request state. Pass context explicitly or use the runtime's request scoped storage (`AsyncLocalStorage` in Node, `contextvars` in Python).
- For threads, a lock around the read and the write, or an atomic counter type.

Tools that detect races automatically exist for some languages, such as the race detector in Go (`go test -race`) and ThreadSanitizer for C, C++ and Rust. They were not available on this machine.

## Testing the fix

- Keep the delay that widened the window, and run many workers at once. The fixed code must pass every time under that stress.
- Run it hundreds of times. A race fixed in 99 runs out of 100 is not fixed.
- Then remove the stress delay from product code. A test may keep an injected delay through a hook built for testing.
- Add a regression test that runs two operations concurrently and checks the final state.

## Related

- [flaky-and-timing.md](flaky-and-timing.md): race condition, flaky tests caused by timing.
- [performance.md](performance.md): hang, telling a hang from a slowdown.
- [feedback-loops.md](feedback-loops.md): raise the rate, loops for rare failures.
- [defense-in-depth.md](defense-in-depth.md): guards, layers that make the bad state impossible.
- [../experiment-loop/caching.md](../experiment-loop/caching.md): stampede, concurrent cache misses and request coalescing.
- [../code-review/concurrency-and-state.md](../code-review/concurrency-and-state.md): shared state, what reviewers check for concurrency.
