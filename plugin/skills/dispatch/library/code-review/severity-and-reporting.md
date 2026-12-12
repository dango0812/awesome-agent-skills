# Severity and reporting

How to rate each finding, score your confidence, keep false blockers out, write the report in a full or terse shape, give a verdict, and decide what to fix at once, what to ask about and what to file for later.

Keywords: severity, must fix, should fix, nit, blocker, critical, informational, confidence score, false positive, false blocker, review report, review comment format, terse review, verdict, approve, request changes, fix-first, auto-fix, follow-up, todo, deduplicate findings, 심각도, 차단 이슈, 신뢰도, 오탐, 리뷰 보고서, 리뷰 코멘트, 승인, 수정 요청, 후속 작업

## Severity levels

Use four levels. Every finding gets exactly one.

| Level | Means | The author must |
|---|---|---|
| Must fix | Blocks the merge | Fix before landing |
| Should fix | A real problem that is not a blocker | Fix now, or defer with a reason and an owner |
| Nit | Optional polish | Nothing. Never the reason for another round |
| Question | You are unsure and need the author's answer | Answer it |

An informational note that needs no action (context for later) can appear as a plain line marked FYI, outside the counts.

### Must fix

A finding is must fix when you confirmed it in the code (see [review-procedure.md](review-procedure.md), step 5) and it does any of these.

- Gives a wrong output or return value under an input that can really reach it.
- Crashes or throws an unhandled error.
- Has a race or a check-then-act gap between reading and writing.
- Corrupts or loses data or state.
- Skips an auth check, a guard, a validation or a safety check.
- Leaks a resource, a process, a secret or private data.
- Breaks a public API or CLI contract, such as a documented flag that is ignored or misparsed, a changed meaning of an argument, or exit code 0 on failure.
- Would fail a test or break production.

Three classes are always must fix once confirmed, whoever raised them and whatever an earlier decision said. Data loss. A broken trust boundary. Spending with no cap.

Code that silently skips, swallows, weakens or fails open past a safety check, a confirmation, a version or upgrade gate or an integrity check is also always must fix. It should block or surface the error instead.

Never downgrade a verified behavioral bug to a lower level out of caution, or because it was found by a pass that usually finds small things. Never downgrade it because the tests could not run where you were. A bug you traced line by line from the source stays must fix.

Where sources disagree. One rubric files "a real bug a caller will hit" under should fix. This file follows the stricter rule, that any confirmed behavioral defect with a reachable trigger is must fix, because a reachable wrong result is exactly what review exists to stop.

### Should fix

- Risky new logic with no test that fails when it breaks.
- Real slowness at the expected load.
- Near copies that must change together.
- A function that mixes unrelated jobs.
- Code that should not exist.
- A refactor that moves complexity without removing any, feature logic in a shared module, a new near-duplicate of a canonical helper, or a silent fallback that hides an unclear invariant. Propose the simpler design. Raise it to must fix only when the change clearly makes the structure worse.
- Poor error handling that does not yet produce a wrong result.
- A pre-existing defect the change touches but did not cause. Label it pre-existing.

### Nit

Style the linter does not enforce, naming, small speed-ups, shorter forms, doc polish. Keep them rare. Leave out anything a formatter or linter already enforces.

### Question

When you cannot tell whether something is intended, ask. Do not assert a bug you could not confirm.

## Confidence

Score every finding from 1 to 10 after you check its evidence.

| Score | Means | Show it |
|---|---|---|
| 9 to 10 | The code itself shows the defect | Normally |
| 7 to 8 | A strong pattern match, very likely right | Normally |
| 5 to 6 | Could be a false positive | With the note "medium confidence, verify this is really an issue" |
| 3 to 4 | Suspicious but may be fine | Not in the main report. An appendix at most |
| 1 to 2 | Speculation | Only for a suspected release-blocking disaster (wide data loss, total outage), marked must fix and explicitly speculative |

If you cannot quote the line that motivates a finding, it is unverified. Its confidence is 4 or 5, never 7 or more. A must-fix finding needs confidence of 7 or more. Below that, it drops to a question or to the appendix. The same scale is used for plan review in [../write-plan/review-eng-findings-and-decisions.md](../write-plan/review-eng-findings-and-decisions.md).

If the user later confirms that a finding you scored under 7 was real, record the corrected pattern as a lesson, so the next review scores it right.

## The blocker gate, done by hand

Before you call anything must fix, fill this record for it. Any blank field means it is not must fix yet.

