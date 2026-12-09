# Task loop and reports

Run a plan task by task with a fresh agent per task, wait without wasting turns, handle each report status, and build the review package for each unit.

Keywords: task loop, subagent-driven development, dispatch, implementer, report status, done with concerns, blocked, needs context, review package, diff file, waiting, polling, parallel dispatch, executing a plan, 작업 루프, 계획 실행, 상태 코드, 보고 처리, 리뷰 패키지, 대기, 구현 에이전트

## The loop at a glance

1. Setup. Isolated workspace, ledger check, read the plan and spec, preflight scan. See [ledger-preflight-and-resume.md](ledger-preflight-and-resume.md).
2. For each task, in order.
   1. Record the base commit.
   2. Write the task brief file and dispatch the implementer.
   3. Answer its questions if it asks any.
   4. It builds, tests, commits, reviews itself and reports.
   5. Handle the report status.
   6. Build the review package and dispatch the task reviewer.
   7. Both verdicts clean. Write the completion line. Otherwise run the fix loop. See [unit-review-and-fix-loop.md](unit-review-and-fix-loop.md).
3. When every task is complete, run the final review. See [final-review-and-merge.md](final-review-and-merge.md).

Run all tasks without pausing to check in. Stop only for the four reasons in [ledger-preflight-and-resume.md](ledger-preflight-and-resume.md).

## Fresh agent per task, or one context for all

| | Fresh agent per task | One context does every task |
| --- | --- | --- |
| Context | clean for each task | fills up as tasks pile on |
| Review | after every task, spec and quality | only at the end |
| Cost | a context per task and per review | one context plus one final reviewer |
| Use when | tasks are mostly independent and a subagent tool exists | the owner chose inline, or there is no subagent tool |

Both share the same workspace and ledger and neither pauses between tasks. Tightly coupled tasks with no plan should be planned or explored first. See `write-plan` and `brainstorm`.

## Dispatching the implementer

- Record the base, `git rev-parse HEAD`, before dispatching.
- Write the task's full text to its own brief file, copied from the plan. The brief stays the single source of requirements and exact values.
- The covering message holds only the fit line, the brief path, earlier interfaces, your rulings and the report contract. See [writing-briefs.md](writing-briefs.md).
- Name the report file after the brief.
- Carry the no-helpers rule. Every reviewer a worker started for itself in real runs duplicated the review the coordinator ran anyway.
- Record the agent's id from the dispatch result. Fix rounds one to three go back to that same agent.
- In a plan loop, run implementers one at a time by default. Two implementers in parallel are safe only when their files are disjoint, each has its own worktree, and the preflight found no shared interface. See [worktree-isolation.md](worktree-isolation.md).

## Waiting on agents

- While you have local work, such as ledger updates, packaging the next review or reading a report, keep doing it. Results arrive on their own.
- Never poll a wait with short timeouts. It burns turns.
- Never sit in one silent wait with no end either.
- When truly idle, wait in bounded stretches of about five to ten minutes where the host allows. Between stretches, post one status line, list your live agents, and chase any that finished without reporting. A lost or stuck agent is then noticed within minutes, not at the end of the session.

## Report statuses

| Status | Meaning | What you do |
| --- | --- | --- |
| `DONE` | built, tested, committed | build the review package and dispatch the reviewer |
| `DONE_WITH_CONCERNS` | built, with doubts | read the concerns first. Correctness or scope concerns get handled before review. Mere observations, such as a file growing large, get noted and the review goes ahead |
| `NEEDS_CONTEXT` | information was missing | supply it and dispatch again |
| `BLOCKED` | cannot finish | diagnose the blocker, see below |

For a blocked report, change something before trying again.

1. A context problem. Add the context and dispatch again on the same model.
2. A reasoning problem. Dispatch again on a stronger model.
3. Too large. Split it into smaller tasks.
4. The plan is wrong. Rule on the correction, log it, and dispatch again with the ruling in the message.

Never ignore an escalation and never resend the same brief to the same model unchanged. If it said it is stuck, something must change.

If the implementer asks questions, before or during the task, answer them fully and add context. Do not rush it into building.

## The review package

Hand the reviewer the change as a file, so the diff never enters your own context. Build it from the recorded base to the current head.

```bash
BASE=<sha recorded before dispatch>
HEAD_SHA=$(git rev-parse HEAD)
{ git log --oneline "$BASE..$HEAD_SHA"
  git diff --stat "$BASE..$HEAD_SHA"
  git diff -U10 "$BASE..$HEAD_SHA"; } > "<workspace>/task-3-review.diff"
```

Checked with git 2.55 in Git Bash. The file holds the commit list, a stat summary and the full diff with ten lines of context, so the reviewer reads one file once. Never use `HEAD~1` as the base. It silently cuts every commit but the last from a multi-commit task. Never dispatch a reviewer without a diff file.

The reviewer gets three paths and one block. The brief, the report, the diff file, and the global constraints copied word for word. The prompt is in [prompt-templates.md](prompt-templates.md).

## Completing a task

When the review is clean, or every open finding is parked with a ruling at the cap, append the completion line in the same message as your other bookkeeping, then mark the todo done.

```text
Task 4: complete (commits 1a2b3c4..5d6e7f8, review clean)
Task 4: complete (commits 1a2b3c4..5d6e7f8, 2 parked)
```

Never move to the next task while a critical or important finding is open and neither fixed nor parked with a ruling.

## Checking parallel results

When several agents ran at once on separate problems, do four things before you integrate.

1. Read each summary and understand what changed.
2. Check for conflicts. Did two agents edit the same code, or assume different things about one interface?
3. Run the full suite on the combined result.
4. Spot-check. Agents make systematic errors, such as the same wrong assumption in every part.

## Related

- [writing-briefs.md](writing-briefs.md), brief, for what the dispatch holds.
- [prompt-templates.md](prompt-templates.md), implementer and reviewer templates, ready to fill.
- [unit-review-and-fix-loop.md](unit-review-and-fix-loop.md), review verdicts, for what comes after the package.
- [ledger-preflight-and-resume.md](ledger-preflight-and-resume.md), ledger, for setup and the lines each step writes.
- [../write-plan.md](../write-plan.md), plan tasks, for the plan this loop runs.
- [../verify-work.md](../verify-work.md), evidence, for reading test output before trusting a status.
