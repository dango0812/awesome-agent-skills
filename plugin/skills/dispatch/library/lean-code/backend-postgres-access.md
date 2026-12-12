# Postgres access from serverless functions

How to connect to Postgres from Vercel functions (Neon, postgres.js, Drizzle or Kysely) and write queries that are pooled, parameterized, scoped to the user, transactional where they must be, indexed for their own access pattern, and migrated safely.

Keywords: postgres, postgres.js, neon, connection pooling, pgbouncer, pooled connection string, prepared statements, prepare false, transaction, select for update, unique constraint, user scoping, keyset pagination, n+1 query, index, migration, drizzle, kysely, prisma, statement timeout, 데이터베이스, 트랜잭션, 커넥션 풀, 쿼리, 인덱스, 마이그레이션, 페이지네이션, 사용자별 데이터 격리

## When to open this

- You are setting up the database client for a Next.js app on Vercel, or the app runs out of connections.
- You are writing a query, a transaction, a list endpoint or a migration.
- You are choosing between raw SQL, Drizzle, Kysely and Prisma.

Review-side checklists live elsewhere. Schema change safety is [../code-review/data-and-migrations.md](../code-review/data-and-migrations.md), races are [../code-review/concurrency-and-state.md](../code-review/concurrency-and-state.md), and slow queries are [../experiment-loop/backend-performance.md](../experiment-loop/backend-performance.md).

Checked on 2026-12-12 against the postgres.js README (version 4.3.0 on npm), neon.com and vercel.com docs. Re-check pooler and driver behavior when either is upgraded.

## Two connection strings, two jobs

Neon gives each branch a direct connection string and a pooled one. The pooled host has `-pooler` added to the endpoint ID and goes through PgBouncer in transaction mode.

| Use the pooled URL for | Use the direct URL for |
|---|---|
| The running app, every request | Schema migrations |
| Serverless and short-lived connections | `pg_dump` and `pg_restore` |
| | `CREATE INDEX CONCURRENTLY`, logical replication |
| | `LISTEN`/`NOTIFY` and anything that needs session state |

Keep them in two variables, for example `DATABASE_URL` (pooled) and `DATABASE_URL_UNPOOLED` (direct), and make the migration tool read only the direct one.

In transaction mode a server connection belongs to you only for one transaction. Neon's docs list what breaks on the pooled URL. `SET` and `RESET`, `LISTEN`, `WITH HOLD` cursors, SQL-level `PREPARE`, temporary tables and session-level advisory locks. A plain `SET search_path` can even leak to other clients. Use `SET LOCAL` inside a transaction, schema-qualify names, or use the direct URL.

Neon's pooler limits, from its docs. Up to 10,000 client connections, a pool per user per database sized at 90 percent of `max_connections`, and a query waits up to 120 seconds for a pooled connection before failing with `query_wait_timeout`. Long transactions are what fill the pool, so keep them short.

## One client per process

```ts
// lib/server/db.ts
import 'server-only';
import postgres from 'postgres';

export const sql = postgres(process.env.DATABASE_URL!, {
  max: DB_POOL_MAX,          // small. Many instances each hold their own pool
  idle_timeout: DB_IDLE_SECONDS, // close idle connections instead of holding them forever
  connect_timeout: DB_CONNECT_SECONDS,
  // prepare: false,         // see the next section before deciding
});
```

- Create the client once at module level and import it everywhere. Never create one per request.
- postgres.js defaults to `idle_timeout: 0`, which never closes idle connections. Its README suggests setting `idle_timeout` or `max_lifetime` on serverless.
- Fluid compute reuses warm instances and runs several requests in one instance, which is what makes a pool worth having. Neon's own guidance for Fluid compute is a normal TCP driver with a pool.
- Vercel's `attachDatabasePool` from `@vercel/functions` releases idle clients before a function is suspended. Its docs name `pg`, MySQL2, MariaDB, MongoDB, ioredis and Cassandra as supported. postgres.js is not named, so verify it against the package before relying on it, and keep a short `idle_timeout` either way.
- On classic (non-Fluid) serverless or the edge, Neon's HTTP or WebSocket driver (`@neondatabase/serverless`) avoids paying for a TCP handshake on every cold request.
- `next dev` can re-evaluate modules on edits. If you see connection counts climb during development, keep the client on `globalThis` in development only.

