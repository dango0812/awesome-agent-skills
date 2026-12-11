# Concurrency and state

How to review a diff for races, non-atomic writes, duplicate and retried work, state machines that settle records the wrong way, and jobs that run twice or never stop.

Keywords: race condition, concurrency, atomic update, check then write, toctou, find or create, unique constraint, idempotency, idempotency key, retry, double submit, state machine, status transition, background job, queue, transaction, event loop blocking, cache bypass, 동시성, 경쟁 조건, 레이스 컨디션, 원자적 업데이트, 멱등성, 중복 요청, 재시도, 상태 머신, 트랜잭션, 백그라운드 작업

## When this pass applies

Run it whenever the diff writes shared state. A database row, a file, a cache entry, a counter, a queue message, a status field, an external side effect such as a charge or an email. Judge it against the expected load you found in the review intake, and say which load you assumed. One person running a script sees few races. A web app with several processes sees them every day.

A race needs a trigger like any other finding. Name the two actors and the interleaving, such as "two requests both read count 4, both write 5, one increment is lost".

## Procedure

1. List every write the diff adds or changes, with the read that decides it.
2. For each pair of read then write, ask what happens if a second actor runs between them. A second request, a second worker, the same job retried, the user's second click.
3. Check whether the database or the platform already makes it safe. A unique index, a conditional update, a transaction at the right isolation, a lock, an idempotency key.
4. For each status field, build the transition list and check each transition is one atomic update.
5. For each retry, loop or job, check the cap, the backoff and what a repeat does.
6. For each state machine that settles pending records, build the matrix in the section below.
7. Search for the same pattern at every other entry point before you rate it.

## Races to hunt

### Check then write

Code reads a row, decides, then writes, with nothing stopping a second actor from doing the same in between.

- A lookup followed by an insert, such as "find user by email, create if missing", with no unique index. Two calls at once create two rows.
- A balance or quota checked in code, then decremented in a separate statement.
- A file checked for existence, then created.

The fix is to let the store decide in one step.

```sql
-- Claim a job only if it is still queued. Check the affected row count.
UPDATE jobs SET status = 'running' WHERE id = ? AND status = 'queued';

-- Find or create, safe under concurrency, with a unique index on email.
INSERT INTO users (email) VALUES (?) ON CONFLICT (email) DO NOTHING RETURNING id;
-- No row returned means it already existed. Select it.
```

Both statements were run in SQLite 3.45 from Python 3.12. The second identical claim updated 0 rows, and the second insert returned no row. PostgreSQL accepts the same syntax. In MySQL use `INSERT ... ON DUPLICATE KEY UPDATE` or catch the duplicate key error.

When a unique index is not possible, catch the duplicate key error and retry the read, or take a row lock with `SELECT ... FOR UPDATE` inside a transaction.

### Status transitions

A status change read in code, then written with a plain update, lets two workers both move `queued` to `running`, or lets a late `cancel` overwrite a `done`. Each transition should be one statement whose `WHERE` names the old status, and the code should treat zero affected rows as "someone else got there first".

### Counters and accumulators

`count = count + 1` computed in code loses updates. Push the arithmetic into the store, such as `UPDATE ... SET count = count + 1`, or use an atomic increment in the cache.

### Double submit

A user who clicks twice, a mobile client that resends on a flaky network, a browser that replays a form. Disabling the button helps the user but proves nothing. The server must hold the line with an idempotency key or a unique constraint.

### State in one process that must be shared

A rate limiter, a lock, a cache or a counter held in a module variable works on a laptop and breaks with two processes or two servers. Ask how many processes run in production. When more than one, the state belongs in the database, a shared cache or the queue.

## Atomicity and transactions

- Several writes that must all land or none land need one transaction. Look for a crash point between them. Writing the order, then the payment, then the stock change, with a failure after the second, leaves the data inconsistent.
- Order matters when there is no transaction. Write the record that makes the others findable last, or make each step safe to repeat.
- Side effects outside the database, such as an email, a charge or a webhook, cannot roll back. Send them after the commit, or record the intent in the same transaction and let a worker send it. That is the outbox pattern.
- A query on a fresh pool connection inside a caller's open transaction holds two connections and cannot see the rows the transaction wrote but has not committed. On a hot path that exhausts the pool. Pass the transaction's connection through instead.
- Long transactions that wait on network calls hold locks and block other writers. Keep network calls outside.

## Idempotency and retries

- Every state-changing endpoint that a client, a proxy or a queue can retry should give the same result when the same request arrives twice. Payment, signup, order creation, sending a message.
- The usual design is an idempotency key sent by the client. Store the key in a table with a unique constraint in the same transaction as the work, and on a repeat return the stored response instead of doing the work again. A minimal version, checked in SQLite from Python, inserts the key first and treats a duplicate key error as "replay the stored answer".
- A retry wrapper needs a cap on attempts, backoff that grows, and jitter so many clients do not retry in step. Random jitter does not need a cryptographic source.
- Retry only errors that can succeed later, such as timeouts, 429 and 503. Retrying a 400 or a validation error wastes calls and can repeat side effects.
- A retry, loop or fan-out around a paid call, such as a model API, a cloud machine or a paid search, with no bound on count or spend is a must fix on sight. See the money checks in [error-handling-review.md](error-handling-review.md).
- A retry wrapper around a local call that cannot fail transiently is dead weight. See [maintainability-and-simplification.md](maintainability-and-simplification.md).

## Jobs, queues and schedules

