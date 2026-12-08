---
name: handoff
description: Save the working state so a fresh session or another agent can continue without rereading everything. Use when context is running low, before a long break or a compact, when switching tasks, or when passing work to someone else.
---

# handoff

Context runs out. A short note written now saves an hour of rediscovery later.

## Write the note

Keep it to about thirty lines.

- The date and time, the branch, the last commit.
- Goal. What the user wants, in one or two sentences.
- Done. What is finished, with commits or file paths.
- Decisions. What was chosen and why, including approaches that were tried and dropped.
- State. What is half done right now, and which tests pass or fail.
- Next. The next three steps, most important first.
- Open questions for the user.
- Skills the next agent should load.

## Rules

- Point at specs, plans, diffs and issues by path or URL. Do not copy them in.
- Mark each claim as checked or assumed. Tests pass, ran at 14:02. Or should work, not run.
- Remove secrets, tokens and personal data.
- Do not change code while writing the note.
- Save it where the repo keeps such notes, or in the temp directory when there is no such place. Tell the user the path.

## Resume

- Read the note, then check it against reality. The current branch, `git status`, `git log`, open PRs. The note was true when written and may be stale.
- Run the tests before touching anything.
- Continue from Next, and update the note when the plan changes.

## Keep context lean while working

- Load only the files the current step needs. One example of an existing pattern beats ten.
- Send long output to a file and read the part you need.
- Give heavy reading and searching to a subagent and take back a summary. See `dispatch`.
- Start a fresh session between unrelated tasks.
