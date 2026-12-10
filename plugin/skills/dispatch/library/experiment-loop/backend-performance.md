# Backend and database performance fixes

The checklist and worked fixes for slow servers, covering one query per row, unbounded lists, query plans and indexes, connection pools, API handlers and infrastructure.

Keywords: backend performance, database performance, n+1 query, n plus 1, eager loading, pagination, explain analyze, query plan, seq scan, index, composite index, partial index, expression index, covering index, connection pool, pool exhaustion, pgbouncer, slow query, api latency, p95, 백엔드 성능, 데이터베이스 성능, 쿼리 최적화, 실행 계획, 인덱스, 커넥션 풀, 느린 쿼리, 페이지네이션

## One query per row (N+1)

The most common backend bottleneck. A list query followed by one query per item for a related record. Load grows linearly with the list.

```ts
// Before. One query for tasks, then one per task for its owner.
const tasks = await db.tasks.findMany();
for (const task of tasks) {
  task.owner = await db.users.findUnique({ where: { id: task.ownerId } });
}

// After. One query with the relation included (a join or a batched IN query, depending on the ORM).
const tasks = await db.tasks.findMany({ include: { owner: true } });
```

The same pattern appears in API clients (one HTTP call per item) and in GraphQL resolvers. Use bulk endpoints or a batching loader.

## Unbounded lists

Every list endpoint paginates with a limit and a stable order. Never select a whole table.

```ts
const tasks = await db.tasks.findMany({
  take: 20,
  skip: (page - 1) * 20,
  orderBy: { createdAt: 'desc' },
});
```

Offset pagination gets slower on deep pages, because the database still walks the skipped rows. For large or infinite lists, use keyset (cursor) pagination on an indexed column, such as `WHERE created_at < :last_seen ORDER BY created_at DESC LIMIT 20`, with a tie breaker column if values can repeat.

## Queries that ignore their index

"Add an index" is a guess. The query plan is the measurement. The examples use PostgreSQL. Other databases have their own `EXPLAIN`.

```sql
EXPLAIN ANALYZE
SELECT id, title FROM tasks
WHERE owner_id = 42 ORDER BY created_at DESC LIMIT 20;
```

`EXPLAIN ANALYZE` really runs the statement. Wrap an `UPDATE` or `DELETE` in a transaction you roll back.

Capture the plan before the fix. It is the baseline. Three things in it decide the fix.

| What you see | What it means | Fix |
|---|---|---|
| `Seq Scan` on a large table where you expected an index | No usable index for this filter | An index shaped for the query, or find why the existing one is unusable |
| Estimated `rows=` off from actual by ten times or more | Stale statistics, so the planner chose on bad information | Run `ANALYZE` on the table before touching indexes |
| A `Sort` node above the scan | The index covers the filter but not the `ORDER BY` | A composite index with the sort column |

Index for the shape of the query, not one column alone. In a composite index, equality columns go first, then the range or sort column.

```sql
CREATE INDEX idx_tasks_owner_created ON tasks (owner_id, created_at DESC);
```

When a plain index will not help.

| Situation | Why | What works |
|---|---|---|
| Filtering on a dominant value, such as a status that is 95 percent `active` | A sequential scan is really cheaper, so the planner ignores the index | Nothing for the common value. A partial index serves the rare value, such as `WHERE status = 'failed'` |
| Leading wildcard, `LIKE '%term'` | A B-tree cannot seek without a prefix | A trigram index (`pg_trgm`) or full text search |
| A function on the column, `WHERE lower(email) = ?` | The plain column index is unusable | An expression index on `lower(email)` |
| A write heavy table | Every index slows every `INSERT` and `UPDATE` | Measure the write cost, not just the read gain |

More index rules.

