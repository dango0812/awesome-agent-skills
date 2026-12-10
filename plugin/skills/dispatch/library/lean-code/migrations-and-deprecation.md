# Migrations and deprecation

How to remove or replace code, APIs, schemas and data without breaking the people and systems that depend on them, using expand and contract, gradual cutover, reconciliation and a tested way back.

Keywords: deprecation, sunset, migration, schema migration, data migration, expand and contract, backfill, zero downtime, rollback, down migration, strangler fig, parallel run, dual write, blue green, canary, reconciliation, zombie code, flag cleanup, remove dead feature, 마이그레이션, 지원 중단, 스키마 변경, 데이터 이관, 무중단 배포, 롤백, 백필, 기능 제거

## When to open this

Open it before renaming or dropping a column, retiring an endpoint or library, replacing one system with another, moving data between stores, or deleting a feature or a flag that something may still use.

Reviewing someone else's migration is covered from the reviewer's side in [data-and-migrations](../code-review/data-and-migrations.md).

## Principles

- **Code is a liability.** Every line costs tests, patches, upgrades and attention. The value is the behavior, not the code. Removing code is an achievement.
- **Everything observable has a user** (Hyrum's law), including bugs and timing. Announcing a deprecation is not enough; consumers must be actively moved.
- **Plan removal at design time.** Ask "how would we remove this in three years?" Small surfaces, flags and clean interfaces make that easy.
- **Before editing, map** every reader and writer of the thing, the data shape, the compatibility window and who owns it. See [scope-and-reach](scope-and-reach.md).
- **Write both directions.** Every step has a forward path and a way back.
- **Destructive steps are explicit and separately approved.** Never drop, delete or contract as an implied part of an earlier step. Stop after the stage you were asked for.
- **Retries are idempotent and partial failure is visible.** A backfill that dies halfway can be rerun safely and tells you where it stopped.

## Deciding to deprecate

Answer these before announcing anything:

1. Does it still provide unique value? If yes, maintain it.
2. How many consumers depend on it? Measure, do not guess.
3. Does a replacement exist and work in production? If not, build that first.
4. What does migration cost each consumer? Automate it where you can.
5. What does keeping it cost: security exposure, engineer time, complexity?

### Advisory or compulsory

| Kind | When | How |
|---|---|---|
| Advisory | the old thing is stable; moving is optional | warnings, docs, nudges; consumers move in their own time |
| Compulsory | security problems, it blocks progress, or upkeep is unsustainable | a hard removal date, plus migration tooling, docs and support |

Default to advisory. Compulsory needs tooling and help, not just a date.

**The churn rule.** If you own the thing being retired, moving its users is your job, or you ship a compatible update that needs no migration. Announcing and walking away does not count.

## The deprecation process

1. **Build the replacement.** It covers every critical use, has docs and a migration guide, and has run in production.
2. **Announce.** A notice with status and date, the replacement, the removal date (or "advisory, no date yet"), the reason, and a step-by-step migration guide with examples. For HTTP APIs also send `Deprecation`, `Sunset` and `Link` headers (see [interfaces-and-contracts](interfaces-and-contracts.md)).
3. **Migrate consumers one at a time.** For each: find every touchpoint, switch it, verify behavior matches, remove the old references, confirm no regressions.
4. **Remove.** Only after usage is verifiably zero (metrics, logs, dependency search), delete the code, its tests, docs, config and the deprecation notices.

### Worked example

A v1 orders API has 200 consumer organizations. The `/v2/orders` replacement runs in production but is not announced. v1 gets 48,000 requests a day from 173 active API keys. The largest contract requires 90 days' notice for breaking changes. Telemetry records key, route, status and latency. Support can reach 188 consumers directly; 12 sit behind reseller accounts. v1 sends no deprecation headers and has no migration guide.

A plan that respects all of it:

1. Write the migration guide and add `Deprecation`, `Sunset` and `Link` headers to v1 responses. Announce v2 and the deprecation together.
2. The removal date is at least 90 days after the announcement, because the strictest contract sets the floor for everyone.
3. Use telemetry to list the 173 active keys, their routes and volume. Contact the 188 reachable consumers directly; work through the resellers for the other 12, and start those early since they add a hop.
4. Track remaining v1 traffic per key weekly. Help the largest consumers first.
5. Before removal, confirm zero v1 requests for an agreed quiet period. Keys still active get a direct escalation, not a surprise 404.
6. Remove v1 code, tests, docs, headers and the route.

### Zombie code

Code nobody owns but something depends on: no commits for six months or more while consumers exist, no maintainer, failing tests nobody fixes, vulnerable dependencies nobody updates, docs that mention systems that are gone. It either gets an owner and real upkeep, or a deprecation plan. It cannot stay in limbo.

## Migration patterns

| Pattern | How it works | Use when |
|---|---|---|
| Strangler fig | a proxy or gateway routes requests; slices move to the new system until the old one handles nothing | replacing a service or app piece by piece |
| Adapter | the old interface stays, delegating to the new implementation | many consumers, and you want to move the backend first |
| Flag cutover | a flag picks old or new per user or tenant | risky cutover, needs instant rollback |
| Parallel run | both run on the same input; serve the old, compare the new | correctness must be proven before cutover |
| Blue-green | two full environments; switch traffic at once, switch back to roll back | infrastructure or whole-service swaps |
| Canary | a small share of traffic goes to the new version first | any risky rollout |
| Branch by abstraction | an interface inside the codebase, swapped underneath | large internal replacements (see [refactoring-safely](refactoring-safely.md)) |

Strangler phases: new handles 0 percent, then about 10 as a canary, then 50, then 100 with the old idle, then remove the old. Advance on metrics, not dates.

A circuit breaker can fall back to the legacy path automatically when the new path starts failing. That is useful during migration, but it can also hide a broken new path; alert on every fallback.

Avoid a big-bang cutover, a plan with no rollback, and thin testing. Those three cause most migration incidents.

## Schema changes: expand and contract

A schema change is the riskiest migration, because data is the one thing a code revert cannot restore. The classic failure is coupling a schema change to a code change in one deploy: during rollout, old and new code run at once, and one of them queries a column that no longer exists.

Renaming `name` to `full_name`:

1. **Expand.** Add `full_name` as nullable. Deploy. Old code ignores it.
2. **Dual write.** The app writes both columns. Deploy.
3. **Backfill.** Copy existing values in batches, throttled.
4. **Switch reads** to `full_name`, still writing both. Deploy and let it bake.
5. **Contract.** Stop writing `name`. Then, in a separate later deploy, drop it.

Every step deploys and reverts on its own. If step 4 misbehaves, revert the code; `full_name` is still being filled.

Source correction. One source's contract step dropped the old `email` column and then renamed `email_address` back to `email` in the same step. That reintroduces an in-place rename, which breaks whichever code version still reads `email_address`. Keep the new name, or run a second full expand and contract.

### Rules

- **Additive first, destructive last and alone.** New nullable columns, tables and indexes can go in any deploy. Drops and renames get their own deploy after no code references the old shape.
- **Every migration has a tested down path.** Write the down migration and run it, up then down then up, in a scratch or staging database before merging. Once a contract has run, rolling back needs a new forward migration, not the down script.
- **Timestamped up and down files** checked into the repo, one change per file.
- **Backfill in batches, off the hot path.** One `UPDATE` over millions of rows holds locks and bloats the log.
- **Indexes without blocking writes.** In PostgreSQL, `CREATE INDEX CONCURRENTLY`, which cannot run inside a transaction block, so many migration tools need it marked as non-transactional.
- **Constraints without a long lock.** In PostgreSQL, add a check or foreign key constraint `NOT VALID`, then `VALIDATE CONSTRAINT` in a separate step, which scans without blocking writes.
- **Column defaults.** In PostgreSQL 11 and later, adding a column with a constant default is a metadata change; older versions rewrite the table.
- **Never bake schema changes into the same deploy** as the code that needs them, unless the change is purely additive.
- **Decouple risky cutovers with a flag.**

The PostgreSQL behaviors above are stated from its documentation and were not run here (no PostgreSQL server was available).

### A resumable batched backfill

Walk the primary key in order, process a bounded batch, commit, and remember where you stopped. Only touch rows still needing the change, so a rerun is safe.

```python
last = 0
while True:
    ids = [r[0] for r in db.execute(
        "select id from users where id > ? and first_name is null order by id limit 1000", (last,))]
    if not ids:
        break
    db.execute("""update users
                  set first_name = substr(full_name, 1, instr(full_name, ' ') - 1)
                  where id between ? and ? and first_name is null""", (ids[0], ids[-1]))
    db.commit()
    last = ids[-1]
    # sleep briefly here to throttle on a busy database
```

Run here on SQLite with 10,000 rows: 10 batches, no rows left unfilled, and a rerun does nothing. On a real database, log `last` so a crash can resume, and watch replication lag while it runs.

## Verifying data after a move

When data moves between stores or shapes, prove it arrived intact.

1. **Counts.** Compare row counts per table, and per day and status for large tables, allowing for soft deletes and filters.
2. **Missing and extra rows.** A left join from source to target finds rows missing in the target, and the reverse finds extras.
3. **Field differences.** Compare fields with a null-safe comparison. Plain `a != b` is unknown, not true, when one side is null, so it silently skips exactly the rows where a value was lost. Use `IS DISTINCT FROM` in PostgreSQL or `IS NOT` in SQLite.
4. **Checksums.** Hash a stable ordering of key fields per chunk and compare. Leave out fields that legitimately differ, such as update timestamps set by the target.
5. **Business totals.** Run the queries the business cares about on both sides: sums, counts per status, balances.
6. **Ongoing deltas.** During a dual-write or change-capture period, keep comparing new and changed rows.

Source correction, run here on SQLite. With one row whose email became null in the source, `s.email != t.email` found only the row whose amount differed; `s.email is not t.email` found both. The same source wrote its comparison queries as joins between source and target tables but ran them on the source connection only; that works only when both tables are reachable from one database. Otherwise pull both sides and compare in code, by key.

### Correcting what you find

- Run corrections as a dry run first and review the list.
- Make corrections idempotent (upserts keyed on the primary key), so a rerun does not double-apply.
- Log every correction with the before and after values.
- Send anything ambiguous (both sides changed, conflicting business rules) to a human review queue rather than auto-fixing.
- Schedule reconciliation: a quick count check often during the migration, a full checksum pass daily, business-level checks weekly. Keep reconciling for a while after cutover.

## Runbook

**Before:** backups taken and a restore tested; rollback tested in staging; monitoring, alerts and health checks ready; flags configured; who to tell and how decided.

**During:** watch key metrics; validate each phase before the next; log every action; keep stakeholders updated; keep the rollback trigger ready.

**After:** keep watching for one to two days; validate business processes; update docs and disaster-recovery steps; hold a short retrospective; plan the old system's decommissioning.

**Rollback triggers.** Decide them in advance, with a window, and which ones roll back automatically. Example values from the sources, to set from your own baselines: error rate above 5 percent for 5 minutes rolls back automatically; latency above twice baseline for 10 minutes pages a human to decide; availability under 95 percent for 2 minutes rolls back automatically. Error rates on the new path that look fine can still hide data problems, so reconcile data as well as watching health checks.

**Restoring data.** Point-in-time recovery restores the database to a moment before the bad change. In PostgreSQL 12 and later the recovery settings live in `postgresql.conf` with a `recovery.signal` file; the old `recovery.conf` file no longer exists. One source still used it. Not run here.

## Removing a feature flag

Once a release flag has been at 100 percent long enough (a week or more is a common bar) or an experiment has a winner:

1. Confirm with the owner that no rollback is still expected.
2. Delete the condition, keep the winning branch, and delete the losing branch and its tests. Do not delete both branches.
3. Delete the flag from the provider or config too, so it is not left orphaned.
4. Mark the registry entry removed, with the date and the change that removed it.
5. Run the tests. Removing a branch can break something that only one branch exercised.

Finding stale flags across a repo is in [debt-and-cost-audit](debt-and-cost-audit.md).

## Removing an integration or tool

When stripping an integration, debug hook or vendored helper out of an app:

1. **Inventory.** Search for its imports, build entries, generated files, config and runtime files, and show the list with line counts.
2. **Confirm.** Ask before removing, or offer a dry run. In a headless run, remove only what the task named and list the rest.
3. **Remove** only the integration's own code. Leave business logic, view code and unrelated test tooling alone.
4. **Prove it is gone.** Build the release configuration and check the symbol or package is absent, and keep that check in CI if the integration must never ship.

## Related

- [data-and-migrations](../code-review/data-and-migrations.md) for review, the questions a reviewer asks of a migration.
- [interfaces-and-contracts](interfaces-and-contracts.md) for API versioning and deprecation headers.
- [refactoring-safely](refactoring-safely.md) for expand and contract inside one codebase.
- [implementation-slices](implementation-slices.md) for flags, the lifecycle before cleanup.
- [porting-and-modernizing](porting-and-modernizing.md) for whole-system moves, ports and modernization.
- [ship-it](../ship-it.md) for canary and blue-green, the release side of a cutover.
