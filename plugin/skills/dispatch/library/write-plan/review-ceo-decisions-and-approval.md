# CEO review: decision ledger, questions and approval

How a plan review records every pending choice, asks about it one at a time, applies only what was approved, and proves approval before writing the final outputs.

Keywords: decision ledger, decision log, approval, sign-off, one question at a time, recommendation, options, pros and cons, completeness score, pending decision, reopen decision, storage policy, not persisted, approval readiness, analyze resolve apply, 의사결정 기록, 결정 로그, 승인, 질문 하나씩, 추천안, 선택지 비교, 장단점, 보류 결정, 승인 확인

## Why a ledger

A review produces many proposals. Without a record, proposals drift into the plan as if approved, answered questions get asked twice, and late findings quietly override earlier answers. Keep one decision ledger from the first scope step through the review loop and the outside reviewer to the end.

| ID and owner | Contract and evidence | Current | Proposed | Status | Exact approval and scope |
|---|---|---|---|---|---|
| A1, approach (premise step) | Plan section 2; `src/export/index.ts:12` streams rows | Approach A, buffer in memory | B, stream to file | approved | Owner reply 2, "go with B", covers export path only |
| S3, error map (section 2) | No rescue for malformed CSV row | None | Skip row, count it, show count | unresolved | |

- Name the owner of each row (the section or step it came from).
- Cite evidence, conventions and tests, and mark unknowns as unknown.
- Current holds approved values. Proposed holds alternatives.
- Status is one of unresolved, approved, reopened, deferred or declined.
- The last column quotes the actual instruction or answer and the exact scope it covers.

Observations never approve changes. A recommendation is not an approval.

## Two kinds of question

Choose the route first.

- **Housekeeping question.** Mode, setup, navigation, approving a document, promoting a document. Use its own menu, wait, record the answer and move on. It approves no plan change and needs no ledger row or comparison grid. If the answer asks for a plan change, handle that change as a plan decision before resuming.
- **Plan decision.** Widening review depth, adding or cutting scope, choosing an approach, TODOs, spec changes, and findings from the review or an outside reviewer. Follow the four steps below. Section findings use this route even when the section prescribes a menu.

## The four-step decision procedure

### 1. Check sources and earlier answers

Compare the plan, the source code and the answers so far. Correct false facts, flag conflicts and keep unknowns as unknown. Reuse exact earlier approvals. Reopen an answer only for a contradiction, a changed assumption or a new instruction from the owner, never for speculation and never because a reviewer agreed with you. If no new answer is needed, cite the settled answer and return.

### 2. Record the pending choice

Give each independent change its own row, and explain any coupling that forces two changes together. Record owner, behavior, limits, test method and coverage in the current and proposed columns, with the source file or message and line where you have it.

| Test choice | How to treat it |
|---|---|
| A code change and the regression tests it needs | Keep them together and carry both forward once approved |
| An approved change whose test method or coverage is still open | Decide it once. Every option must keep the required behavior and the approved tests. |
| Tests for behavior that already exists | Offer them as separate, independently selectable additions. Tests for behavior not yet decided stay pending. |

Write the pending rows before any comparison. Never write an approval or a task in advance.

### 3. Compare the options and save the comparison

Without a prescribed menu, offer two or three options, three for a non-trivial plan, and include "do nothing" when that is reasonable. Each option gets the following.

- A one or two sentence summary.
- Effort as exactly one of S, M, L or XL. An option with no implementation work is S with "zero implementation work" stated, never effort zero.
- Risk as exactly one of low, medium or high.
- What it reuses and how much it verifies.
- At least two pros and one con.

Weigh the size of the diff and the long-term architecture equally, and explain both in the recommendation.

Lay out every commitment the options make side by side, showing shared, unchanged and pending values.

```text
Commitment              | Source or pending | Current | A        | B          | C
Malformed row handling  | pending S3        | crash   | skip+log | skip+count | reject file
User-visible message    | pending S3        | 500     | none     | count shown| error shown
Regression test         | required          | none    | yes      | yes        | yes
```

