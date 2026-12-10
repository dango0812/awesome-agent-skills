# Executing a plan

How to carry out a written plan yourself, task by task, with a ledger that survives compaction, rulings for every deviation, and one fresh review of the whole branch at the end.

Keywords: execute plan, executing plans, inline execution, ledger, progress file, rulings, deviation, plan conflict, completion contract, final review, re-grade findings, deferred minors, resume after compaction, 계획 실행, 실행 기록, 진행 기록, 편차 기록, 판단 기록, 최종 리뷰, 작업 재개, 압축 후 재개

## Inline or one subagent per task

Inline means you build every task in this session, with no builder or reviewer subagent per task, and one fresh-context reviewer for the whole branch at the end.

- Inline pays for one context, yours, plus one reviewer. It gives up a fresh context and a second pair of eyes per task. It keeps what those bought by other means. The plan is the brief, the ledger is your memory, the test-first cycle is the gate on each task, and the final reviewer is the second pair of eyes.
- Use inline when the owner chose it, when there is no subagent tool (never pretend to dispatch one), and when the tasks are mostly independent.
- Prefer one subagent per task when the owner wants a review gate on every task, or when the plan is long enough that its later tasks would run on a compacted context. Inline over a long plan still works because the ledger makes it recoverable, but the last tasks get the least of you. See `split-work`.
- A fully specified plan makes inline execution mostly transcription and testing. A mid-tier model runs it well. The one place the strongest model earns its cost is the final review. Tell the owner so when they choose inline.

The plan already did the thinking. Carry it out exactly, prove each step with a test you watched fail and then pass, and leave a record that outlives your own memory.

## Rulings, not stalls

Conflicts, ambiguities and defects in the plan are yours to decide. The spec is the binding authority. The plan is its argument. Your judgment settles what neither answers. Record every decision in the ledger and keep going.

```text
Task 4: Ruling: <what you decided> | <why> | <what it costs if wrong>
```

A deviation from the plan without a ledgered ruling is a decision made in secret.

Only four things stop you to ask.

1. An action that cannot be undone or destroys data.
2. A security-sensitive action.
3. A side effect outside the workspace that norms say to ask about first, such as a merge, a push to a shared branch or a publish.
4. A plan so broken that every way forward is a guess.

Do not check in between tasks to ask whether to continue. The owner chose a plan to spend less of their time, not to answer that after every task. Between tool calls, narrate at most one short line. The ledger and the tool results carry the record.

## Setup

1. Work in an isolated workspace, a branch or a git worktree. Never start on the main branch without the owner's explicit consent.
2. Give the plan its own git-ignored workspace folder, such as `.plans/<plan-name>/`, home to everything for this plan, the ledger, task briefs and review notes. Another plan's folder is never yours to read or write. Add the folder to `.git/info/exclude` if it is not ignored already.
3. Look for this plan's ledger, `progress.md` in that folder.
   - Its first line names your plan file. Tasks with a complete line are done. Do not redo them. Resume at the first task without one. Their commits exist even if your context no longer remembers making them. After compaction, trust the ledger and `git log` over your memory.
   - Its first line names another plan. Leave it alone and start your own.
   - It is missing. Create it with its identity as the first line, `# Ledger for plan: <plan file path>`.
   - `git clean -fdx` deletes ignored folders, the ledger included. If that happens, rebuild from `git log`.
4. The same folder and format serve a subagent-driven run, so a plan can change executors mid-flight and the new one resumes from the same ledger.
5. Read the plan once. Note its context and global constraints and make one todo per task. Todos are a live view, the ledger is the record. If the plan names a spec, read it too, since conflicts inside the plan are settled against it. A plan with no reachable spec gets a ledger note saying so, and rulings made without one are provisional.
6. Load the test-first discipline before task one. It governs every step of every task. A plan that already says to write the failing test first does not exempt you from it. See `test-first`.

### Pre-flight interface scan

