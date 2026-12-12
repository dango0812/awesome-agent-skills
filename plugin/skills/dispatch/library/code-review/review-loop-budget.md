# Review loop budget

How to bound the review and fix rounds on one change with a severity floor, so that only confirmed blockers earn another round, everything below the floor is reported once, and the loop stops when a round turns up nothing new at or above the floor.

Keywords: review loop, fix loop, review rounds, re-review, round cap, severity floor, blocking floor, below the floor, convergence, converged, stop rule, review budget, fix budget, review notes, deferred findings, read-only final review, 리뷰 루프, 수정 루프, 재리뷰, 라운드 제한, 심각도 기준선, 수렴, 중단 조건, 리뷰 예산

## Why a budget

Without a budget, every fix invites another read, every read finds something smaller, and the loop polishes forever. Each round of edits can also bring in a new bug. With too tight a budget, a real blocker ships because the rounds ran out. A severity floor separates the two cases. Blockers get rounds. Everything else gets one honest line in the report.

The budget limits fix rounds and nothing else. The first full review, the validation pass in [finding-validation.md](finding-validation.md), the gate scan and the required checks run in full on every change, small ones included.

## The floor

The default floor is must fix, as [severity-and-reporting.md](severity-and-reporting.md) defines it. A confirmed behavioral defect with a reachable trigger, a test that would fail, a production break, data or secret loss, a skipped guard or a broken contract. In a reviewer seat's output that is a `CRITICAL` finding that survived validation.

| At or above the floor | Below the floor |
|---|---|
| Confirmed must-fix findings | Should fix, nit, question, advice and FYI lines |
| Data loss, a broken trust boundary and spending with no cap, always | Missing or weak tests, unless an unchanged test now fails because of the diff, which is a test that would fail and so sits above |
| A fix that broke something, found in a later round | Unresolved findings, which are handled as gates, see below |

If the owner or the project's review policy sets a different floor, such as "fix every should-fix item too" or "only security blockers", use theirs and state it in the report. If their floor would leave data loss, a broken trust boundary or uncapped spend below it, do not quietly fix or drop that finding. Put it at the top of the report as a question.

### Classes that sit below the floor

Some findings sound alarming in a diff yet fail the floor test, because nothing a real user or caller does inside the intended use ends in a wrong result.

| Class | Typical examples | Why it stays below |
|---|---|---|
| Code nothing runs | A function no one calls, a value stored but never read, a comment describing a step the code skips | No path reaches it, so it cannot misbehave. Removing it or hooking it up is a separate change |
| Extra work that still finishes | A check done twice, a call repeated on every run, a rejection that could happen sooner | The result is right and nothing is lost. The price is one more run of bounded size |
| Refusing too much | Cached state that blocks a few more cases than it needs to | The worst outcome is a retry. A wrong result never gets through |
| Gaps between the project's own files | A missing cross-check between two files that only the project's own tooling writes | Nobody outside the project can write into that gap |
| How the tool prints its own output | Stray spaces or awkward wording in a line the tool shows | No later step reads that line to make a decision |
| Test gaps | An untested branch, a coverage number, a flaky test | Work for [test-review.md](test-review.md), not a defect in the diff |

The exceptions win. If a finding in any of these classes also loses data, opens a trust boundary or lets spending run without a cap, it sits above the floor. A reviewer who thinks a class deserves to move up makes the case inside the finding, by naming an input that reaches a wrong result, and the owner rules on it.

## What happens below the floor

1. Round 1. Every below-floor finding is reported. It is fixed in round 1 only when the user asked for fixes, it sits inside the diff, and the fix-first rules in [severity-and-reporting.md](severity-and-reporting.md) allow it, either as a fix-at-once item (mechanical, local, low risk, no behavior change) or as an ask item the user approved in that same batch.
2. After round 1. Below-floor findings are reported and never fixed, and they never earn another round. A below-floor finding that shows up again in a later round is the same note, not a new one.
3. In the report, each goes under review notes with its class, or into the follow-up list with an owner, as the follow-up rules in [severity-and-reporting.md](severity-and-reporting.md) describe.

## What a round is

A round is one full read of its range by every lens that ran in round 1, your own read and any reviewer seats, then the merge in [merging-reviewer-findings.md](merging-reviewer-findings.md), then the validation pass, then fixes for confirmed findings at or above the floor.

- Round 1 reads the whole diff against the merge base.
- Later rounds read the range since the last round's head, with that commit hash written literally into every brief. If the base branch was merged in since then, use the merge base again, or the range carries the whole merge.
- Wait for every reader to return or be confirmed stopped before any edit, in every round.
- The last read before you call the review converged covers the whole diff. A range-only read catches mistakes inside a fix but misses faults whose cause sits outside the range. This matches step 8 of [review-procedure.md](review-procedure.md).

