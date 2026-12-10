# Engineering plan review: findings, confidence and decisions

How an engineering review scores each finding for severity and confidence, proves it before reporting it, and turns it into one decision at a time with a comparison grid, an outside challenge and a final approval check.

Keywords: review findings, confidence score, severity, critical, informational, false positive, verify before reporting, quote the line, decision ledger, comparison grid, independent choices, one question at a time, outside voice, second opinion, todo entries, approval readiness, 리뷰 결과, 신뢰도 점수, 심각도, 오탐, 근거 인용, 결정 기록, 선택지 비교표, 외부 리뷰, 승인 확인

## What this file adds

The decision procedure, question format, outside voice, TODO entries and approval readiness are shared with the strategy review and written out in [review-ceo-decisions-and-approval.md](review-ceo-decisions-and-approval.md) and [review-ceo-outputs-and-report.md](review-ceo-outputs-and-report.md). Follow those. This file holds what the engineering review adds or does differently. Confidence calibration, the check before a finding is reported, the stricter way of splitting choices, and the engineering twists on the closing steps.

## Every finding has a severity and a confidence

Severity is one of two values. `CRITICAL` blocks shipping. `INFORMATIONAL` is lower severity and still gets acted on.

Confidence runs from 1 to 10.

| Score | Meaning | How to show it |
|---|---|---|
| 9 to 10 | Checked by reading the specific code. A concrete defect is shown | Normally |
| 7 to 8 | A strong pattern match, very likely right | Normally |
| 5 to 6 | Moderate, could be a false positive | With the caveat "medium confidence, verify this is really an issue" |
| 3 to 4 | Weak, suspicious but may be fine | Not in the main report. Appendix only |
| 1 to 2 | Speculation | Only for a suspected release-blocking catastrophe (widespread data loss, a total outage, a system-wide failure), as critical and marked speculative |

The format of a finding line.

```text
[CRITICAL] (confidence: 9/10) app/models/user.rb:42 SQL injection through string interpolation in the where clause
[INFORMATIONAL] (confidence: 5/10) app/controllers/api/v1/users_controller.rb:18 Possible N+1 query, verify with production logs
```

In a plan review, the file and line may point into the plan. Quote the plan requirement that motivates the finding, and check it against the interfaces that exist.

## Prove it before you report it

1. **Quote the line that motivates the finding.** File, line and the exact text. If the finding says a field does not exist on a model, quote the class where it would live. If it says a dictionary lookup can return nothing, quote where the dictionary is built. If it claims a race between A and B, quote both.
2. **No quote means unverified.** Force the confidence to 4 or 5. Use 4 to keep it out of the main report, 5 to show it with the caveat. Never give an unquoted finding 7 or more.

**Generated symbols.** When a framework creates the symbol (a Django `Meta` class, Rails `has_many` or `scope`, SQLAlchemy `relationship` or `Column`, TypeORM decorators, Sequelize `init` or `belongsTo`, a Prisma generated client, a migration), quote the construct that creates it, such as the decorator, the migration or the schema file. The proof is that you read the source that makes the symbol, not that a search for its name came back empty.

| Common false positive | Why quoting catches it |
|---|---|
| "This field does not exist on the model" | Quoting the class body or its meta block makes the field's presence or absence obvious |
| "This lookup might return nothing" | Quoting the initialization often shows a default, such as a form's cleaned data starting as an empty mapping |
| "Saving might drop fields" | Quoting the ORM signature or model definition settles it |
| "The update list might miss X" | Quoting the field set shows whether X exists at all |

If the owner confirms that a finding you scored under 7 was real, record the corrected pattern as a lesson for later sessions.

## Two facts for every choice

Before drafting any option, record two things separately.

- **Plan baseline.** The last approved value, its exact scope and the answer that approved it. If nothing was approved, the original proposal.
- **Runtime evidence.** What the existing code or a probe actually shows. Unverified behavior is unknown.