- Most queues deliver at least once. A job must be safe to run twice. Check for a guard such as a processed marker, a conditional update or an idempotency key.
- A scheduled job that can take longer than its interval will overlap with its next run. Add a lock or a skip if running.
- A message that always fails, a poison message, should go to a dead letter queue after a few tries instead of blocking the queue.
- A background job that fails must alert someone or show up somewhere. Silent job failure is an error handling finding.
- A job that processes a batch must record progress so a crash at item 3 of 5 does not redo or skip items.

## State machines that settle pending records

Use this when the diff adds or changes a record with a kind and a pending status that an owner action settles. Proposals, holds, approvals, moderation or review queues, invitations, change requests.

Why it matters. Kinds that share a code path look tested when only one of them is. In one real failure, accepting a "deactivate" proposal went down the "remove" path and deleted user data, because only "remove" had a test.

### Build the matrix

1. Find the machine. Read the settle path after the diff, not only the hunks.
2. List every kind the settle path handles. Each enum value, each `case`, each key in a dispatch table. A `case` that falls through to a sibling is still its own kind. Include kinds the diff did not add when it changed the shared path.
3. List every owner action that settles a pending record. Accept or approve, drop or reject, and any others such as expire, withdraw or release.
4. For each kind and action pair, write the row that should remain, from what the kind means to the owner, not from what the code does. Say what happens to the target record (deleted, kept, deactivated, rewritten) and to the proposal's own status. A deactivate keeps the record with its flag off. A replace of the same claim keeps it. Only a remove deletes. A drop leaves the target untouched.
5. Map each cell to a test, as `path:line`, that settles a pending record of exactly that kind with exactly that action and checks the resulting row. A test of a sibling kind does not count. A test that only checks the status field does not count. A test that mocks the store does not count. Write "none" when nothing covers it. Never invent a path.

```
Machine: proposals (app/proposals/settle.ts)
| Kind       | Action | Expected row                                 | Test              |
| ---------- | ------ | -------------------------------------------- | ----------------- |
| remove     | accept | target deleted, proposal accepted            | test/settle.ts:40 |
| deactivate | accept | target kept with active=false, accepted      | none              |
| replace    | accept | target kept and rewritten, accepted          | none              |
| any        | drop   | target untouched, proposal dropped           | test/settle.ts:72 |
```

### Findings from the matrix

- Untested cell. Must fix. One finding per cell with no test, stating the expected row and a test sketch that settles a pending record of that kind and asserts the row.
- Wrong row. Must fix. The code leaves a different row than the matrix says, such as a deactivate that deletes. Cite the line that takes the wrong path.
- Collapsed kinds. Must fix. A branch that sends several kinds down one destructive path is a finding at that line, even when one kind is tested.

Never mark a cell covered because a sibling's test passes through the same function. Never drop a kind or an action to shrink the matrix.

## Async code that blocks

In an async server, a blocking call stalls every request on that event loop. In Python look for these inside `async def`.

- `subprocess.run`, `open` on large files, `requests.get`, or a sync database driver. Use `asyncio.to_thread`, an async client such as `httpx.AsyncClient`, or `loop.run_in_executor`.
- `time.sleep`. Use `await asyncio.sleep`.

In Node, look for `fs.readFileSync`, `execSync` or heavy CPU loops in a request handler. This overlaps with [performance-review.md](performance-review.md), which owns the general slowness checks.

## A new cache in front of a guarded call

A cache placed in front of a call that checks something can let a hit skip the check. For each new cache, name every policy the uncached call enforces. Authorization, tenancy, quota, rate limit, consent, freshness. If a hit skips any of them, for example a response cached per URL and served to a different user, that is a broken trust boundary and a must fix. Also check the cache key includes everything the result depends on, such as the user, the tenant, the locale and the permissions.

## Tests for this area

- A race fix should come with a test that runs two actors at once, or that forces the interleaving with a barrier, and fails without the fix.
- An idempotent endpoint needs a test that sends the same request twice and checks one side effect.
- A job needs a test that runs it twice on the same input.
- See [test-review.md](test-review.md) for judging those tests, and [../root-cause/concurrency.md](../root-cause/concurrency.md) for reproducing a race you suspect.

## Do not flag

- A race on data only one process ever touches, when the expected load says so. State the assumption.
- A missing lock where the store already enforces the rule with a unique index or a conditional update.
- Non-cryptographic randomness used for retry jitter or sampling.

## Common mistakes

- Trusting a disabled button or a frontend check to prevent double submits.
- Adding a mutex in process memory and calling the race fixed when several servers run.
- Reporting "possible race" with no named second actor.
- Wrapping network calls inside a database transaction.
- Testing one kind of a state machine and assuming its siblings follow.

## Related

- [correctness-and-edge-cases.md](correctness-and-edge-cases.md) shares "double click". Repeated input as an edge case.
- [data-and-migrations.md](data-and-migrations.md) shares "unique constraint". Adding the index that makes a write safe.
- [error-handling-review.md](error-handling-review.md) shares "partial failure". What a crash between writes leaves behind.
- [test-review.md](test-review.md) shares "race test". Proving the fix with a test that fails without it.
- [performance-review.md](performance-review.md) shares "event loop blocking". Slowness checks in depth.
- [security-review.md](security-review.md) shares "cache bypass". A cache that skips an auth check.
- [../root-cause/concurrency.md](../root-cause/concurrency.md) shares "race condition". Reproducing and fixing a race once it is suspected.
- [../split-work/sharing-resources-between-agents.md](../split-work/sharing-resources-between-agents.md) shares "lock". Shared state between parallel agents.
