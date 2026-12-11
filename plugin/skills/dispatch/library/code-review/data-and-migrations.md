# Data and migrations

How to review schema changes, data migrations, backfills and data repairs so that nothing is lost, nothing locks production, and old and new code both survive the deploy.

Keywords: migration, schema change, data migration, backfill, rollback, down migration, data loss, drop column, not null, add index, create index concurrently, table lock, deploy order, rolling deploy, expand and contract, data repair, column name, orm validation bypass, 마이그레이션, 스키마 변경, 데이터 마이그레이션, 백필, 롤백, 데이터 손실, 인덱스 추가, 테이블 잠금, 배포 순서

## When this pass applies

Run it when the diff touches a migration folder, a schema file, an ORM model, raw SQL, a seed or fixture used in production, a script that rewrites rows, or code that reads columns the diff renames. Data loss is always a must fix, whoever raised it, and no earlier decision downgrades it.

When you cannot tell how big a table is, assume it is large and busy, and say so in the report. A lock that takes a second on a laptop can take an hour on a table with a hundred million rows.

## Procedure

1. List each migration and what it does in one line. Add, drop, rename, change type, add constraint, add index, move data.
2. For each, answer the six question groups below.
3. Read the application code that reads and writes the touched tables, before and after the diff.
4. Work out the deploy order. Does the migration run before the new code, after it, or while both versions serve traffic?
5. Check the rollback path. Run the down migration in your head against data the new code already wrote.
6. Check data repairs and default changes for owner approval.

## The six question groups

### 1. Reversibility

- Is there a down or rollback migration, and does it undo the change rather than do nothing?
- Can it roll back without losing data? A down migration that drops a column the new code already filled loses that data.
- Would rolling back break the code that is running at the time?
- When a change truly cannot be reversed, such as a drop after a deprecation period, the PR should say so and say how the data was saved first.

### 2. Data loss

- Dropping a column or table that still holds data. Stop writing to it, deploy, confirm nothing reads it, keep a backup or export, then drop it in a later release.
- Narrowing a type, such as `varchar(255)` to `varchar(50)`, `bigint` to `int`, or a decimal with fewer places. Check the current maximum in production data before approving.
- Removing a table without searching every reference. ORM models, raw SQL, views, reports, other services, analytics jobs.
- Renaming a column without updating every reference. A rename is a drop plus an add to every reader that still uses the old name.
- Adding `NOT NULL` to a column that has nulls. The migration fails, or a default silently rewrites meaning. Backfill first.
- A cascade delete added to a foreign key, which turns one delete into many.

### 3. Lock duration

- `ALTER TABLE` on a large table in PostgreSQL takes a strong lock, and some forms rewrite the whole table. While it waits for its lock, every later query on the table queues behind it. Set a `lock_timeout` so the migration fails fast instead of stalling traffic.
- Several `ALTER TABLE` statements on one table can often be combined into one statement and one lock.
- Schedule heavy schema changes away from peak traffic.
- MySQL has online DDL for many changes (`ALGORITHM=INPLACE, LOCK=NONE`), and tools such as gh-ost or pt-online-schema-change for the rest.

### 4. Backfills

- A new `NOT NULL` column needs a default or a backfill before the constraint.
- A column with a computed value needs a batch job to fill existing rows.
- The backfill script or task must exist in the diff or be named in the PR. "We will fill it later" means old rows break new code.
- Update in batches, not in one statement over the whole table. One huge update holds locks, bloats the log and can time out. Commit each batch and let the loop stop when a batch touches no rows.

```sql
-- Repeat until it updates 0 rows. Commit after each batch.
UPDATE users SET plan = 'free'
WHERE id IN (SELECT id FROM users WHERE plan IS NULL ORDER BY id LIMIT 1000);
```

This loop was run against SQLite 3.45 from Python 3.12 on 2,500 rows and finished in three batches. PostgreSQL accepts the same statement.

- Make the backfill safe to rerun. It will be stopped halfway at least once.

### 5. Indexes

- `CREATE INDEX` without `CONCURRENTLY` on a PostgreSQL table in production blocks writes for the whole build. Use `CONCURRENTLY` on any table past roughly 100,000 rows or with steady writes. It cannot run inside a transaction block, so Rails needs `disable_ddl_transaction!` with `algorithm: :concurrently`, and Django needs `AddIndexConcurrently` in a migration with `atomic = False`.
- A concurrent build that fails leaves an invalid index behind. Drop it and retry.
- A new index that duplicates an existing one, or is a prefix of one, costs writes for nothing.
- A new foreign key column with no index makes joins and cascades slow.
- A partial index where a full one is needed, or the reverse. Check the queries that should use it.

### 6. Deploy order and mixed versions

During a rolling deploy, old code and new code run at the same time against one schema. Check both pairs.