Choose how to score.

- **Same work, different coverage.** Score each option's coverage. 10 means all edge cases, 7 the happy path, 3 a shortcut.
- **Different kinds of work** (mode choices, add or defer or skip, defer or keep). Write "Options differ in kind, not coverage, so no completeness score." Skipping the score does not skip the approval.

**Check before saving.** Exactly one ledger row has this ID, with owner, current, proposed, status and approval fields filled. Effort and risk are single listed values. Exactly one option is marked recommended.

**Save and read back.** Save the current plan, the pending rows and the full question text (comparison grid, question, every option label and description) where the plan lives. Then read the saved text back and check the IDs, fields and citations against what you meant to ask. If writing is not allowed, show the complete text in chat labeled not persisted. A failed save stops the review.

### 4. Ask, record and amend

Ask exactly the text you saved, one ledger row per question. Then stop and wait for the actual answer, even when there is only one option. Only a standing automatic-decision rule may answer in place of the owner, and its authority is recorded.

After the answer, write the answer reference and scope in the approval column, update the status, and amend only the work that answer authorized. Save the amended plan before taking the next row. If every option is declined, continue only if a viable current approach remains. Otherwise leave the row unresolved and stop for direction. Record findings even after they are resolved. Say "No issues, moving on" only when there were none.

## How a review question reads

- One decision per question. Use the ledger's boundaries, not topic labels.
- Describe the concrete problem with file and line references.
- Explain it so a smart ten-year-old could follow, then say what is at stake.
- Recommend one option with "Recommendation: B, because ..." and tie the reason to one engineering preference.
- The recommended option must be a complete remedy for this issue, including rescue behavior, verification and how failure becomes visible. Leave unrelated work out and ask about independent findings and new TODOs separately.
- An option that narrows requested scope, drops a data source or adds an unrequested restriction states what it costs in results or coverage, and is never recommended unless a concrete named harm sits right beside it.
- Number questions D1, D2 and so on, label options A, B, C, and cite the stable ledger ID separately so reopened decisions keep their history.
- An obvious fix still needs approval when no accepted choice covers it.
- Mark severity in findings as critical gap, warning or ok so they scan quickly.

The general style of a good question, and how to ask fewer of them, is in [review-ceo-question-tuning.md](review-ceo-question-tuning.md).

## Analyze, resolve, apply

At the end of each review section, run these three steps before moving on. Continue the same ledger, naming the section as owner. Review only.

**Analyze.** Check the plan, the source and the actual approvals. Correct false claims and the test or runbook text that depends on them, without changing approved behavior. Keep contracts and mitigations even if later text drops them. Flag approval conflicts. Code you could not read proves neither failure nor safety, so record unknown risks with an owner and the verification they need.

**Resolve.** For each finding, take the first path that applies.

1. The section needs a new choice, or new evidence justifies reopening an earlier answer. Run the four-step procedure, then come back to apply. Resolve critical risks now.
2. An exact earlier answer covers it. Cite it and apply.
3. It is a non-blocking choice that belongs to a later section. Point to its pending row and owner and leave it undecided here.

Keep independent safety fixes and throughput improvements in separate rows. No path reopens the mode.

**Apply.** Check the saved plan against each answer's exact scope. Keep existing content, approved behavior, required implementation, tests and success and failure contracts. Leave unapproved remedies and extra verification pending, out of tasks and out of diagrams. If the plan already matches, do not save again. Correct any mismatch, and if a correction itself needs approval, run the procedure first.

Do not write a section's conclusions or tasks before reviewing it. Do not draft the remaining sections and then walk through a fixed question list. A finding is a proposal until it is decided. An approach chosen earlier does not authorize unrelated choices, and an approval is not proof that anything was built or verified.

## Never weaken a requirement

