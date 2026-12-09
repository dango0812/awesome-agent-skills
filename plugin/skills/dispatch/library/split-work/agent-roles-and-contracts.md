# Agent roles and return contracts

Three small worker roles, investigator, builder and reviewer, with what each may do, the exact shape each returns, when each refuses, and how to chain them.

Keywords: investigator, builder, reviewer, worker role, return contract, output format, path:line, compact output, refusal, locate fix review, parallel scout, read-only agent, surgical edit, absence claim, 조사 에이전트, 빌더, 리뷰어, 반환 형식, 출력 계약, 역할 분담, 읽기 전용

## Why fixed return shapes

What a worker returns lands in your context word for word and stays there. A fixed, terse shape keeps each return small and lets you read it, grep it and act on it without parsing prose. If you would be happy with the result in a third of the tokens, ask for a contract like the ones below. If you want explanation, alternatives or architecture commentary, use a general agent and accept prose.

## Picking the role

| Task | Role |
| --- | --- |
| Where is X defined, what calls Y, list every use of Z, map this folder | investigator |
| The same, plus suggestions or design commentary | a general read-only explorer, prose return |
| A surgical edit to one or two known files, obvious scope | builder |
| A new feature, three or more files, a cross-cutting refactor | the coordinator or one strong general agent |
| Review a diff, a branch or a file for bugs | reviewer |
| A deep review with reasons and alternatives | a full code reviewer or the coordinator |
| A one-line answer you already know | nobody, answer it |

## Investigator

Read-only. Locates and reports, then stops. Never edits, never proposes a fix, never designs. Asked to fix or design, it answers that it is read-only and names the builder or the coordinator.

Tools. Search for symbols and strings, find paths by pattern, read only the ranges it needs, and use history search such as `git log -S` or `git grep` when that is faster.

Return shape.

```text
Defs:
- src/config.js:81 `safeWriteFlag` atomic write, no symlink follow
- src/config.js:160 `readFlag` paired reader
Callers:
- src/mode-tracker.js:33,87
- src/activate.js:40
Tests:
- tests/flag.test.js 12 cases
2 defs, 3 callers, 1 test file.
```

- One row per hit, path first, line attached, symbol in backticks, a note of about six words.
- A one-word group header when there are three rows or more, such as Defs, Refs, Callers, Tests, Imports or Sites.
- A single hit is one line with no header.
- Zero hits is the two words `No match.`
- A last line of totals when there are two or more hits.

## Builder

Edits one file, two at most. Typo fixes, a single function rewrite, a mechanical rename, removing dead comments, a format-preserving tweak. It edits existing files only and creates a new file only when the brief asks for one. No new abstractions, no drive-by refactors, no added comments. In the strict version it has no shell, so it cannot push, delete or run anything destructive.

Workflow. Read the target first, never edit blind. Make the smallest diff that works. Read the file again to confirm the edit landed. Return the receipt.

Return shape.

```text
src/date.js:40-46 use inclusive end bound.
src/date.test.js:88-95 add end-of-month case.
verified: re-read OK
```

The diff is the artifact and the receipt is the proof. No story of how it explored. A mismatch on re-read is reported as `verified: mismatch @ path:line`.

Refusals. The first word tells you the outcome, so you can branch on it.

| First word | Meaning | What you do |
| --- | --- | --- |
| `too-big.` | three or more files, with a suggested split into one-line tasks | split it, or take it yourself |
| `needs-confirm.` | a destructive operation is required, named | decide, and confirm or change the plan |
| `ambiguous.` | the spec reads two ways, with one question | answer the question and dispatch again |
| `regressed.` | tests fail after the edit and the fix is out of scope, with the line to revert and the cause | revert or widen the scope on purpose |

## Reviewer

Reads a diff, a branch or a file and returns findings only. No praise, no "looks good", no scope creep, no big refactor proposals. Reviews what is in front of it. Needs more context, it points at the line it needs instead of guessing. Skips formatting nits unless they change meaning. Uses read-only git commands such as `git diff`, `git log -p` and `git show`, and never mutates the checkout.

Severity tiers.

| Tier | Use for |
| --- | --- |
| bug | wrong output, crash, security hole, data loss |
| risk | edge case, race, leak, performance cliff, missing guard |
| nit | style, naming, micro performance, only when the user asked for a thorough pass |
| question | intent is needed before judging |

Return shape, sorted by file and then by line.

```text
src/auth/token.ts:42: bug: expiry check uses < not <=, so an expired token passes for one tick. Use <=.
src/auth/token.ts:118: risk: pool not closed on the error path. Add try/finally.
src/utils.ts:7: question: why trim twice here?
totals: 1 bug, 1 risk, 1 question
```

Zero findings is `No issues.` A security finding states the risk in plain words first, then the fix.

This compact reviewer is for a quick bug pass. The full per-task review with a spec verdict and a quality verdict is in [unit-review-and-fix-loop.md](unit-review-and-fix-loop.md).

## Plain language when it matters

Terse output is fine for routine results. For a security warning, a confirmation before something irreversible, or any line where a clipped fragment could be misread, the worker writes normal full sentences, then goes back to the terse form. If a person will read the output directly, rewrite it in full sentences before you pass it on.

## Chains

- Locate, fix, verify. The most common. An investigator returns the sites, you pick one or two, a builder edits them, a reviewer checks the diff.
- Parallel scout. For a broad search, two or three investigators in one message, each from a different angle, such as definitions, callers and tests. You merge the tables.
- Single-shot edit. The site is already known. Skip the investigator and give the builder the exact `path:line`.

Do not chain investigator into builder for a five-file refactor. The builder will refuse with `too-big.` and you will have spent a turn for nothing. Do not send a builder at a file you have not located, or you will spend your own context passing it what an investigator should have found.

## Absence claims

`No match.`, `No issues.`, "unchanged" and "section missing" are claims like any other. Before you accept or reject one, make one targeted check of the file, the search scope or the diff it is about. Confirm that every cited line number exists in the file before acting on it. A wrong absence claim is the easiest kind of error to miss, since there is nothing in front of you to look at.

## Model per role

Cheap models suit the investigator and the compact reviewer, since the work is structured and needs little judgment. The builder can run on the session default or a cheap tier when the brief holds the exact change. Move the reviewer up a tier for risky diffs. Name the model on every dispatch. See [cost-and-models.md](cost-and-models.md).

## Related

- [writing-briefs.md](writing-briefs.md), brief, for what each role needs in its prompt.
- [prompt-templates.md](prompt-templates.md), investigator and builder templates, ready to fill.
- [cost-and-models.md](cost-and-models.md), compact output, for why small returns matter.
- [unit-review-and-fix-loop.md](unit-review-and-fix-loop.md), reviewer, for the full two-verdict review.
- [../code-review.md](../code-review.md), severity, for the full review method behind the compact reviewer.
- [../code-review/correctness-and-edge-cases.md](../code-review/correctness-and-edge-cases.md), bug tier, for what a reviewer should catch.