An approval does not prove what is deployed, and observed behavior does not grant approval. Drafts, recommendations and a reviewer's agreement grant neither. A factual correction that changes no behavior is recorded with its evidence and needs no question.

## Split choices finely

List every current value and proposed change first. Behavior, approach, guarantee or bound, including response timing, resources, lifetimes and the method or depth of any optional verification. Give every bound a measure and a unit.

- If the owner could accept one change while another stays as it is or undecided, they are separate choices, even inside one finding, one function or one patch.
- Keep one behavior together with the code, tests and docs it needs.
- Different mechanisms for one fixed behavior belong in one question. Independently selectable outcomes do not.
- Optional depths of one verification form one choice. Instrumentation, follow-ups, guarantees and policies each need their own choice, and their tests wait for approval.
- A reopened choice keeps its ID and gets the next question number.

Use stable IDs for rows (R1, R2) and running numbers for questions (D1, D2), so a reopened row keeps its history.

## The comparison grid

For each question, build a grid with a row for every selectable behavior, approach, guarantee or bound. Show the current value, each option's value and work, and any approval it cites. Include shared, fixed and pending rows. Then check every column three ways.

1. **Vary only this choice.** Each column repeats every other approved value unchanged and leaves every other pending choice pending. A value all options share still needs approval if it is new.
2. **Required work is common work.** The implementation and proof that an approved contract needs appear in every column, citing that approval, never as a new approval row. Never cut an established contract or its required proof.
3. **Investigate and defer are bounded.** Such an option names what it will look into, how far, and what stays unchanged or pending. It approves no implementation, not even a conditional fix.

Then compare each option's label and description with its grid column. They must make the same commitments with the same conditions. Fix contradictions before saving. If you find another independent choice, split it out and rebuild the grid.

A worked example. Jitter on retries and a cap on retry delay can be chosen separately. A menu of "both, cap only, neither" bundles them and hides "jitter only". Ask about jitter first.

```text
Choice          | Current               | A                     | B
R1 jitter       | unspecified, pending  | on                    | off
R2 delay cap    | unspecified, pending  | unspecified, pending  | unspecified, pending
```

After the jitter answer, carry its value unchanged into both columns of the cap question.

## The ledger record

Save each pending choice before asking, then read the whole saved record back and compare it field by field with what you are about to send. A search hit, a chat summary or "the edit succeeded" is not a read-back.

```markdown
### R1: <one independently selectable choice>
Finding: <number, severity, confidence, file:line, reviewer>
Plan baseline: <last approved value, scope and answer reference, or the original proposal>
Runtime evidence: <observed value and its source, or unknown>
Comparison grid: <the complete grid>
Question D2:
<the full question, with its recommendation>
Header: <short header>
Options:
A) <exact label>
<full description>
B) <exact label>
<full description>

State: <pending or approved>
Actual answer: <unanswered, or the option and answer reference>
Accepted scope: <exact approved work, or none>
History: <earlier values, questions, answers and why it was reopened>
```

When anything in the payload changes, even a shortened label, rebuild the grid, replace the whole record and read it back again. Keep one State, one Actual answer and one Accepted scope outside History, and move older ones into History.

Ask exactly the saved text, one choice per question, then stop until the answer arrives. Do not apply a remedy, start the next section or leave plan mode meanwhile. An obvious fix still waits for an answer unless an exact earlier approval covers it. A question that went out without a visible result may have been seen, so wait rather than resend.

After the answer, read the chosen label, description and grid column together. If they conflict or bundle independent choices, keep the actual answer, explain the conflict and ask again with a corrected question. Update State, Actual answer and Accepted scope in one edit, amend only the approved work, and read the block back.

Each option in an engineering question states effort for a human team and for an agent, its risk and its maintenance cost, and ties the recommendation to an engineering preference. Keep the header and every label to a few words, under five when the host sets no limit, and put the detail in the descriptions. Offer two or three options, with do nothing when it is reasonable.

## The outside challenge, engineering specifics

Run the independent second opinion described in [review-ceo-outputs-and-report.md](review-ceo-outputs-and-report.md) after all four sections. Engineering adds these points.