## When to start another round

A finding counts as new in a round when its identity, meaning its fingerprint or its root cause, was not seen in an earlier round, when a fix from an earlier round has broken and it came back, or when new evidence moved a below-floor finding above the floor. A finding still open from an earlier round is not new, but it is still open.

| What the last round did | Next |
|---|---|
| Found nothing new at or above the floor and made no edits, on a full read | Stop. Converged |
| Found nothing new at or above the floor and made no edits, on a range read | One read-only full read of the whole diff. If it is clean, converged |
| Fixed one or more findings at or above the floor | Another round over the fix range |
| Round 1 fixed only below-floor findings | One round over the fix range to check those fixes. That round fixes nothing below the floor |
| Found a new finding at or above the floor that needs a decision the user has not made | Stop and ask. Headless, report it open |
| Left a must-fix finding unresolved after validation | Stop for a person. It needs evidence, not another round |
| A finding at or above the floor survived two fix attempts | Stop. Report not converged with that finding named. It usually means the problem is not where the fix looked, see [../root-cause/index.md](../root-cause/index.md) |
| The fixes grew the change past what the request needs | Cut that growth first, then continue |
| Reached the cap | Stop, as below |

## The cap

Allow at most three fixing rounds, the same cap as [review-procedure.md](review-procedure.md). If the third round edited anything, run one read-only full review of the final head with no fixes after it, because an edit nobody read is the riskiest edit in the change. Anything that review finds is reported open.

Sources disagreed on the number. One ship flow allows two rounds plus that read-only final review, and the same project's standalone review allows three. I kept three to match the rest of this folder and adopted the read-only final review.

The cap approves nothing. A blocker still open at the cap is reported open, with its path, severity and problem, and the review is marked not converged.

Count rounds per change, not per session. If the same pull request comes back in a new session, read the earlier record first, such as the review notes in the PR body or the project's review log, and continue the count. If no record exists, start at one and say so.

## Validation inside the loop

- Only confirmed findings at or above the floor earn a round.
- An unresolved must-fix finding is a gate. It stops the loop for whoever can supply the missing evidence. More rounds do not resolve it.
- A rejected finding never earns a round. If a later reader raises it again with no new evidence, it stays rejected with the earlier reason. With new evidence, validate it again.

## The round record

Keep one line per round in the report or the PR body. It makes the count survive a new session and shows the reader why the loop stopped.

```text
Round 1  full   head 3f9c2ab  base 91ac2e0
  new at or above floor: 2 (#1, #2 must fix)  fixed: 2
  notes: 4 (#3 should fix, #4 nit, #5 test gap, #6 unwired helper)
Round 2  range  3f9c2ab..8d1e004
  new at or above floor: 0  edits: 0
Final    full, read only  head 8d1e004
  new at or above floor: 0  converged
```

Close the report with one summary line.

```text
Loop: 2 of 3 rounds, converged. Fixed 2 must-fix. 4 notes listed below the floor.
Loop: 3 of 3 rounds, not converged. Open: #7 must fix, api/orders.ts:88, refund runs twice on retry.
```

## Headless defaults

- No floor stated. Must fix.
- Not asked to fix. Report only, one round, no loop.
- A finding at or above the floor needs a product decision. Leave it open and name it.
- No earlier round record. Start the count at one and say so.

## Common mistakes

- Fixing a nit in round 2 and buying a round 3 with it.
- Counting a note that came back as a new finding.
- Reading the cap as approval.
- Calling a range-only read converged.
- Skipping round 1's full read because the change is small.
- Lowering the floor mid-loop to finish, or raising a nit to must fix to keep going.
- Starting another round for an unresolved finding instead of getting the evidence.

## Related

- [severity-and-reporting.md](severity-and-reporting.md) shares "severity". The levels that define the floor, and the fix-first and follow-up rules.
- [review-procedure.md](review-procedure.md) shares "re-review". The full pass each round repeats and the three-pass cap.
- [finding-validation.md](finding-validation.md) shares "confirmed". The verdicts that decide which findings earn a round.
- [merging-reviewer-findings.md](merging-reviewer-findings.md) shares "fingerprint". The identity rules that decide what counts as new.
- [independent-reviewers.md](independent-reviewers.md) shares "re-review". Briefing seats for a range read.
- [test-gate-integrity.md](test-gate-integrity.md) shares "gate". Gate findings are asked about, never fixed on your own.
- [../split-work/unit-review-and-fix-loop.md](../split-work/unit-review-and-fix-loop.md) shares "round cap". The fix loop for each unit of split work.