## Prepared statements behind PgBouncer

postgres.js prepares statements by default (`prepare: true`). Whether you need `prepare: false` depends on the pooler, and the README has a table for it.

| Pooler mode | postgres.js option |
|---|---|
| Session | none |
| Transaction, with PgBouncer's `max_prepared_statements` (1.21 and later) | none |
| Transaction, without it | `prepare: false` |

Neon's pooler runs with `max_prepared_statements=1000` and supports protocol-level prepared statements, so on Neon the default works. Two reasons to set `prepare: false` anyway.

- The README warns that a statement prepared before a column changed type can keep the old parameter types, and where Postgres can cast silently there is no error to notice. If your deploys change column types while old code still runs, turn preparing off.
- Supabase's transaction pooler and older PgBouncer setups do not support prepared statements. Drizzle's Supabase guide says to pass `{ prepare: false }` there.

With `prepare: false` each parameterized query is described before it runs, which costs a round trip. Measure before you care.

## Parameterized queries only

postgres.js tagged templates send every `${value}` as a bound parameter. That is the whole injection defense, so never build SQL as a string.

```ts
// Values. Always parameters.
await sql`select id, title from notes where user_id = ${userId} and id = ${noteId}`;

// Lists. Pass an array through sql().
await sql`select id, title from notes where user_id = ${userId} and id in ${sql(ids)}`;

// Identifiers. Quote them with sql(), and only from an allowlist.
const SORTABLE = { created: 'created_at', title: 'title' } as const;
const column = SORTABLE[sortKey]; // sortKey already validated by zod as keyof SORTABLE
await sql`select id, title from notes where user_id = ${userId} order by ${sql(column)} desc`;

// Optional clauses. Compose fragments.
const search = q ? sql`and title ilike ${'%' + q + '%'}` : sql``;
await sql`select id, title from notes where user_id = ${userId} ${search}`;
```

- `sql.unsafe(text)` sends raw text. Its README warns about injection in the same sentence. It belongs in migrations and admin scripts, not in request paths.
- A `LIKE` pattern built from user input still treats `%` and `_` as wildcards. Escape them if exact substring matching matters.
- Query errors carry the `query` and `parameters` as non-enumerable fields, so `JSON.stringify(error)` does not leak them into logs. Keep it that way and do not log `error.parameters`.

## Scope every query by user

The app has users, so almost every table has a `user_id`, and almost every query needs `where user_id = ${user.id}`.

- Make data functions take the user ID as their first argument (`listNotes(userId, cursor)`), so a call without it does not compile.
- Scope writes the same way. `update ... where id = ${id} and user_id = ${userId}` and check the returned row count. Zero rows means not found or not yours, and both return 404.
- Child tables either carry `user_id` too or are reached only through a join to a parent that is scoped.
- Postgres row-level security is a second layer, not a replacement. On the pooled URL the user has to be set per transaction (`select set_config('app.user_id', ${userId}, true)` inside `sql.begin`), because session settings do not survive transaction pooling.

## Transactions

```ts
const transfer = await sql.begin(async (tx) => {
  const [from] = await tx`
    select id, balance from wallets
    where id = ${fromId} and user_id = ${userId}
    for update`;
  if (!from) throw new HttpError(404, 'NOT_FOUND', 'Wallet not found');
  if (from.balance < amount) throw new HttpError(409, 'INSUFFICIENT_FUNDS', 'Not enough balance');

  await tx`update wallets set balance = balance - ${amount} where id = ${from.id}`;
  await tx`update wallets set balance = balance + ${amount} where id = ${toId}`;
  return { ok: true };
});
```