Before task one, scan for conflicts between tasks. The Interfaces blocks show where to look. For each task that consumes what an earlier task produces, write one ledger row with the two tasks, what one produces against what the other consumes, and what you found. Tasks that share nothing get no row. A plan whose tasks share nothing gets the single line `Pre-flight: no shared interfaces`. Rule on each conflict with the spec as the authority, write the ruling beside its row, and start. Each task's own text is checked when you read its brief.

## The task loop

Everything you print and every tool result stays in your context for the rest of the session. Send long test output to a file in the workspace and read the end of it. Read one task's brief, not the whole plan, each time.

### 1. Take the task

- Record the commit the task starts from. That is the base for reviewing this task's range. Never use `HEAD~1`, since a task may span several commits.
- Read the brief for every task, including ones you remember from setup. What you remember is a summary. The brief has the exact values, signatures and test cases.
- Mark the task's todo as in progress.
- Every tool call re-reads the whole context. Bookkeeping rides along with work, so append to the ledger in the same call as the commit, never in a call of its own.

### 2. Work the steps

The steps are in red, green order. Follow that order. The test is written first and run first. Watching it fail is a step, not a formality. A test that passes before the code exists is a finding about the test.

Every step that runs a command has an expected line. Run it, read the output, compare. There are three outcomes.

| Outcome | What to do |
| --- | --- |
| Matches | Go to the next step. |
| The code is wrong | Find the cause, see `root-cause`. Never patch the symptom to make the output match. |
| The plan is wrong | A step contradicts the spec, an interface from an earlier task does not match what this one consumes, or a command cannot work. Make the smallest change that satisfies the spec, write `Task N: Ruling: <finding> \| <decision and why>` in the ledger, and continue. Later tasks that touch the same interface read the ruling from the ledger. |

Commit as the plan's commit steps say.

### 3. The completion contract

Before writing a task's complete line, all of these must be true, with evidence from this session, not inferred from the diff looking right.

- Every test the brief names exists, ran in this task, and you read its output.
- The final test run for the task passed.
- Every expected line in the brief was compared with real output.
- Every deviation from the brief has a ruling line in the ledger.

If any item is missing, the task is not complete. Finish it. See `verify-work`.

### 4. Complete the task

Run the test command the brief names for the whole task, keep the full output in the workspace, read the end, and only if it passes append the line.

```text
Task 3: complete (commits a1b2c3d..e4f5a6b, tests: npx vitest run tests/export -> 14 passed)
```

A failing run records nothing, and the task is not complete. When it records, mark the todo done and take the next task.

## Final review

When the last task is complete, review the whole branch once with fresh eyes.

1. Build a review package. The diff from the merge base, `git diff $(git merge-base main HEAD)..HEAD`, the plan, the spec, the plan's review focus section copied exactly, and a pointer to the ledger's ruling lines so the reviewer can weigh your calls.
2. With a subagent tool, hand it to a fresh reviewer on the most capable model available, named explicitly, since an omitted model inherits the session's. This is the one fresh context the whole run buys. Do not skip it and do not replace it with your own read of the diff. See `code-review`.
3. Without a subagent tool, do the same review yourself as a separate pass after the last ledger line. Write `Final review: self-review (no subagent tool)` in the ledger and say so in the final message. A review by the author is weaker, and the owner decides whether it is enough before merge.

### Sort the findings before acting

The reviewer's severity labels are advice. The gate is yours. Re-grade every finding by its effect, what a reasonable person using the software gets if it ships. The spec is a vision document, so a reviewer who marked something minor only because the spec never named that input has graded the spec, not the effect.

- Critical and important findings go into one fix pass.
- Minor findings go to the ledger as `Final: minor (deferred): <one line>` and into the final message. They never enter the fix pass and never become rulings. A ruling decides a conflict. Declining a polish suggestion is not one.
- Anything the reviewer declined to judge is yours to rule on, the same as a plan conflict, as `Final: Ruling: <behavior> | <what a user gets and why it stands or is now a finding> | <cost if wrong>`.

