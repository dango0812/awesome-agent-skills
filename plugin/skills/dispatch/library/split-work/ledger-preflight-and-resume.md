# Ledger, preflight and resuming

Set up the job's workspace and progress ledger, scan the plan for conflicts before the first dispatch, record rulings instead of stalling, and pick up exactly where a run stopped.

Keywords: ledger, progress file, workspace, preflight, conflict scan, rulings, headless run, resume, compaction, recovery, stop conditions, spec authority, base commit, 진행 기록, 원장, 사전 점검, 충돌 검사, 재개, 컨텍스트 압축, 판단 기록, 무인 실행

## Why a ledger

Conversation memory does not survive compaction. The most expensive failure seen in this kind of job is a coordinator that lost its place and dispatched a whole sequence of finished tasks again. A todo list in memory is not enough. Keep a file.

## The workspace

- Give each plan its own scratch folder, ignored by git, for example under a hidden folder at the repository root. It holds the ledger, the task briefs, the reports and the review packages for that plan only. Another plan's folder is never yours to read or write.
- Name files uniquely per task, such as `task-3-brief.md`, `task-3-report.md`, `task-3-review.diff`.
- `git clean -fdx` deletes ignored folders, so it wipes the workspace. If that happens, rebuild your position from `git log`, since every commit the ledger named still exists there.

## The ledger

The first line names the job, so a later session can tell whose ledger it is.

```text
# Ledger, plan: docs/plans/2026-12-08-export.md
```

Then one line per event, appended, never rewritten.

```text
Spec: docs/specs/export.md (authority)
Preflight: see table below; 2 rulings
Task 1: complete (commits a1b2c3d..e4f5a6b, review clean)
Task 2: minor (deferred): date helper duplicates a format string
Task 2: fix round 1/5 (2 addressed, 1 open: empty file case; commits e4f5a6b..0c1d2e3)
Task 2: complete (commits e4f5a6b..9f8e7d6, review clean)
Task 3: parked: reviewer asks for retries. Ruling: the spec says fail fast. Cost if wrong: one more task.
Ruling: CSV header order follows the spec table, not the plan example. Why: spec is the authority. Cost if wrong: reorder 4 columns.
```

The completion line has two forms. `review clean`, or `<K> parked` after the fix loop hit its cap. Never write a completion line while a critical or important finding is open and neither fixed nor parked with a ruling.

After compaction, trust the ledger and `git log` over your memory.

## Read the plan once

Read the plan once, note its context and its global constraints, and make a todo per task. If the plan names a spec, read that too. The spec is the authority and the plan is its argument, so conflicts inside the plan resolve against the spec. A plan with no reachable spec gets a ledger line saying so, and every ruling made without one is provisional.

## Preflight conflict scan

Run it once, before the first dispatch, writing down what you check as you check it.

Look for tasks that contradict each other or the global constraints, and for anything the plan requires that the review rubric treats as a defect, such as a test that asserts nothing or a copied block of logic.

The output is a table, not a verdict.

| Pair or task | Shares | One produces | The other consumes | Finding | Ruling |
| --- | --- | --- | --- | --- | --- |
| Tasks 2 and 4 | `src/export.ts` | `toRows()` returning arrays | expects objects | mismatch | Task 2 returns objects, carry to Task 4 |
| Task 3 | itself | tests call `parse(text, opts)` | code defines `parse(text)` | self-conflict | add `opts`, default empty |

- One row for every pair of tasks that share a file or an interface, with what one produces and what the other consumes.
- One row for every task, checking that its own text agrees with itself. The tests it specifies against the code it specifies, the files it creates against the files it later touches.
- "The scan is clean" with no rows means the scan did not run.

Write the table to the ledger. Rule on each finding against the plan text that caused it, with the spec as authority, and record the ruling beside its row. Then dispatch the first task. The review loop stays the net for conflicts that only show up during building.

## Rulings, not stalls

A running job does not wait on a person. Conflicts, ambiguities, plan defects and a cap you would have asked to raise all get a decision. Record each one in the ledger in this shape.

```text
Ruling: <what you decided>. Why: <reason>. Cost if wrong: <what it takes to undo>.
```

A wrong ruling costs rework the owner can see and undo. A session parked on a question costs their whole day and buys nothing.

Only four things stop you and make you ask.

1. An operation that cannot be undone or that destroys data.
2. A security-sensitive action.
3. A side effect outside this workspace that people expect to be asked about first, such as a merge, a push to a shared branch or a publish.
4. A plan so broken that every way forward is a guess.

Do not stop between tasks to ask whether to continue, and do not send progress summaries the owner did not ask for. They asked you to run the plan. Between tool calls, narrate one short line at most. The ledger and the tool results carry the record.

Never override a direction or a limit the owner stated. A ruling fills a gap. It does not overrule the owner.

## Resuming

When the workspace already holds a ledger, read it before anything else.

- First line names your plan. Every task with a complete line is done. Do not dispatch it again. Resume at the first task without one.
- A task whose last line is a fix round is mid-loop. Resume the loop at the next round.
- First line names another plan, or the ledger sits at an old shared path. It belongs to another job. Leave it in place and start your own.
- Check the ledger against `git log` before acting. A commit the ledger names should exist. A commit with no ledger line may be work done just before the compaction.

## Record the base before each writer

Run `git rev-parse HEAD` and keep the result before each dispatch. The review package and every fix-round diff need it. Using the previous commit instead silently drops all but the last commit of a multi-commit task.

## Related

- [task-loop-and-reports.md](task-loop-and-reports.md), task loop, for what happens between ledger lines.
- [unit-review-and-fix-loop.md](unit-review-and-fix-loop.md), fix rounds and parking, for the lines the loop writes.
- [final-review-and-merge.md](final-review-and-merge.md), rulings list, for how every ruling reaches the owner at the end.
- [../handoff.md](../handoff.md), resume, for the note that carries state across sessions.
- [../write-plan.md](../write-plan.md), global constraints, for the plan sections the preflight reads.
- [../brainstorm/headless-defaults.md](../brainstorm/headless-defaults.md), headless run, for defaults when nobody can answer.
- [../handoff/context-budget.md](../handoff/context-budget.md), compaction, for what survives a long session.