- Inside `sql.begin`, use the `tx` the callback receives. A query on the outer `sql` runs on another connection, outside the transaction. postgres.js rejects a pool query that leaves its connection mid-transaction with `UNSAFE_TRANSACTION`.
- Anything thrown inside the callback rolls back. A nested `sql.begin` on `tx` runs in a savepoint.
- `select ... for update` locks the rows you read, so a second request waits instead of reading a stale balance. For simple counters, a single `update ... set n = n + 1 ... returning n` is atomic without a lock.
- Let unique constraints decide races. `insert ... on conflict do nothing returning id` tells you whether you won. Catch `PostgresError` with `code === '23505'` where a duplicate is a user error, and return 409.
- Keep transactions short. Never call the Claude API, upload to storage or send email inside one. Do slow work first, then open the transaction to record the result.
- Transaction-level advisory locks (`pg_advisory_xact_lock`) work through the pooler. Session-level ones do not.

### Idempotency keys in the database

```sql
create table idempotency_keys (
  user_id uuid not null,
  key text not null,
  request_hash text not null,
  response jsonb,
  created_at timestamptz not null default now(),
  primary key (user_id, key)
);
```

Inside the write transaction, `insert ... on conflict do nothing returning key`. No row back means the key exists. Read it, compare `request_hash`, and return the stored `response` or a 409 for a different body. The full decision list is in [../code-review/api-design.md](../code-review/api-design.md).

## Timeouts

- `statement_timeout` is enforced by the server and is the better limit. On the pooled URL set it per transaction (`set local statement_timeout = ...` inside `sql.begin`) or per role with `alter role ... set statement_timeout`, since PgBouncer refuses unknown startup parameters.
- postgres.js has client-side limits too. `query_timeout` covers waiting for a connection plus running, `queue_timeout` covers only the wait, and `.signal(AbortSignal.timeout(ms))` cancels one query. Their README calls the client limits a backstop for a silent network.
- Keep the sum of your query timeouts well inside the route's `maxDuration`.

## Indexes for the queries you write

When you add a query, add or confirm the index for it in the same change.

- Match the index to the filter and the order. `where user_id = $1 order by created_at desc, id desc` wants `(user_id, created_at desc, id desc)`.
- Build indexes on populated tables with `create index concurrently`, on the direct URL, outside a transaction.
- Run `explain (analyze, buffers)` on realistic data before claiming a query is fine. Reading plans is covered in [../code-review/performance-review.md](../code-review/performance-review.md).

## Lists, pagination and N+1

Keyset pagination stays fast at any depth and does not skip or repeat rows when new rows arrive.

```ts
const Cursor = z.object({ createdAt: z.iso.datetime(), id: z.uuid() });

export async function listNotes(userId: string, cursor: z.infer<typeof Cursor> | null) {
  const after = cursor
    ? sql`and (created_at, id) < (${cursor.createdAt}, ${cursor.id})`
    : sql``;
  const rows = await sql`
    select id, title, created_at from notes
    where user_id = ${userId} ${after}
    order by created_at desc, id desc
    limit ${PAGE_SIZE + 1}`;
  const hasMore = rows.length > PAGE_SIZE;
  const page = rows.slice(0, PAGE_SIZE);
  const last = page.at(-1);
  return { page, next: hasMore && last ? { createdAt: last.created_at, id: last.id } : null };
}
```

- Encode the cursor (base64url of JSON is enough) and validate it with the schema when it comes back.
- The row comparison `(created_at, id) < (...)` needs the tie-breaker column, or rows with equal timestamps get lost.
- A query inside a loop over rows is N+1. Fetch the children in one query with `where parent_id in ${sql(ids)}`, or aggregate with a join and `json_agg`, then group in code.
- Large exports use `.cursor(batchSize)` with `for await`, so the function does not hold every row in memory.

## Migrations

