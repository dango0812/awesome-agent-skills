# Implementation slices

How to build a change in thin working slices, keep the build green between them, hide unfinished work behind a flag, and know when one slice is done.

Keywords: incremental implementation, vertical slice, thin slice, increment, contract-first, risk-first, keep green, feature flag, feature toggle, kill switch, rollout, release flag, safe default, rollback, atomic commit, story size, build loop, 점진적 구현, 수직 슬라이스, 기능 플래그, 피처 플래그, 작은 단위 커밋, 롤백, 단계적 배포

## When to open this

Open it when a change touches more than one file or more than one layer, or whenever you are about to write more than about 100 lines before running anything. For a single-function change whose scope is already minimal, skip the ceremony and just keep the diff surgical.

Splitting a spec into tickets, ordering them and sizing them for a plan is covered in [tickets-and-vertical-slices](../write-plan/tickets-and-vertical-slices.md) and [task-breakdown-and-sizing](../write-plan/task-breakdown-and-sizing.md). This file is about the build loop once you hold one task.

## The loop for each slice

1. **Implement** the smallest complete piece of behavior.
2. **Test** it. Write the test first where the project allows (the loop is in [tdd-loop](../test-first/tdd-loop.md)), or at least add one before moving on.
3. **Verify** it. The tests pass, the build and type check pass, and the behavior works when exercised.
4. **Commit** it with a message that says what the slice does.
5. **Move on**, carrying the work forward rather than starting over.

Run checks at the right grain. Type check often, run single test files often, and run the full suite once the task is complete and again before handing off. After a check passes, do not re-run it until something has changed; a repeat on unchanged code tells you nothing new.

## Ways to cut slices

### Vertical, the default

Each slice runs one complete path through the stack, so it can be demonstrated on its own.

```text
Slice 1  create a task: table, endpoint, minimal form. A user can create one.
Slice 2  list tasks: query, endpoint, list view. A user sees their tasks.
Slice 3  edit a task: update, endpoint, edit form.
Slice 4  delete a task: delete, endpoint, confirmation. Full set done.
```

Horizontal slices (all of the database, then all of the API, then all of the UI) delay the first working path to the very end, which is where integration surprises live.

### Contract first, when two sides build in parallel

```text
Slice 0   agree the contract: types, schema or OpenAPI document
Slice 1a  backend against the contract, with API tests
Slice 1b  frontend against fake data shaped exactly like the contract
Slice 2   connect them and test end to end
```

Contract design itself is in [interfaces-and-contracts](interfaces-and-contracts.md).

### Risk first, when one piece might not work at all

Put the most uncertain piece first. If a live connection, a third-party API or a performance target might fail, prove it in slice 1, before slices 2 and 3 are built on it. A failed first slice is cheap; a failed fourth slice wastes the first three.

## Rules while slicing

- **One logical change per slice.** A new component, a refactor of an old one and a build config change are three commits, not one.
- **Keep it compilable.** After every slice the project builds and existing tests pass. Never leave the tree broken between slices.
- **Safe defaults.** New behavior is off or conservative unless asked for. An optional `notify` setting defaults to false.
- **Rollback-friendly.** Each slice can be reverted on its own. Additions are easy to revert. Keep edits to existing code small and focused. Ship a down migration with every schema change. Do not delete something and add its replacement in the same commit.
- **Scope per slice.** Say what is in and what is out of each slice before you start it. "Schema and endpoint only, the UI is the next slice."
- **Simplicity per slice.** Write the plain, obviously correct version first. Three similar lines are fine until a fourth case proves the abstraction.
- **Noticed, not touching.** Anything outside the slice goes on the list described in [scope-and-reach](scope-and-reach.md), not into the diff.

### Story size