- Give the reviewer the current working plan, the target evidence and the actual decisions so far, saved or not. Read any earlier strategy scope document for its decisions and vision, never a stale copy.
- Pick exactly one outcome and finish it. Disabled by the owner, so record disabled and move on with no prompt and no replacement. Ready, so run it. Not installed or wrong environment, so report why and use the in-tool fallback. Run failed or output invalid, so keep the output and the reason, stop it cleanly, then use the fallback. Completed, so show the full output and decide its findings. Fallback also unavailable, so record unavailable coverage and continue, with no clean credit.
- The in-tool fallback is a fresh read-only reviewer started in the background with the same prompt and a five-minute timer. Accept only a complete final report that arrives before the timer, from the reviewer you started. A late, partial or in-progress result gets no credit for critique, agreement or coverage. Stop both the reviewer and the timer either way, and record whether stopping worked.
- Treat a refusal, empty or malformed output, a missing recommendation or verdict line, a timeout or a tool failure as unavailable. The most severe outside findings block just like your own.
- Every outside finding goes through the same decision procedure. Agreement between reviewers is evidence, not approval.

## TODO entries, engineering version

Review every potential TODO. Reuse an earlier disposition when one exists, otherwise ask about each one on its own, never in a batch. Each records what, why, pros, cons (cost, complexity, risk), context (motivation, current state, where to start in three months) and what it depends on or is blocked by. The options differ from the strategy review in one way.

```text
A) Add to the TODO file
B) Skip, not valuable enough
C) Build it now in this change instead of deferring
```

Option C adds accepted implementation scope to the plan. It still does not let the review edit product code.

## Approval readiness

Before the outputs, check every accepted remedy in the ledger against its own answer, an exact earlier approval or an authorized automatic decision. Setup, mode, approach and navigation answers do not count. Carry an exact approved regression contract forward; otherwise its behavior and assertions need one dedicated decision. A deferral stays unresolved. When every row passes, write `Approval readiness: PASS` at the end of the ledger with the IDs and answer references checked. Any later substantive change cancels it. Navigation does not.

## Unresolved decisions

List every unanswered or interrupted choice under "Unresolved decisions that may bite you later", with its ID and what answer is missing. Never default one silently. Count each once, and count only this review. Earlier reviews are added separately in the report.

## Headless runs

The source marks a review blocked when nobody can answer. This library prefers a useful review, with limits, as set out in [review-ceo-decisions-and-approval.md](review-ceo-decisions-and-approval.md). Decide routine, reversible choices by the recommended option and log each as a ruling. Leave any choice that adds a restriction, cuts scope, changes a public contract or cannot be undone as pending, and list it under unresolved decisions. Never answer the final gate yourself, and state the readings you chose in the report.

## Related

- [review-ceo-decisions-and-approval.md](review-ceo-decisions-and-approval.md), decision ledger. The shared four-step procedure and question format.
- [review-ceo-outputs-and-report.md](review-ceo-outputs-and-report.md), outside voice. The shared second-opinion prompt and closing order.
- [review-ceo-autoplan-gate.md](review-ceo-autoplan-gate.md), approval gate. How automatic decisions are logged and approved together.
- [review-eng-scope-challenge.md](review-eng-scope-challenge.md), scope findings. Where the first findings come from.
- [review-eng-outputs-and-report.md](review-eng-outputs-and-report.md), unresolved decisions. Where open choices end up in the report.
- [../code-review.md](../code-review.md), confidence score. Scoring findings in a code review the same way.
- [../root-cause.md](../root-cause.md), evidence. Proving a cause by quoting what you read.
- [../handoff.md](../handoff.md), decision log. Carrying decisions across sessions.
- [../brainstorm/second-opinion.md](../brainstorm/second-opinion.md), second opinion. Getting an independent cold read and deciding on it together.
- [../retro/learnings-store.md](../retro/learnings-store.md), confidence. Recording a corrected pattern as a lesson.
