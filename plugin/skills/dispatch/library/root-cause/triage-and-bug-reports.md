# Triage, bug reports and agent-ready briefs

How to take an incoming issue or outside pull request from raw report to a clear state, verify the claim before anything else, write a brief an agent can work from weeks later, and keep a record of rejected requests so they are not argued again.

Keywords: triage, issue triage, bug report, bug triage, needs info, needs triage, ready for agent, wontfix, agent brief, acceptance criteria, out of scope, rejected feature, duplicate, labels, issue tracker, reproduce report, 이슈 분류, 버그 리포트, 버그 분류, 트리아지, 재현 확인, 수용 기준, 범위 밖, 거절된 기능, 이슈 트래커

## Where this fits

Triage answers "is this real, what is it, and who should do what next". It is shallow on purpose. It does not look for the root cause. If a bug reproduces and needs a cause, hand it to the full method in `debugging-process.md`. A team's daily intake sweep, response time promises and bot identity for outside issues are in `../split-work/issue-intake.md`. Triage is for issues that arrive from others. Tickets you wrote yourself from a plan are already specified and do not need it.

## States and categories

Every triaged item carries exactly one category and one state.

Categories.

- `bug`, something is broken.
- `enhancement`, a new feature or an improvement.

States.

| State | Meaning |
|---|---|
| `needs-triage` | Someone must evaluate it. An unlabeled item normally lands here first |
| `needs-info` | Waiting on the reporter. Returns to `needs-triage` when they answer |
| `ready-for-agent` | Fully specified, with a brief attached. An agent can take it unattended |
| `ready-for-human` | Specified the same way, but needs a person. Say why (a judgment call, outside access, a design decision, manual testing) |
| `wontfix` | Closed, with the reason recorded |

These are role names. The actual label strings in a tracker may differ. Find the project's mapping (a config file, the label list, the contributing guide) before applying any. If the labels do not exist yet, they must be created once (with `gh label create` or the tracker's settings). Do not invent new labels silently.

If an item carries two conflicting states, flag it and ask the maintainer before doing anything else. Flag transitions that look unusual too. The maintainer can override any state at any time.

Teams often want more states, such as blocked on another issue, deferred until a trigger, or implemented and awaiting verification. If the project uses an extra label for that, respect it, but keep exactly one of the states above in the state slot.

## Show what needs attention

When asked what needs attention, list three groups, oldest first, with a count and a one line summary per item.

1. Unlabeled items, never triaged.
2. Items in `needs-triage`.
3. Items in `needs-info` where the reporter has replied since the last triage notes.

When outside pull requests are in scope, include them and tag each line as a pull request or an issue. The listing is for picking. It often holds only the issue body, not the comments. Before acting on any item, read it in full, including every comment. In one reported case, issues that already had a comment saying "fixed, recommend closing" got new briefs because only the listing was read.

## Triage one item

1. Gather context. Read the whole item, its body, comments, labels, author and dates, and for a pull request the diff. Read earlier triage notes so you do not ask resolved questions again. Explore the code in the area, using the project's glossary and decision records if they exist.
2. Run two checks against the code.
   - Redundancy. Is the requested behavior already implemented? Search by the domain concept, not only the reporter's words, and say where you looked.
   - Prior rejection. Read the out of scope records (below) and surface any that match by concept.
3. Recommend. Give the category and state you would choose with your reasons, a short summary of the relevant code, and whether it is already implemented. Then wait for the maintainer. In a headless run with no maintainer, apply nothing that closes or publishes. Write the recommendation into the report.
4. Verify the claim before any deeper questioning. For a bug, reproduce it from the reporter's steps. For a pull request, check it out and run the relevant tests or commands. Report one of three outcomes. Confirmed, with the code path. Failed to reproduce. Not enough detail to try, which is the strongest signal for `needs-info`. A confirmed reproduction makes a much stronger brief. Keep it to a few minutes. A bug that needs a real investigation goes to `debugging-process.md` or to `needs-info`.
5. Sharpen if needed. When the request is vague, ask questions one round at a time, sharpen the domain terms, and record decisions where the project keeps them.
6. Apply the outcome.
   - `ready-for-agent`. Post a brief, below.
   - `ready-for-human`. The same brief, plus why an agent cannot do it.
   - `needs-info`. Post triage notes, below.
   - `wontfix` because it is already implemented. Point to where it lives. Do not write an out of scope record, since it is built, not rejected.
   - `wontfix` for a bug. A polite explanation, then close.
   - `wontfix` for an enhancement. Write or update the out of scope record, link it in a comment, then close.
   - `needs-triage`. Apply the state, with a comment if there is partial progress.

When the maintainer says directly "move 42 to ready-for-agent", trust them. Confirm what you are about to do (state changes, comment, close), then do it, and ask whether they want a brief written.

Every comment posted during triage by an agent starts with a line saying it was generated by `AI` during triage, in the form the project uses.

## A pull request is an issue with code attached

The same categories, states and steps apply. `ready-for-agent` means an agent should take the next step on the diff. `ready-for-human` means a person can review and merge it. Discovery lists only outside contributors' pull requests, as defined by the project. A collaborator's work in progress is not triage work. A pull request named explicitly is triaged whoever wrote it.

## The needs-info template

```markdown
## Triage notes

What we have established so far
- point 1
- point 2

What we still need from you
- question 1
- question 2
```

Put everything resolved so far under the first heading so it is not lost. Questions must be specific and answerable. "Which version of the app, and does it happen with a new account?" not "please provide more info".