### The one fix pass

Fix critical and important findings yourself, in one pass. Each fix is proven by a test, not by a second reviewer. Write the test that reproduces the finding, watch it fail, make it pass, then run the whole suite. Record `Final: fixed <finding> | <test name> red then green, suite 212/212`. A fix without a test that failed first is not verified. A suite that is not green means the pass is not over. Do not ask for a re-review, because the covering tests already show the finding is gone and the suite run shows nothing broke.

A finding you decide not to fix is a ruling, `Final: Ruling: <finding> | <why the code stands> | <cost if wrong>`, and it reaches the owner in the rulings list. There is no second fix pass.

## Finish

1. Before deleting anything, copy every ledger line with a ruling into the final message under rulings I made, in the order made, each with its cost if wrong. Copy every deferred minor under deferred minors. Both lists are complete. The final message is the only place the decisions you took on the owner's behalf, and the findings you chose not to act on, reach them.
2. List any change to a test, threshold, validator or snapshot first, on its own line.
3. Report each command with its real result, and what you could not verify.
4. Close with one status word. Done, done with concerns, blocked, or needs context.
5. When the final review is clean and its fixes are committed, delete this plan's workspace folder. Git history is the record now. Leave other plans' folders alone.
6. Then finish the branch, the push and pull request, under `ship-it`.

## Rationalizations

| Excuse | Reality |
| --- | --- |
| I remember what task N says | You remember a summary. The brief has the exact values. Read it. |
| The plan's code is right, I can skip watching the test fail | A test you never saw fail proves nothing. It is one step. Run it. |
| I will run the full suite at the end instead | Per-step runs tell you which step broke it. The end-of-task run is the contract, not a substitute. |
| The plan is wrong here, I will just do the right thing | Do it and write the ruling. |
| I will write the ledger after a few tasks | Compaction does not wait. One line per task, in the same call as the commit. |
| Let me check in before the next task | Only the four stops stop you. |
| I read my own diff carefully, so the final review is redundant | Same author, same blind spots. |
| Tests should pass, the change was trivial | Should is not evidence. Run it and read it. |
| Subagents are slow, I will skip the final review too | Inline already removed the per-task reviews. One whole-branch review is the floor. |
| The reviewer said minor, so it is minor | The label graded the spec's silence. Grade what the user gets. |
| The fix is obvious, no failing test needed | The failing test is the only proof the finding was real and is now gone. |
| I will fix the minors too while I am here | Each one is a test, a fix and a suite run nobody asked for. List them. The owner decides. |

## Related

- [plan-templates.md](plan-templates.md), plan, the format this procedure executes.
- [implementing-from-spec.md](implementing-from-spec.md), integration branch, the subagent form of executing a spec and its tickets.
- [definition-of-done.md](definition-of-done.md), completion contract, the bar a task clears.
- [floor-guard.md](floor-guard.md), threshold change, catching a test or threshold that got easier.
- [../split-work.md](../split-work.md), subagent per task, the alternative to inline execution.
- [../handoff.md](../handoff.md), ledger, resuming after a break or compaction.
- [../root-cause.md](../root-cause.md), code is wrong, finding the cause instead of patching output.
- [../code-review.md](../code-review.md), final review, how the whole-branch review is done.
- [../verify-work.md](../verify-work.md), evidence, no claim without a run in this session.
- [../split-work/ledger-preflight-and-resume.md](../split-work/ledger-preflight-and-resume.md), ledger, the same ledger and pre-flight scan in a subagent run.
- [../split-work/final-review-and-merge.md](../split-work/final-review-and-merge.md), final review, the whole-branch review and one fix wave.
- [../handoff/restore-note.md](../handoff/restore-note.md), resume after compaction, checking saved state against the repo.