```text
path:line        src/billing/close.py:44
also at          src/billing/jobs.py:18 (caller), db/migrate/0042.py:7
quote            day = datetime.utcnow().date()
trigger          an order at 00:30 Berlin time (23:30 UTC the day before)
trace            close_day() runs at midnight local, takes the UTC date,
                 selects orders by that date, misses the late order
guards checked   yes, no caller converts the zone, no test covers it
confidence       9
```

Re-read every cited line on disk just before the report goes out. Drop any record whose premise failed. The full pass, with the false-positive catalog and the confirmed, rejected or unresolved verdicts, is in [finding-validation.md](finding-validation.md). Must fix is also the default floor that decides which findings earn another fix round, see [review-loop-budget.md](review-loop-budget.md).

## What never becomes a blocker

| False blocker | Reject it | Unless |
|---|---|---|
| What if a future caller passes a bad shape | Speculation | A caller in the repo passes that shape today. Cite its `path:line` |
| Rename this, add a comment for this threshold | Style or naming | Never. Always a nit or nothing |
| Possible null on `user.id` | A guard or type in scope already narrows it | A live caller or unchecked input really reaches the null |
| Blocking a configured tool or endpoint the code is allowed to use | An invented restriction | A concrete credential leak, public exposure, data loss, skipped opt-out or outage |
| Two findings for one bug from two passes | A duplicate root cause | Never. Merge them |

## Do not flag at all

Zero findings is a valid, complete result. Flag only what a senior engineer on this team would change.

- Anything a linter or formatter enforces.
- "Add a comment explaining why this constant" (thresholds change and comments rot).
- Redundancy that is harmless and helps reading.
- "This assertion could be tighter" when it already covers the behavior.
- Consistency-only changes, or "I would have written it differently".
- "The regex misses X" when the input is constrained and X never occurs.
- "This test exercises several guards at once." Tests need not isolate every guard.
- Harmless no-ops.
- Anything already fixed elsewhere in the same diff.
- "Consider adding error handling" on a call whose errors the caller or the framework already handles (middleware, an error boundary, a top-level catch).
- "Function too long" for an exhaustive switch, a config object, a test table or generated code.
- A possible null when a guard in scope narrows it.
- A query in a loop over a small fixed set, or on a path already batched.
- Hard-coded values in tests, fixtures, examples or docs.
- Non-cryptographic randomness for jitter, sampling or animation. Security-sensitive randomness is still flagged.

## One finding per root cause

1. Collapse findings from every pass and reviewer that share the same mechanism, overlap in the same lines, or are a cause and its symptom.
2. Keep the main `path:line`, add the others inline, such as `(also: api/orders.ts:18)`, and note who found it, such as `confirmed by core and security`.
3. Rate it by its worst instance.
4. Keep a pre-existing defect apart from a regression this change introduced. Say which it is.

## Report shapes

Pick one. Default to the full shape. Use the terse shape when the user asks for it or when the output is PR comments. Use the plain-language shape when the reader is new to the code or asked for explanations. If the user gives their own format or severity split, use theirs, and still prove every finding.

### Full shape

```text
What this change does. Two sentences.
Scope. Branch feat/x against main at 3f2a1c9, full diff read (14 files).

Must fix
1. path:line. What goes wrong, with its trigger. The fix.
Should fix
2. path:line. ...
Nits
3. path:line. ...
Questions
4. path:line. ...

Gate edits. none detected (6 listed, 2 read)
Verdict. Ship, or fix 1 and 2 first.
Checked. What you read and ran. Not checked. What and why.
```

- One or two lines per finding, numbered across all groups so the user can say "fix 1 and 3". Skip empty groups.
- A security finding or a design disagreement may take a short paragraph. Everything else stays terse.
- Add confidence when it is below 9, like `(confidence 6/10)`.
- When lean findings exist, add a line such as `Lean. About 40 lines could go.`
- Keep fixed, skipped and optional items in their own short lists, apart from unresolved defects. Count only unresolved defects in the headline.
- The gate edits line follows the shapes in [test-gate-integrity.md](test-gate-integrity.md).
- When there was a plan or spec, add the scope check line from [spec-and-plan-conformance.md](spec-and-plan-conformance.md).
- Nothing found means the summary, "No issues found", and one line on what you checked. A review limited to blockers says "No blocking issues found".
- If any required part did not finish, the headline says the review is incomplete, even with zero findings.

### Headline with counts

For a review that will be compared across runs, open with one count line.

```text
Pre-landing review. 3 issues (1 must fix, 2 should fix). Incomplete, the security reviewer timed out.
[MUST FIX] (confidence 9/10) src/auth/session.ts:88. Token compared with ==, timing leak. Use crypto.timingSafeEqual.
```