When resuming later, read the earlier notes, check which questions were answered, and present the updated picture before continuing.

## The agent brief

The brief is the contract an agent works from. The original report and discussion are context only. It may wait for days or weeks while the code changes, so it is written to last.

Principles.

- Durable over precise. Describe interfaces, types, behavior and config shapes, and name the specific types or function signatures to look for. Do not cite file paths or line numbers. They go stale.
- Behavior, not procedure. Say what the system should do, not how to edit it. "The export accepts an optional `delimiter` option of type `string`" rather than "open the exporter and add a parameter on line 80".
- Complete acceptance criteria. Each one concrete, testable and checkable on its own.
- Explicit scope. Say what is out of scope so the agent does not gold-plate or guess about neighbors.

Template.

```markdown
## Agent brief

Category: bug or enhancement
Summary: one line on what needs to happen

Current behavior
What happens now. For a bug, the broken behavior. For an enhancement, the status quo.

Desired behavior
What should happen when the work is done, including edge cases and error conditions.

Key interfaces
- `TypeName`, what changes and why
- `functionName()` return value, what it returns now and what it should return
- Config shape, any new option

Acceptance criteria
- [ ] Specific, testable criterion 1
- [ ] Specific, testable criterion 2

Out of scope
- What must not be changed here
- A related feature that is separate
```

A good bug brief, in short.

```markdown
## Agent brief

Category: bug
Summary: CSV export cuts multi-line cells at the first line break

Current behavior
When a cell contains a line break, the export writes only the text before it,
and the rest of the row shifts into the next line of the file.

Desired behavior
Cells with line breaks, quotes or the delimiter are quoted per RFC 4180,
with inner quotes doubled, so every row opens correctly in a spreadsheet.

Key interfaces
- The function that turns one row of values into a CSV line
- `ExportOptions`, no change needed

Acceptance criteria
- [ ] A cell containing a line break round-trips through export and a standard CSV parser
- [ ] A cell containing a double quote is written with the quote doubled
- [ ] Rows with no special characters are byte for byte unchanged
- [ ] A test covers each case above

Out of scope
- Changing the default delimiter
- Excel-specific formats
```

For a pull request, the current behavior describes the state of the diff (what works, what gaps remain) and the brief asks the agent to finish or fix it, reusing what the diff already added, rather than build from scratch.

A bad brief says "fix the export bug, look at the main file around line 150". It has no category, a vague description, stale paths and line numbers, no acceptance criteria, no scope, and no current versus desired behavior.

How to write tickets from a plan, rather than from an incoming report, is in `../write-plan/tickets-and-vertical-slices.md`. How to brief a subagent for work in this session is in `../split-work/writing-briefs.md`.

## The out of scope record

A folder such as `.out-of-scope/` keeps one Markdown file per rejected concept, not per issue. It keeps the reasoning after the issue is closed, and lets triage match a new request to an old decision instead of arguing it again.

- Name each file with a short, recognizable kebab-case concept, such as `dark-mode.md` or `plugin-system.md`.
- Write it like a short design note. What was rejected, why, and the issues that asked for it.
- The reason must be substantive and durable. Project scope ("this tool focuses on authoring, theming is for downstream consumers"), a technical constraint ("it would need runtime theme switching, which the build-time palette does not support"), or a strategic choice. "Too busy right now" is a deferral, not a rejection, and does not belong here.

```markdown
# Dark mode

This project does not support user-selectable themes.

## Why this is out of scope

<the reasoning, with a short code sample of the constraint if it helps>

## Prior requests

- #42 "Add dark mode"
- #87 "Night theme for accessibility"
```

When to check it. During step 2 of triage, read every file. Match by concept, not keyword. "Night theme" matches `dark-mode.md`. On a match, show the old decision and ask whether it still holds. The maintainer may confirm (add the new issue to Prior requests, then close), reconsider (delete or update the file, then triage normally), or say the two are distinct (triage normally).

When to write it. Only when an enhancement, or an enhancement pull request, is rejected as `wontfix`. Check for a matching file first and append to it, or create a new one. Then comment on the issue with a link to the file and close it. Never write a record for something closed because it already exists. That would make future checks reject built features.

When the maintainer changes their mind, delete the file. Old issues stay closed as history.

## Writing a good bug report yourself

When you file a bug for others (or for a later session), include what a triager needs to verify it in minutes.

- A one line summary of the symptom.
- Steps to reproduce, numbered, from a clean start. The loop command if there is one.
- Expected and actual behavior, each in one or two lines.
- Environment. Versions, `OS`, browser, config that matters, with the source of each fact.
- Evidence. The exact error text, a short log snippet, a screenshot, with secrets removed.
- What you already ruled out.

## Related

- [../split-work/issue-intake.md](../split-work/issue-intake.md): issue triage, the daily sweep and response promises.
- [../split-work/writing-briefs.md](../split-work/writing-briefs.md): brief, briefing a subagent in this session.
- [../write-plan/tickets-and-vertical-slices.md](../write-plan/tickets-and-vertical-slices.md): acceptance criteria, tickets written from a plan.
- [../write-plan/definition-of-done.md](../write-plan/definition-of-done.md): acceptance criteria, criteria that can fail.
- [debugging-process.md](debugging-process.md): bug report, the full method after triage confirms a bug.
- [investigating-runs-and-logs.md](investigating-runs-and-logs.md): bug report, building an evidence-backed report.