- Keep migrations as versioned SQL files in the repo, applied in order by a tool that records what ran. Drizzle's `drizzle-kit generate` writes the files and `drizzle-kit migrate` applies them. Its docs present `drizzle-kit push` as the fastest path for prototyping, not as the production flow.
- Run migrations as a deploy step against the direct URL, not from request handlers. A serverless cold start is the wrong moment to alter a table.
- Run them in CI against a throwaway database or Neon branch, then run the test suite against the migrated schema.
- Old and new code run side by side during a deploy, so changes follow expand then contract. Add the nullable column, deploy code that writes both, backfill, then tighten. The six question groups in [../code-review/data-and-migrations.md](../code-review/data-and-migrations.md) apply to every migration.
- A migration file with its own `BEGIN` and `COMMIT` runs as-is under postgres.js, and `CREATE INDEX CONCURRENTLY` must not be inside a transaction at all. Check what your migration tool wraps.

## Raw SQL, Drizzle, Kysely or Prisma

| Option | Fits when | Watch for |
|---|---|---|
| postgres.js tagged SQL | Small schema, a team comfortable with SQL | Row types are yours to declare. Validate shapes at the edge of the data layer |
| Drizzle (`drizzle-orm/postgres-js`) | You want TypeScript schema, typed queries and generated SQL migrations | Same pooler rules as the driver underneath. `push` is for prototypes |
| Kysely | You want a typed query builder close to SQL | postgres.js support comes through the `kysely-postgres-js` dialect. Table types come from a generator or are hand-written |
| Prisma | A team already on it | `$queryRaw` binds parameters, `$queryRawUnsafe` does not. Read its current serverless and pooling docs before deploying |

Whatever you pick, the rules above do not change. One client per process, the pooled URL for the app, the direct URL for migrations, user scoping in every query and short transactions.

## Testing data code

- Run data tests against a real Postgres (a local container or a Neon branch), not a mock. Mocks cannot catch a wrong `where` clause.
- Seed two users in every scoping test and assert that user A cannot read, update or delete user B's rows.
- Test the race paths directly. Run the same insert twice with `Promise.all` and assert one success and one 409.
- Fixtures and seeding patterns are in [../test-first/test-data-and-fixtures.md](../test-first/test-data-and-fixtures.md).

## Check

1. The app uses the pooled URL, migrations and `pg_dump` use the direct URL, and nothing in request code needs session state.
2. One postgres.js client per process with a small `max` and a non-zero `idle_timeout`.
3. `prepare` is set on purpose for the pooler in use, and the reason is in a comment.
4. Every value is a bound parameter, identifiers come from an allowlist, and `sql.unsafe` is absent from request paths.
5. Every query on user data filters by `user_id`, and writes check the affected row count.
6. Multi-row writes use `sql.begin` with the scoped `tx`, read-then-write paths lock or use a constraint, and no network call happens inside a transaction.
7. Unique violations map to 409, and the idempotency table claims keys atomically.
8. Each new query has a matching index, built `concurrently` on populated tables.
9. Lists use keyset pagination with a tie-breaker and a server-side page cap. No queries in loops.
10. Migrations are versioned files, run in CI and as a deploy step, and follow expand then contract.

## Related

- [../code-review/data-and-migrations.md](../code-review/data-and-migrations.md), migration, backfill, deploy order, the safety review for every schema change.
- [../code-review/concurrency-and-state.md](../code-review/concurrency-and-state.md), race condition, unique constraint, idempotency, races the transactions here prevent.
- [../experiment-loop/backend-performance.md](../experiment-loop/backend-performance.md), slow query, explain analyze, pool exhaustion, fixing a query after it ships.
- [../code-review/performance-review.md](../code-review/performance-review.md), n+1 query, missing index, query plan, what a reviewer will flag.
- [backend-route-handlers-and-actions.md](backend-route-handlers-and-actions.md), request pipeline, errors, the handlers that call these functions.
- [../code-review/security-hardening-patterns.md](../code-review/security-hardening-patterns.md), parameterized query, access control, the injection and scoping patterns in other stacks.