Compare the proposed implementation with every stated invariant and acceptance criterion. Report gaps and propose remedies, including mechanisms the plan left out in hold mode. Never weaken a guarantee, accept a violation of it, or change a test to expect the violation. Low frequency, bounded impact or a line of documentation do not meet a stricter requirement. Changing a requirement needs explicit authority. Until then, keep both the proposal and the original gap open. Carry approvals into findings, tasks and the report. A routine automatic decision can never override the owner's constraints or non-goals.

## Storage and honest outcomes

Decide where things are written before writing anything, and honor any limit the owner or host puts on writing and cleanup. Use one working plan. In order of preference, the output file the owner asked for, else the plan under review, else the host's active plan. Create missing files whole, edit existing ones in place, and keep all current content, ledger rows and comparisons.

Never claim a save, a read-back or a log entry that did not happen. When writing is forbidden, keep analyzing and deciding, and present complete artifacts labeled not persisted. At the end, an unsaved plan or report means completion is blocked. No completion log, no exit and no handoff to the next step.

| Write | If it fails |
|---|---|
| Plan and report, scope summary, approved TODOs and tasks | Stop and give the cause. Chat cannot replace a failed save. |
| Metrics from the scope-document review loop | Stop and give the cause. An unavailable reviewer does not waive this write. |
| Review, decision and question history | Report the cause and the unsaved fields, and continue. The plan's own ledger is still required. |

Keep paths apart. Scope summaries, task lists, metrics and logs each have their own location. Never put one in the other's folder.

## Approval readiness

Before writing the final outputs, check the ledger row by row.

1. For each approved remedy, cite its actual answer, exact earlier approval, or authorized automatic decision. Setup, mode and navigation answers are not remedy approvals. An approach approves only its explicit commitments and the tests they directly need.
2. Confirm the plan applies only that answer's scope. Independent remedies and extra verification need their own rows and answers.
3. Keep declined, deferred and unanswered changes out of accepted work. An approved deferral of delivery scope is settled. Deferring a needed policy or remedy decision leaves it unresolved, and it goes in the final report.

If a draft change lacks approval, mark it pending and run the procedure, then check again. When every row passes, write "Approval readiness: PASS" at the end of the ledger with the row IDs checked and their answer references, and save. Any later substantive change cancels this result. Navigation alone does not.

## Headless runs

With nobody to answer, a question cannot block forever, and an answer cannot be invented. Two sources differ. One marks the review blocked when asking is impossible, the other decides by fixed principles and surfaces close calls at a final gate. We follow the second because it keeps the review useful, with three limits. Decide by the principles in [review-ceo-autoplan-pipeline.md](review-ceo-autoplan-pipeline.md) and log each decision in an audit trail. Never apply a change that goes against a direction the owner stated; keep their direction and list the challenge. Never approve the final gate yourself. State the chosen readings in the report.

## Related

- [review-ceo-scope-modes.md](review-ceo-scope-modes.md), scope decisions. The menus for additions, deferrals and mode changes.
- [review-ceo-question-tuning.md](review-ceo-question-tuning.md), questions. How to ask fewer and better questions.
- [review-ceo-autoplan-gate.md](review-ceo-autoplan-gate.md), approval gate. How automatic decisions are logged and approved together.
- [review-ceo-outputs-and-report.md](review-ceo-outputs-and-report.md), approval readiness. The outputs written after the ledger passes.
- [../handoff.md](../handoff.md), decision log. Carrying decisions across sessions.
- [../write-plan.md](../write-plan.md), rulings. The hub's rule that every deviation is a ruling with what, why and cost.
- [../split-work/ledger-preflight-and-resume.md](../split-work/ledger-preflight-and-resume.md), ledger. Rulings and resume state during execution.
- [../brainstorm/question-craft.md](../brainstorm/question-craft.md), one question at a time. Asking with a guess attached.
- [../brainstorm/headless-defaults.md](../brainstorm/headless-defaults.md), headless runs. Defaults when nobody can answer.