- [ ] A covering index for hot read paths, so an index only scan skips the table fetch (`INCLUDE` columns in PostgreSQL).
- [ ] Unused and duplicate indexes dropped. They cost writes and buy nothing. In PostgreSQL, `pg_stat_user_indexes` shows how often each index is scanned.
- [ ] Rerun the plan after the change. An index that did not change the plan is reverted. It is not free, since it still costs on every write.
- [ ] On a busy production table, build indexes with `CREATE INDEX CONCURRENTLY` so writes are not blocked.

## Connection pool exhaustion

The signature is distinctive. Every endpoint slows at once, the slow time is spent waiting for a connection rather than running queries, and the database shows mostly idle sessions.

```ts
// Avoid. A pool per request or per module. Under serverless this multiplies by instance count.
// Prefer. One pool per process, sized against the database ceiling.
import pg from 'pg';
const pool = new pg.Pool({
  max: 10,                        // instances times max must stay under max_connections
  idleTimeoutMillis: 30_000,
  connectionTimeoutMillis: 5_000, // fail fast instead of queueing forever
});
```

Checklist.

- [ ] One pool per process, not per request or per module.
- [ ] Instances times pool max stays under the database's `max_connections`, with room for admin and migration connections.
- [ ] A connection timeout set, so exhaustion fails fast.
- [ ] Before resizing, find what holds connections. Long transactions, a missing `await` that never releases a client, leaked clients, slow queries inside transactions.
- [ ] Serverless or autoscaling apps go through a multiplexing proxy (PgBouncer, RDS Proxy) instead of a bigger pool.

Bigger is not faster. A pool larger than what the database can run at once moves the queue from the app into the database, where it is harder to see.

## API handlers

- [ ] Response time under about 200 ms at p95 for ordinary reads. A rule of thumb, set your own target from the user path.
- [ ] No heavy synchronous computation in request handlers. In Node it blocks every other request. Move it to a worker or a queue.
- [ ] Bulk operations instead of loops of single calls.
- [ ] Responses compressed with gzip or brotli.
- [ ] Caching at the right layer (see `caching.md`).
- [ ] Slow query logging turned on, for example `log_min_duration_statement` in PostgreSQL.

## Infrastructure

- [ ] A CDN for static assets.
- [ ] Servers close to users, or edge hosting.
- [ ] Horizontal scaling set up where load needs it.
- [ ] A health check endpoint for the load balancer.

## Memory and CPU

- Memory that grows without limit. Take heap snapshots some minutes apart and compare what grew. Usual causes are listeners never removed, intervals never cleared, unbounded caches and module level arrays.
- CPU spikes. Take a CPU profile during the spike (see `profiling-tools.md`). Check regular expressions with nested quantifiers for catastrophic backtracking.

## Common backend anti-patterns

| Anti-pattern | Effect | Fix |
|---|---|---|
| One query per row | Database load grows with list size | Joins, includes or batch loading |
| Unbounded queries | Memory exhaustion, timeouts | Paginate, add a limit |
| Missing indexes | Reads slow down as data grows | Index filtered and sorted columns, shaped to the query |
| Indexing without reading the plan | Write cost paid, read gain unproven | Plan before and after, revert if unchanged |
| Redundant or unused indexes | Every write pays for them | Check usage statistics, drop what nothing reads |
| A pool per request | Exhausts connections under load | One pool per process, a proxy for serverless |

## Related

- [performance-workflow.md](performance-workflow.md), shared keyword backend performance, the measure first method these fixes plug into.
- [caching.md](caching.md), shared keyword api latency, caching strategy and safety.
- [profiling-tools.md](profiling-tools.md), shared keyword slow query, query logs, CPU profiles and heap snapshots.
- [vet-the-number.md](vet-the-number.md), shared keyword p95, checking that a measured win is real.
- [../code-review/correctness-and-edge-cases.md](../code-review/correctness-and-edge-cases.md), shared keyword correctness, a faster query that returns a wrong result is a regression.
- [../root-cause.md](../root-cause.md), shared keyword slow query, a wrong result or a crash is a bug to trace, not a tuning loop.
