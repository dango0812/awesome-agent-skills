# Keep context lean during long work

How to manage a growing context window during a long session, what to cut and what to keep, and where it is safe to restart.

Keywords: context budget, context window, context rot, compact, compaction, token limit, long session, lost in the middle, fresh session, session boundary, restart, what to cut, 컨텍스트 예산, 컨텍스트 창, 토큰 한도, 대화 압축, 긴 세션, 새 세션, 컨텍스트 정리, 품질 저하

## The idea

The context window is a working desk, not a filing cabinet. Over a session, history, tool output and exploration pile up, and most of it turns into dead weight. Manage it as you go. Waiting until the window is full gives an abrupt drop in quality, because by then attention is spread over too many signals.

Compact well before the host's limit. The right point varies by host. The margin leaves room to compress with care instead of cutting in a hurry in the middle of a task.

## What to cut first

| Content | When to cut it |
| --- | --- |
| Failed attempts and their error output | Once you moved past them. Keep the conclusion, not the journey. |
| Long tool output (big search results, full file listings) | Once you took what you needed |
| Back and forth in the conversation | As soon as the decision is made |
| Earlier drafts of code that were replaced | At once. The current file is the record. |

## What to keep to the end

- The original task and its key limits.
- The error message or failing test output you are working on now.
- The file being edited, or its latest version.
- Every hard constraint the agent was told to enforce, such as auth rules or naming conventions.

## Compress before dropping

A summary beats a deletion. Before dropping a long stretch of exploration, boil it down to one sentence that holds the conclusion.

```text
Before. Eight messages chasing a failing import, with attempts, logs and dead ends.
After.  The import failed because of a circular dependency in src/lib/db.ts.
        Fixed by moving the shared type to src/types/index.ts.
```

The detail is gone and the decision stays. If the detail matters later, the sentence is a pointer for where to look again.

## Order for recency

Models recall the start and the end of a long context better than the middle (the "lost in the middle" result, Liu and others, 2023). Put stable rules and specs first. Put the live task material last, closest to where the model writes.

```text
session start                                         where the model writes
[background: rules, spec, architecture]  [working: current file, error, task]
```

## Day-to-day habits

1. Aim for well under about two thousand lines of focused material per task. A large window is not a large attention span.
2. Send long output to a file and read only the lines you need.
3. Bound every search with a path or a pattern. Skip generated and dependency folders.
4. Give heavy reading to a subagent and take back only the findings. See `split-work`.
5. Start a fresh session between unrelated tasks.
6. Read command output with care. A search with no match is data, not a crash. An error is not "no findings". Keep the exit code and the error text. See [agent-first-clis.md](agent-first-clis.md).

## Signs of context rot

- The wrong language, framework or test tool for this project.
- Imports or APIs that do not exist.
- A helper rebuilt when one already exists.
- A rule stated earlier in the session is forgotten.
- Generic answers after long tool runs.

When you see them, stop. Write a note (see [save-note.md](save-note.md)), then reload only what the task needs, in a fresh session if the host allows it.

## Restartable boundaries

A fresh session is safe at a finished task boundary, not at an arbitrary token count. Before leaving, persist these.

1. The accepted scope and decisions, in the spec or plan.
2. The status of the current task and the next pending one.
3. The files changed and the working tree state.
4. The exact verification commands and their results.
5. Open questions, risks and approvals still needed.

Commit the finished task only when the user or the repo's workflow allows it. Otherwise leave the working tree as it is and record that the changes are uncommitted.

In the fresh session, read the rules, the spec, the plan, the task status and the real `git status` before acting. Re-run verification when its recorded result is missing, when the code moved, or when the next task depends on it. Do not infer approval from an earlier conversation unless a durable record shows it. The full restore procedure is in [restore-note.md](restore-note.md).

### Automated restart loops

A harness may end and restart sessions at these boundaries on its own. Such a loop must take the written records and the repo state as the truth, keep every human approval gate, and tell a task that finished apart from a process that crashed. The handoff rules define what is saved. Supervising the process and choosing the model belong to the harness.

## Related

- [context-loading.md](context-loading.md) context hierarchy, rules file. What to load in the first place.
- [save-note.md](save-note.md) handoff note, save progress. What to write before a restart.
- [restore-note.md](restore-note.md) resume, fresh session. Reading the saved state back.
- [runaway-agents.md](runaway-agents.md) token budget. The same budget across many long-running agents.
- [terse-registers.md](terse-registers.md) shorter output. Cutting output length, and when that hurts.
- [../split-work.md](../split-work.md) subagent. Moving heavy reading out of the main context.
- [../experiment-loop.md](../experiment-loop.md) long run, budget. Long automated loops that need the same discipline.
- [../split-work/cost-and-models.md](../split-work/cost-and-models.md) context budget. Token and context cost across agents.
- [../split-work/ledger-preflight-and-resume.md](../split-work/ledger-preflight-and-resume.md) compaction, resume. Surviving compaction in a long run.
- [../experiment-loop/running-the-loop.md](../experiment-loop/running-the-loop.md) unattended run. A long loop that must restart cleanly.