### Plain-language shape

For each finding give four parts, each one or two short sentences. Explain each technical term the first time.

```text
2. Orders land on the wrong day (billing/close_day.py:40-52)
   What this is. At midnight this job closes the day and bills that day's orders.
   Problem. It takes today from the server clock, which runs in UTC. An order
   placed at 00:30 in Berlin is billed on the day before.
   Fix. Compute the day once in the shop's time zone,
   datetime.now(ZoneInfo("Europe/Berlin")).date(). One line, nothing else changes.
   If we skip it. Late orders show the wrong date and accounting fixes them by hand.
```

Open with "What this change does" in two or three sentences, and end with the verdict and a "Not checked" line when something mattered and you could not check it.

### Terse shape

One line per finding. Location, problem, fix.

```text
L42: bug: user can be null after .find(). Add a guard before .email.
src/api.ts:L23: risk: no retry on 429. Wrap the call in withBackoff(3).
L88-140: nit: 50-line function does 4 jobs. Extract validate, normalize, persist.
L107: q: why drop the cache here? The next request will miss.
```

- Prefixes, when severities are mixed. `bug` is broken behavior. `risk` works but is fragile (a race, a missing check, a swallowed error). `nit` is optional. `q` is a real question.
- Drop the throat-clearing. No "I noticed that", "it seems like", "you might want to consider", "just a suggestion". Use `nit` instead of apologizing for it.
- No per-comment praise. If there is something to say about the change as a whole, say it once at the top.
- Do not restate what the line does. The author can read the diff.
- No hedging words such as perhaps, maybe, I think. If unsure, use `q`.
- Keep exact line numbers, exact symbol names in backticks, a concrete fix (not "consider refactoring"), and the why when the fix does not make it obvious.
- Drop the terse shape for a security finding that needs a full explanation and a reference, for an architectural disagreement that needs its reasoning, and for an author new to the code who needs the why. Write a normal paragraph for that one item, then go back to terse.

The general rules for very short registers are in [../handoff/terse-registers.md](../handoff/terse-registers.md).

### Reviewer report shape

A reviewer working for someone else (a subagent, a teammate) returns this, so the requester can act on it. See [requesting-review.md](requesting-review.md).

```text
Strengths
- Specific things done well, with file references.

Issues
Critical (must fix)
1. file:line. What is wrong. Why it matters. How to fix it.
Important (should fix)
Minor (nice to have)

Declined to judge
- Behaviors set aside as outside the spec, one line each with the reason.

Recommendations
- Process or design improvements beyond single findings.

Assessment
Ready to merge? Yes, No, or With fixes.
Reasoning. One or two sentences.
```

Where sources disagree on praise. One asks reviewers to open with strengths, another forbids praise. This file keeps a short, specific strengths list only in a reviewer's report to a requester, where accurate praise shows what not to change. In a review shown to the user, skip praise.

## The verdict

- `Ship`, or `fix 1 and 3 first`. In PR terms, approve or request changes. In reviewer terms, ready to merge yes, no or with fixes.
- Any unresolved must-fix finding means not ready.
- Approve a change that clearly improves the health of the code even if it is not perfect. Do not block because it is not how you would have written it.
- The verdict covers the code you read. It does not approve setup work, deploys or plan items nobody could verify.

## Honest review

- Do not rubber-stamp. "Looks good" with no evidence of reading helps nobody.
- Do not soften a real bug into "a minor concern". Name it and say what breaks.
- Put a number on it where you can, such as "adds one query per item, about 50 ms each on a 100-item list".
- Lead with what matters. One structural problem and ten nits means the structural problem is the review.
- Push back on an approach with clear problems and offer an alternative.
- Comment on the code, not the person.
- If the author has full context and still disagrees after your evidence, defer to them on judgement calls, but never on a confirmed must-fix defect. Escalate that to the owner.

### Settling disagreements

1. Technical facts and data beat opinion.
2. The style guide is the authority on style.
3. Design is judged on engineering principles, not preference.
4. Consistency with the codebase is fine as long as it does not make the code worse.

How to receive feedback on your own work is in [receiving-review.md](receiving-review.md).

## Fix first, or ask

When the user asked you to fix as well as review, sort every finding.