- Old code with the new schema. A dropped or renamed column crashes old servers still serving traffic. A new `NOT NULL` column without a default breaks old code that inserts without it.
- New code with the old schema. Code that deploys before its migration reads a column that does not exist yet.
- When the two cannot coexist, split the change into phases, the expand and contract pattern.
  1. Expand. Add the new column or table, nullable or with a default. Deploy.
  2. Write both. New code writes old and new. Deploy.
  3. Backfill old rows in batches.
  4. Read new. Switch reads, behind a feature flag when the risk is high. Deploy.
  5. Contract. Stop writing the old column, then drop it in a later release.
- A migration that assumes everything deploys at one instant is a finding when the platform deploys gradually.
- A feature flag is the usual way to let mixed versions coexist. Check the code works with the flag in both states. See [../ship-it/feature-flags-and-rollout.md](../ship-it/feature-flags-and-rollout.md).

The PostgreSQL, Rails and Django facts in this section come from their documentation and were not run here, since no database server was available (not verified here). One more fact from the PostgreSQL documentation, also not run here. Since PostgreSQL 11, `ADD COLUMN` with a constant default does not rewrite the table, and since PostgreSQL 12, `SET NOT NULL` skips its full scan when a validated `CHECK (col IS NOT NULL)` constraint already exists. The safe route on a big table is to add that check as `NOT VALID`, run `VALIDATE CONSTRAINT`, which takes a weaker lock, then set `NOT NULL`. The same `NOT VALID` then `VALIDATE` route works for a new foreign key.

## Writes that skip the model

ORMs run validations, callbacks and signals on a normal save. Some calls skip them. Rails `update_column`, `update_columns` and `update_all`. Django `QuerySet.update()` and `bulk_create`, which skip `save()` and the save signals. Raw SQL in any ORM. When the diff uses one of these, check that nothing the skipped code did is needed, such as an audit row, a cache bust, a search index update or a validation that keeps bad data out.

## Column and field names in queries

A wrong column name in a query builder often fails quietly. Some clients return an empty result or an error object that the code never checks.

- Check every column named in `select`, filter, order and comparison calls against the real schema or the migration that creates it.
- Check that code reading a result row asks for a field that was actually selected.
- When the schema has documentation or generated types, compare against them.

## Data repairs, default flips and changes that need the owner

Some changes rewrite what existing users have, so the owner should approve them by name in the PR, not the reviewer. The usual classes are these.

- A row rewrite that runs at upgrade time.
- A change to who can see or reach something, such as visibility or trust settings.
- A new default that flips behavior for existing users, not only new ones.
- A data repair that edits production rows.

Flag each one and ask for the approval to be cited in the PR body. A data repair must meet three rules. It runs only when called on purpose, through its own command or flag. It previews first, with a dry run that lists the rows it would touch before it writes. It cannot be reached from an upgrade, migration or startup path. A repair that runs by default, writes without a preview, or hides inside a migration is a must fix. In a headless run, mark these as waiting on the owner instead of approving them.

## Query items found on the way

These belong to other passes. Note them and hand them over.

- SQL built by string interpolation, even with values cast to numbers. Use bound parameters, such as Rails `sanitize_sql_array` or Arel, prepared statements in Node, parameters in Python drivers. See [security-review.md](security-review.md).
- A query per item in a loop, the N+1 pattern, where the loop is not small and fixed. Eager load, such as Rails `.includes`, SQLAlchemy `joinedload`, Prisma `include`. See [performance-review.md](performance-review.md).
- Rows filtered in application code that a `WHERE` clause could filter, unless the code avoids a leading wildcard `LIKE` on purpose. See [performance-review.md](performance-review.md).

## Tests for this area

- A migration should be tested up and down on a copy with realistic data, including nulls, the longest values and the oldest rows.
- A backfill should be tested for rerun safety. Run it twice and check the result is the same.
- Code that must work across the deploy boundary should be tested against both schemas when the risk is high.

## Do not flag

- A migration on a table the project documents as small, such as a settings table, for lock duration.
- A missing down migration in a project that documents forward-only migrations, as long as the PR states how a bad change is undone.

## Common mistakes

- Reviewing the migration file and not the code that reads the table.
- Approving a type change without looking at the data it narrows.
- Treating "the deploy is fast" as proof that old and new code never overlap.
- Backfilling in the same transaction as the schema change on a big table.

## Related

- [concurrency-and-state.md](concurrency-and-state.md) shares "unique constraint". Constraints that make concurrent writes safe.
- [correctness-and-edge-cases.md](correctness-and-edge-cases.md) shares "enum". A new value must survive storage and old rows.
- [error-handling-review.md](error-handling-review.md) shares "partial failure". A backfill stopped halfway.
- [api-contract-changes.md](api-contract-changes.md) shares "breaking change". Stored data and old clients after a contract change.
- [performance-review.md](performance-review.md) shares "n+1". Query cost in depth.
- [../ship-it/feature-flags-and-rollout.md](../ship-it/feature-flags-and-rollout.md) shares "feature flag". Running old and new paths side by side.
- [../ship-it/land-and-deploy.md](../ship-it/land-and-deploy.md) shares "deploy order". Running the migration in the release.
- [../lean-code/migrations-and-deprecation.md](../lean-code/migrations-and-deprecation.md) shares "deprecation". Phasing out old code paths.