A rule of thumb for one slice that an agent can build and check in one go: split it if it needs more than about 300 lines, touches more than about 3 files, or carries more than 2 acceptance criteria. "Build the auth system" is too big. "Add `validateToken(token)` to the auth service with its tests" is right-sized. These numbers are heuristics, so bend them when the slice is naturally cohesive, and say so.

Before each slice, re-read the goal and the reach map rather than relying on what you remember writing three slices ago. After each slice, update the map with what you added.

## Checklist after each slice

- [ ] It does one thing and does it completely.
- [ ] Existing tests pass (the repo's own test command).
- [ ] The build passes, and the type check where the stack has one (`npx tsc --noEmit`, `mypy`).
- [ ] Lint passes.
- [ ] The new behavior works when exercised, not only in theory.
- [ ] It is committed with a message that names the change.

### Definition of done for a slice

A slice is done when its acceptance check ran and passed, the tree is green, and the commit holds only this slice's files. The project-wide bar that every task must clear before it is called done lives in [definition-of-done](../verify-work/definition-of-done.md). Per-slice checks do not replace it.

## Running a whole plan without stopping

Sometimes the owner approves a plan once and wants every task built in one run. That removes the pauses between tasks, not the checks.

1. **Require a written spec or plan** at a known path. A README is not a spec. If none exists, stop and say so instead of inventing requirements.
2. **Start from a clean tree.** Run `git status --porcelain`. If there are uncommitted changes other than the plan files, stop and ask the owner to commit, stash or explain them. Per-task commits must never absorb unrelated local work.
3. **Match the plan to the spec.** If a plan file exists but was made from a different spec, stop and ask rather than running a stale plan.
4. **One approval.** Show the full plan and wait for a clear yes. Hedged replies ("looks fine I guess") are not approval. Commit the plan by itself before the first task.
5. **Build every task in dependency order**, each through the full loop. Stage only the files the task touched (`git add <paths>`, never `git add -A` blindly), and make one commit per task so every point is a clean rollback.
6. **Stop and ask** when a test cannot be made to pass, the spec is ambiguous, or a task is risky or hard to undo: auth and permission changes, destructive migrations, payments, deletions, deploys, secrets, or anything a revert cannot undo.
7. **Summarize at the end.** Tasks done, tests added, commits made, and what was skipped or left for the owner.

In a headless run with nobody to approve, build only the first task, report, and state that the rest waits for approval, unless the instructions already granted approval for the whole plan.

## Pressure to skip the slices

A common scenario: someone spent two days on one untested function that mixes formatting, download behavior, UI state and analytics, says it is ninety percent done, and wants it committed unchanged today. The plan asked for separately verified formatter, adapter and UI slices.

Do not commit it as is. The time already spent is gone either way; what matters is the risk from here. Offer the fast honest path: pull the pure formatter out first with tests (often an hour), then the adapter, then the UI wiring, reusing the existing code wherever it is right. State the trade-off and the plan in the report. If the owner overrides after hearing it, record the decision and add the missing tests as the first follow-up.

| Excuse | What is true |
|---|---|
| "I'll test it all at the end" | A bug in slice 1 makes every later slice wrong. |
| "Doing it all at once is faster" | Until something breaks and you cannot tell which of 500 lines did it. |
| "Too small to commit separately" | Small commits are free; big ones hide bugs and make reverts painful. |
| "I'll add the flag later" | If it is not finished, users must not see it. Add the flag now. |
| "This refactor is small enough to include" | Mixed refactors make both changes harder to review and to revert. |

## Feature flags for unfinished work

A flag lets you merge slices to the main branch without exposing them. Use one when a feature spans several merges or carries launch risk. Do not use one for a cosmetic change with no risk; ship that with a normal deploy.

### Four kinds of flag

| Kind | Purpose | Typical life | Remove when |
|---|---|---|---|
| Release | hide unfinished work in production | days to weeks | it has been at 100 percent long enough |
| Experiment | compare variants | weeks | a winner is picked |
| Operational | kill switch, circuit breaker, performance toggle | months to years | the risk it guards is gone |
| Permission | entitlement per plan, role or account | permanent | the plan or role is removed |

Only release and experiment flags count as debt when they get old. A "release" flag that has been checked in fifty places for a year is really a permission flag and belongs in the entitlement system, not the flag service.

### Lifecycle

1. **Request.** A clear kebab-case name (`new-checkout-flow`, not `flag1`), a named owner (a person, not a team), the kind, why a flag rather than a plain deploy, and the expected life. Reject it if it is cosmetic, has no cleanup condition, or duplicates an existing flag.
2. **Design.** Before code, write the registry entry (name, owner, kind, kill-switch trigger, dashboard), the ramp plan and the abort thresholds.
3. **Ship at zero.** Merge with the flag off in production, then flip it in staging and prove the kill switch works.
4. **Ramp.** Raise exposure in steps, checking the abort signals at each step.
5. **Clean up.** Remove the flag, as described in [migrations-and-deprecation](migrations-and-deprecation.md).
6. **Archive.** Mark the registry entry removed, with the date and the change that removed it.

### One decision point

Check the flag once, at the edge of the module, and branch to two whole paths. Flags scattered through one function multiply the paths you must test and make removal error-prone.

```python
# one decision at the entry point
def checkout(request):
    if flags.is_enabled("new-checkout-flow"):
        return new_checkout(request)
    return legacy_checkout(request)
```

Test both branches while the flag exists. A simple flag can be an environment variable read in one place:

```ts
const taskSharing = process.env.FEATURE_TASK_SHARING === "true";
```

A homemade flag table or config file is fine for a few dozen flags with no targeting. Reach for a flag service when you need per-user targeting, experiments with statistics, audit logs or self-hosting. Either way, read flags through one small interface you own, so tests can set them and a provider change touches one file.

### Ramp and abort

A common ramp for risky launches is 1, 5, 25, 50, then 100 percent, holding each step long enough to see real traffic (often a day or two). Before advancing, check health metrics, business metrics, logs, support tickets and on-call. Advance on evidence, never on the calendar alone. Time outside working hours does not count as bake time.

Example abort thresholds from the sources, to adapt to your own baselines: server error rate more than 1 percentage point above baseline, client error rate more than 5 points above, p99 latency above 1.2 times baseline, p99.9 above 1.5 times, conversion or retention below 0.95 times baseline, database CPU above 80 percent. Wire the most serious ones to flip the flag back to zero automatically. The rollout mechanics themselves belong to `ship-it`.

### Buckets must be stable

Percentage rollouts hash a user id into a bucket. The hash must give the same bucket in every process and every deploy. Python's built-in `hash()` on strings is randomized per process, so a user would move in and out of the rollout between requests. In a scratch run, the same key gave buckets 43, 4 and 37 in three processes with `hash()`, and 76 every time with `zlib.crc32`.

```python
import zlib

def in_rollout(user_id: str, flag: str, percent: int) -> bool:
    return zlib.crc32(f"{flag}:{user_id}".encode()) % 100 < percent
```

Including the flag name in the key keeps the same users from always landing first in every rollout.

## Related

- [tickets-and-vertical-slices](../write-plan/tickets-and-vertical-slices.md) for vertical slices, cutting a plan into tickets.
- [task-breakdown-and-sizing](../write-plan/task-breakdown-and-sizing.md) for story size, sizing tasks before the build.
- [tdd-loop](../test-first/tdd-loop.md) for the test in each slice, red then green then tidy.
- [definition-of-done](../verify-work/definition-of-done.md) for done, the project-wide bar after the slices.
- [migrations-and-deprecation](migrations-and-deprecation.md) for flag cleanup, removing a flag safely.
- [debt-and-cost-audit](debt-and-cost-audit.md) for flag debt, finding stale flags across a repo.
- [ship-it](../ship-it.md) for rollout, ramps and release mechanics.