| Fix at once | Ask first |
|---|---|
| Mechanical, local and low risk, with one obvious fix (a typo in a message, an unused import, a missing await the tests cover) | Any must-fix finding that changes behavior, an API, a migration or stored data |
| Low-severity findings with no behavior change | Any finding that needs a new test written |
| | Any gate finding (a weakened test or check). Always ask, however mechanical the revert looks |
| | Optional extractions and advisory refactors |
| | Deleting code whose callers you are not sure of |
| | Anything that conflicts with a decision the user already made |

Must-fix findings lean toward asking. Low-severity findings lean toward fixing at once.

1. Apply each fix-at-once item and log it in one line, such as `[auto-fixed] src/a.ts:12. Unused import of lodash. Removed it.`
2. Put every ask item in one batch. Number each with its severity, the problem and the fix you recommend. Offer "fix as recommended" or "skip". Give an overall recommendation. With three items or fewer, separate questions are fine. Gate findings get their own question with four choices, see [test-gate-integrity.md](test-gate-integrity.md).
3. For an approved bug fix, write the regression test first and prove it fails on the current code. Then fix. Then run the new test, the original probe and the nearby happy path. Log it as `[fixed + test] path:line. Problem. Fix, with the test at test/path`. If you cannot run that proof, say the fix is unverified.
4. Put a new test where the project's convention says, such as a `spec/` file for RSpec, `__tests__/` or a `.test.` file for Jest and Vitest, a `test_` prefix for pytest, a `_test.go` suffix for Go. If the file exists, add to it.
5. Record every decision, fixed, skipped or left open. Do not ask again about a decision already made in this review unless the proposal, the behavior or the risk changed.
6. Before deleting code that looks dead, list it and ask, unless you confirmed it has no callers.

```text
Dead code found
- formatLegacyDate() in src/utils/date.ts, replaced by formatDate()
- LEGACY_API_URL in src/config.ts, no remaining references
Remove these?
```

Headless default. With no one to ask, apply only the fix-at-once items the user's request covered, leave every ask item open in the report, and say so. Without a request to fix, change nothing.

## Follow-up items

"I will clean it up later" rarely happens. Fix it now, or file it with an owner.

- Use the project's issue tracker when it has one. Otherwise use a `TODOS.md` at the repo root if the project keeps one. Do not create a tracker the project does not use. List the item in the report instead.
- A `TODOS.md` is grouped by component, with items sorted by priority inside each group and a `Completed` section at the end.

```markdown
### Short title

What. One line describing the work.
Why. The concrete problem it solves or the value it unlocks.
Context. Enough that someone picking it up in three months knows the motivation,
the current state and where to start.
Effort. S, M, L or XL
Priority. P0 to P4
Depends on. Prerequisites, or none
```

| Priority | Means |
|---|---|
| P0 | Blocking, must be done before the next release |
| P1 | Critical, should be done this cycle |
| P2 | Important, once P0 and P1 are clear |
| P3 | Nice to have, revisit after real usage |
| P4 | Someday, no urgency |

A finished item moves to the Completed section unchanged, with a line saying the version and date it shipped. A plan item deferred at ship time becomes a P1 item that names the plan file it came from, see [spec-and-plan-conformance.md](spec-and-plan-conformance.md).

## Red flags

- A long list that buries the one real issue.
- "This might be a problem somewhere" with no trigger.
- A must-fix finding with no `path:line` or no quote.
- The same bug reported twice from two passes.
- A verdict of ship with an open must-fix item.
- Every comment unlabeled, so the author cannot tell required from optional.

## Related

- [review-procedure.md](review-procedure.md) shares "confirm a finding". The steps that produce what this file rates.
- [finding-validation.md](finding-validation.md) shares "false positive". The validation pass every finding goes through before it is rated and reported.
- [review-loop-budget.md](review-loop-budget.md) shares "blocker". The severity floor and how many fix rounds a review gets.
- [merging-reviewer-findings.md](merging-reviewer-findings.md) shares "deduplicate findings". Merging findings from several reviewer seats.
- [test-gate-integrity.md](test-gate-integrity.md) shares "blocker". Gate findings and the gate edits line.
- [requesting-review.md](requesting-review.md) shares "review report". The reviewer report shape from the requester's side.
- [receiving-review.md](receiving-review.md) shares "should fix". Acting on a report you received.
- [../write-plan/review-eng-findings-and-decisions.md](../write-plan/review-eng-findings-and-decisions.md) shares "confidence score". The same scale applied to a plan.
- [../split-work/unit-review-and-fix-loop.md](../split-work/unit-review-and-fix-loop.md) shares "severity". Severity and a capped fix loop for each unit of split work.
- [../handoff/terse-registers.md](../handoff/terse-registers.md) shares "terse". Short output that still keeps what matters.
