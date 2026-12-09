# Writing briefs

What goes into a subagent brief so a capable stranger with no memory of this session can do the work and report it in a shape you can check.

Keywords: brief, prompt, dispatch prompt, subagent prompt, task brief, context pointers, scope, constraints, return shape, report file, escalation, stop conditions, do not touch, anti-shortcut, 브리프, 지시문, 프롬프트 작성, 작업 지시, 서브에이전트 프롬프트, 범위, 제약 조건, 보고 형식

## The reader

The agent knows nothing. Not the project, not the user, not what you tried, not what you ruled out. It also cannot ask you anything mid-task on many hosts. Write as you would for a strong colleague who joins today and must finish before you speak again. Construct exactly what it needs. Never hand over your history.

## Parts of a brief

1. Goal. One line on the one thing to deliver, and one line on where it fits in the whole.
2. Context by pointer. File paths, the exact error text, test names, the part of the spec that applies, issue or commit ids, notes pages. Point at material, do not retype it.
3. Interfaces and decisions from earlier parts that it cannot know, such as a function signature another agent just created.
4. Exact values, verbatim. Names, versions, numbers, magic strings, formats, copy. Put them in one place, the task brief file, so they cannot drift between the brief and your covering note.
5. Scope. The files it owns. The files it must not touch, each with its owner. Whether it may change production code or only tests.
6. Already ruled out. What you checked and dismissed, so it does not spend turns re-proving it.
7. Your rulings on any ambiguity you already noticed.
8. An anti-shortcut line, such as "find the real cause, do not just raise the timeout".
9. When to stop and report instead of guessing.
10. No helpers. It does all the work itself and starts no subagents, neither helpers nor reviewers. Review comes from you after the report.
11. The return. The path of the report file it must write and the exact shape of its final message.

## When the agent must stop and report

Tell it plainly that stopping is fine and that bad work is worse than no work. It reports with a blocked or needs-context status when any of these happens.

- The task needs an architectural choice with several valid options.
- It needs to understand code beyond what it was given and cannot find clarity.
- It is unsure whether its approach is right.
- The task needs restructuring the plan did not foresee.
- It has read file after file without getting closer.
- A change would fall outside its files.
- A file it creates is growing past what the plan intended. It does not split files on its own initiative.

Its report says exactly what it is stuck on, what it tried and what kind of help it needs.

## Questions before starting

When your host lets a worker ask before it begins, invite questions on requirements, acceptance criteria, approach, dependencies and assumptions. Answer completely, add context, and do not rush it into building. When the host gives no channel back, the rulings in part 7 and the stop rules above take the place of questions.

## The return contract

- A full report written to a file you name, placed next to the brief, for example brief `task-3-brief.md` and report `task-3-report.md`.
- A final message under about 15 lines. Status, commits with short ids and subjects, a one-line test summary such as "14 of 14 passing, no warnings", any concerns, and the report path.
- If blocked or missing context, the specifics go in the final message itself, since you will act on them at once.

Statuses are defined in [task-loop-and-reports.md](task-loop-and-reports.md).

## What the covering note holds when a brief file exists

When the task text lives in a brief file, the dispatch itself holds five things only. One line on where the task fits. The brief path, introduced as the requirements to read first, with exact values to use as written. Interfaces and decisions from earlier tasks. Your ruling on each ambiguity. The report path and the return contract. Never make a subagent read the whole plan. If an earlier task parked a finding in the area this task touches, add a pointer to that ledger line.

## Common mistakes

| Weak | Strong |
| --- | --- |
| "Fix all the tests." The agent gets lost. | "Fix the three failures in `abort.test.ts`." One domain. |
| "Fix the race condition." It does not know where. | Paste the error messages and the test names. |
| No limits. It may refactor everything. | "Do not change production code," or "Fix tests only." |
| "Fix it." You cannot tell what changed. | "Return the root cause and every change, with paths." |
| Pasted history of earlier tasks. | Pointers to the ledger and the files. |
| A model left unnamed. | The tier named for this role. |

## Example, a focused fix brief

```text
Fix the 3 failing tests in src/agents/abort.test.ts.

1. "aborts a tool with partial output" expects "interrupted at" in the message.
2. "handles mixed completed and aborted tools" aborts the fast tool instead of completing it.
3. "tracks pending tool count" expects 3 results and gets 0.

These look like timing problems. Your job:
1. Read the test file and say what each test checks.
2. Decide whether each failure is timing or a real bug.
3. Fix it by replacing fixed sleeps with waiting on events, fixing the abort
   code if it is wrong, or updating an expectation only if the behavior was
   changed on purpose.

Do not just raise timeouts. Find the real cause.
Edit only src/agents/abort.ts and src/agents/abort.test.ts. Start no helper agents.
Return the cause of each failure and every change, with paths.
```

## Lane briefs for long-running workers

When a worker runs for hours on its own branch, give it a header it can check against at any time.

```text
Lane: <code>  Coordinator: <name>  Rules: <path to the crew rules file>  Base: <branch>
Owns: <files and folders this lane may edit; everything else goes through the coordinator>
Do not touch: <files other live lanes own, each with its lane>
Plan: required | approved: <approval id> | exempt: <reason>
Spend cap: <paid runs allowed per change>
Read: <files and sections by path, named not pasted>
Done when: <the ready signal is sent at a frozen head and the report is written>
```

Add working habits for long runs.

- Batch independent reads into one step, and keep each tool return short, around 4,000 characters, sending long output to files.
- During a long wait, check in at a fixed interval of a few minutes instead of sleeping blind or polling every few seconds.
- Past about twice the usual spend for a lane, write a handoff note and tell the coordinator in one line. See `handoff`.

A brief with no plan line is read as plan required. The whole lane model is in [crew-lanes-and-digest.md](crew-lanes-and-digest.md).

## Related

- [prompt-templates.md](prompt-templates.md), templates, for full implementer, reviewer and re-review prompts.
- [agent-roles-and-contracts.md](agent-roles-and-contracts.md), return shape, for compact contracts per role.
- [task-loop-and-reports.md](task-loop-and-reports.md), status codes, for what to do with each return.
- [delegation-wiki.md](delegation-wiki.md), context pointers, for briefing from a dated notes wiki.
- [../write-plan.md](../write-plan.md), task brief, since a good plan task is most of a good brief.
- [../handoff.md](../handoff.md), handoff note, for the note a worker writes before its context runs out.
