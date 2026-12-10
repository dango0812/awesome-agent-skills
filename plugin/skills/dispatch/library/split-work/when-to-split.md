# When to split

Decide whether a request should be split across subagents at all, how to group the parts, and when to keep it in one context.

Keywords: split work, parallel agents, subagents, delegate, fan out, independent tasks, independence test, shared state, sequential agents, multiple failures, problem domain, when not to delegate, 작업 분할, 병렬 작업, 서브에이전트, 위임, 독립 작업, 병렬 처리, 동시 실행, 분할 기준

## The one question

Split only when each part can be understood and finished without the others. A part is independent when it needs no result from another part, edits no file another part edits, and depends on no decision that is still open. If any of the three fails, the parts belong together, either in one agent or in a sequence of fresh agents.

A subagent starts with an empty context. That is the point of it. It does not inherit your session or your history, so it stays on its one problem, and your own context stays free for coordination, the user and the review. The price is that you must build everything it needs into the brief. See [writing-briefs.md](writing-briefs.md).

## Decision flow

Walk these in order and stop at the first answer.

1. Is there more than one problem? No. Do it yourself, or give it to one agent if reading it would flood your context.
2. Are the problems independent of each other? No, they may share a cause. One agent investigates all of them together first.
3. Can they run without shared state, such as the same files, the same database, the same port or the same browser session? No. Run them one after another, a fresh agent per part.
4. Yes to all three. Dispatch one agent per independent problem domain, all at once.

Group by what is broken, not by where the error shows. Three test files that fail for three different reasons are three domains. Ten failing tests that all trace back to one changed helper are one domain.

## Good fits

- Three or more test files failing with different root causes, after a refactor or an upgrade.
- Several subsystems broken on their own, each explainable without the others.
- A wide read-only job. Search several areas, review one diff from several angles, read long logs or transcripts and return a digest.
- A written plan whose tasks are mostly independent, run with a fresh agent per task and a review after each. See [task-loop-and-reports.md](task-loop-and-reports.md).
- Reading a large body of material when the answer is far smaller than the input, such as every call site of a deprecated function across a monorepo.

## Poor fits

- Related failures. Fixing one may fix the rest, so investigate them together first.
- Work that needs the whole system in view to understand.
- Exploratory debugging, where you do not yet know what is broken. Find the cause first. See `root-cause`.
- Agents that would interfere. Same files, same resources, same running service.
- A one-line answer you already know, or an edit you could make faster than you could write its brief.
- A new feature, a change across three or more files, or a cross-cutting refactor handed to a small editing agent. That stays with you or with one strong agent.

## Worked example

After a large refactor, six tests fail across three files.

| File | Failures | Symptom |
| --- | --- | --- |
| abort tests | 3 | timing, the message lacks the expected text, a count stays at zero |
| batch completion tests | 2 | tools never run |
| approval race tests | 1 | execution count is zero |

Abort logic, batch completion and the approval race live in separate code paths, so fixing one cannot change the others. Three agents go out in one message, one per file. They come back with three different fixes. Event-based waiting in place of fixed sleeps, a field moved to the right place in an event, and a wait for an async step to finish. The fixes touch different code, the full suite goes green, and the work took the time of the slowest agent instead of the sum of all three.

What made it safe was the grouping step. If two of those files had failed because of one shared helper, three agents would have produced three competing patches to the same function.

## Sizing the split

- Start with fewer parts than you think. Three focused agents usually beat five scattered ones. Coordination cost grows with every extra agent.
- Too small a part costs more in briefing and review than it saves. Too large a part runs long with no check and wastes more when it goes wrong. Aim for a unit with one clear deliverable, such as a function, a test file or one review.
- Small edits of the same shape across many files are one dispatch, not many. See [cost-and-models.md](cost-and-models.md).
- If several parts must all edit one shared file, either give that file to one owner and let the others send their changes through you, or run those parts in sequence.

## No subagent tool on this host

Work through the same list yourself, one part at a time, with the same brief written as a note to yourself, the same review after each part and the same ledger. The discipline carries over even when the parallelism does not.

## Common mistakes

- Splitting before investigating. You end up with agents each fixing a symptom of one cause.
- Splitting by file when the parts share a decision. Two agents each pick a different answer to the same open question.
- Splitting because it feels thorough. The direct, single-agent path is the baseline every split must beat.
- Forgetting the merge. Plan who checks the pieces against each other before you send them out. See [final-review-and-merge.md](final-review-and-merge.md).

## Related

- [cost-and-models.md](cost-and-models.md), cost of a spawn, because the split must pay for itself.
- [orchestration-patterns.md](orchestration-patterns.md), fan out, pipeline and research isolation, for the shape the split takes.
- [writing-briefs.md](writing-briefs.md), brief, since an independent part still needs its context handed over.
- [worktree-isolation.md](worktree-isolation.md), parallel writers, for keeping editing agents apart.
- [../root-cause.md](../root-cause.md), investigate first, when you cannot yet tell whether failures share a cause.
- [../write-plan.md](../write-plan.md), plan tasks, since a plan with thin independent slices is what makes a clean split.
- [../write-plan/task-breakdown-and-sizing.md](../write-plan/task-breakdown-and-sizing.md), parallel tasks, for sizing the parts before splitting.
- [../write-plan/tickets-and-vertical-slices.md](../write-plan/tickets-and-vertical-slices.md), frontier, for which tickets can run in parallel.
