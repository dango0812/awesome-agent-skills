# Engineering plan review: outputs, parallel lanes and the report

How an engineering plan review closes. The required outputs, the parallelization strategy, the completion summary, the review record and its status rules, the readiness view, the next step, and what to do when something fails.

Keywords: review outputs, completion summary, review report, not in scope, what already exists, parallelization strategy, worktree lanes, dependency table, implementation tasks, review status, clean or issues open, readiness dashboard, stale review, next review, recovery, blocked, exit gate, 리뷰 결과물, 완료 요약, 병렬 작업 계획, 작업 레인, 의존성 표, 구현 작업, 리뷰 상태, 차단

## The finish sequence

After the four sections, the outside challenge, the TODO choices and approval readiness (see [review-eng-findings-and-decisions.md](review-eng-findings-and-decisions.md)), finish in this order. These are outputs, not another review round.

1. **Prepare the review body.** Complete the working plan, the implementation tasks and the completion summary. Leave each choice as its ledger record says. Check the QA test plan from the test section and update it only if a later answer changed the tests.
2. **Save and read back.** Save the full body and the report section at the end of the report file, then read the file back. A forbidden save takes the report-back outcome below. A failed save that cannot be repaired takes the blocked outcome, with no logging.
3. **Log the saved review** in the project's review history, using the saved summary values.
4. **Publish.** Show the readiness view, then the saved completion summary.
5. **Choose the next step** with the owner, and wait.
6. **Finish.** Record lessons, run the exit gate, and only then call the review done.

The shared versions of the report layout, the delete-then-append save, freshness rules, lessons and the exit gate are in [review-ceo-outputs-and-report.md](review-ceo-outputs-and-report.md). The sections below give what the engineering review adds.

## Body sections

**Not in scope.** Work that was considered and explicitly deferred, one sentence each on why.

**What already exists.** Existing solutions, linked, and whether the plan reuses or rebuilds each. For accepted shared-code choices, point to their code quality and test decisions and the full rubric evidence. Explain why separation is safer or the code grows, where that applies. Never ask again about a settled remedy.

**Diagrams.** Every non-trivial flow, state machine and pipeline as text diagrams, and the files that need a diagram beside complex model, service or mixin code. See [review-eng-architecture-and-quality.md](review-eng-architecture-and-quality.md).

**Failure modes.** For each new diagrammed path, a realistic production failure, its test and error-handling coverage, and whether the user sees a clear error or nothing. No test, no handling and silent together make a critical gap. See [review-eng-tests-and-failure-modes.md](review-eng-tests-and-failure-modes.md).

**Suppressed findings.** Findings scored 3 or 4 go in an appendix just before the report section. Nothing follows the report.

## Parallelization strategy

Group the build into lanes that can run in separate git worktrees or workspaces. With one main module, or fewer than two independent streams, write "Sequential implementation, no parallelization opportunity." Otherwise give a dependency table by module, never by guessed file.

| Step | Modules touched | Depends on |
|---|---|---|
| Schema and models | `db/`, `models/` | none |
| Export API | `api/export/` | Schema and models |
| Export UI | `web/export/` | none (uses a fixed contract) |
| Notifications | `notify/`, `models/` | Schema and models |

Then three parts.

- **Lanes.** Steps that touch disjoint modules go in parallel lanes. Steps that share a module go in one lane in order, dependencies first. For example, lane A is schema and models, then export API (both touch shared models), and lane B is export UI (independent).
- **Execution order.** Where to start, wait and merge. "Start A and B. Merge both. Then run notifications."
- **Conflict flags.** Modules that two lanes both touch, to be sequenced or coordinated. Here `models/` is touched by notifications and by lane A, so notifications waits for lane A.

How to cut and brief the lanes themselves is in `split-work`.

## Implementation tasks

Turn the findings into a flat list of tasks, each traced to a specific finding, using the template and priority rules in [review-ceo-outputs-and-report.md](review-ceo-outputs-and-report.md). P1 blocks shipping, P2 lands on the same branch, P3 is a follow-up. Give a human estimate and an agent estimate, and state the ratio you assumed. The source's starting ratios of human time to agent time are about 100 for scaffolding, 50 for tests, 30 for features, 20 for a bug fix with its regression test, 5 for architecture and 3 for research. They are rough heuristics, not measurements.

- No finding, no task. A section with no findings gets "No new tasks from <section>."
- Before listing, look for an earlier task list for this branch and reconcile it, marking each old task done, dropped or carried, so a rerun never leaves two lists.
- When another step merges task lists, also save one structured record per task (id, priority, component, title, source finding, both estimates, files). An empty list means "ran, no findings", which differs from "did not run".

## Completion summary

Fill it from the final decisions and outputs, and publish it only after the read-back and the history entry.

```text
Step 0, scope challenge: ___ (scope accepted as is / scope reduced per recommendation)
Reality rows: ___/___ applicable rows written, ___ unverified premises
Architecture review: ___ issues found
Code quality review: ___ issues found
Test review: diagram produced, ___ gaps identified
Performance review: ___ issues found
Not in scope: written
What already exists: written
TODO updates: ___ items proposed to the owner
Failure modes: ___ critical gaps flagged
Unresolved decisions: ___ in this review
Outside voice: provider, completed / unavailable / disabled / skipped (reason)
Parallelization: ___ lanes, ___ parallel / ___ sequential
Complete-option score: X/Y answers that picked the 10 out of 10 option, of those scored for completeness (N/A when Y is 0)
```

## The review record

Write one entry to the project's review history after a successful read-back.

| Field | Value |
|---|---|
| timestamp | Current date and time, ISO 8601 |
| status | `clean` only when issues found, unresolved decisions and critical gaps are all zero, otherwise `issues_open`. Resolved findings count too, so issues open can simply mean the work is mapped |
| unresolved | This review's unresolved decisions only |
| critical_gaps | The failure-mode count of critical gaps |
| issues_found | Findings from architecture, code quality, tests (gaps) and performance only. Scope-challenge and outside findings are reported separately |
| mode | Full review when scope was accepted as is, scope reduced when it was reduced |
| commit | Output of `git rev-parse --short HEAD` |

A second, optional entry records the durable architecture decision of this review, with its rationale. Skip it when there is none.

Only a saved review history entry lets the review count as saved.

## The report section

The report is the last section of the report file, with one row per kind of plan review.

```markdown
## Plan Review Report

| Review | Trigger | Why | Runs | Status | Findings |
|--------|---------|-----|------|--------|----------|
| Strategy review | strategy plan review | Scope and strategy | {runs} | {status} | {findings} |
| Outside review | {provider} | Independent second opinion | {runs} | {outside status} | {findings} |
| Engineering review | engineering plan review | Architecture and tests (required) | {runs} | {status} | {findings} |
| Design review | design plan review | UI and UX gaps | {runs} | {status} | {findings} |
| Developer experience review | developer experience plan review | Developer experience gaps | {runs} | {status} | {findings} |
```

For the engineering row, findings read "{issues found} issues, {critical gaps} critical gaps". A developer experience row reads "score: {first}/10 to {final}/10, time to hello world: {current} to {target}". Count this run once on top of the earlier runs, and do not log this run early just to fill the table. Use earlier entries for the other rows with their own status and freshness. Mark an unlogged current run not persisted.

Below the table come the outside coverage line, the cross-model line when both a native and a completed outside review exist, the verdict, and the unresolved-decisions status as the very last line. Those rules are in [review-ceo-outputs-and-report.md](review-ceo-outputs-and-report.md).

## The readiness view

Show the latest record for each kind of review.

```text
+====================================================================+
|                    REVIEW READINESS                                 |
+====================================================================+
| Review          | Runs | Last run            | Status    | Required |
|-----------------|------|---------------------|-----------|----------|
| Engineering     |  1   | 2026-03-16 15:00    | clear     | yes      |
| Strategy        |  0   | none                | none      | no       |
| Design          |  0   | none                | none      | no       |
| Adversarial     |  0   | none                | none      | no       |
| Outside voice   |  0   | none                | none      | no       |
+--------------------------------------------------------------------+
| Verdict: cleared, engineering review passed                         |
+====================================================================+
```

- The engineering row takes the newer of a code review of the diff or this plan review, and says which (diff or plan).
- Cleared needs a clean engineering review within 7 days that is still fresh. For a plan review, compare its commit with the current HEAD and, if they differ, report "the review from {date} may be stale, {N} commits since", with N from `git rev-list --count <stored-commit>..HEAD`. A failed count means unknown, treated as stale.
- A review of a diff counts only when it covered exactly the content of the working tree now. Never fall back to comparing HEAD or counting commits for diff evidence. Missing freshness data means unverified.
- The engineering review is required unless the owner switched that off, in which case show it as skipped and the view as cleared.
- Recommend a strategy review for product or scope decisions, not routine fixes. Recommend a design review for UI work, not backend, infrastructure or prompt-only work. An adversarial review always includes your own pass. The outside voice row never gates shipping.
- Show missing, stale, disabled or unavailable results as they are, never as clear.

## Next step

Offer only the options that apply, and wait.

```text
A) Run a design plan review (unreviewed UI scope: frontend, CSS, views or interactions in the diagrams or findings)
B) Run a strategy plan review (optional, for an unreviewed significant product change: new user-facing features, a change of direction, big scope growth)
C) Ready to implement, then run the shipping steps when done
```

Flag an earlier strategy or design review that is stale because of conflicting assumptions or many commits since. When nothing more is needed, say "All relevant reviews complete, ready to ship when built."

This question is navigation only. Copy the plan's prerequisites, dependencies and order as they are, without adding or tightening any. A test that must come before editing one function does not make every independent lane wait. A next-step answer approves no change. If the owner picks C, recommend a model for the build if asked, without spawning anything or changing settings.

## When something fails

Use this route at every stop or failed check. Do not restart the review.

| Situation | What to do |
|---|---|
| A question is waiting | Wait for the real answer. Do not log completion or leave plan mode |
| A permitted save or read-back failed | Stop before anything that depends on it. Repair, then read back again. If repair fails, take the blocked outcome. Never turn it into a chat-only success |
| A late change or missing work | Go back to the affected stage. Decide new or reopened choices one at a time. Refresh the tests, tasks, dependencies and lanes they affect. Redo approval readiness, then finish steps 1 to 4 for the changed outputs before navigation. Unchanged saved outputs keep their history entry |
| Blocked | Stop and report blocked, the missing path or work, what you tried and what is needed to resume. Label any complete chat output not persisted. It earns no completion credit. Resume at the failed step |
| Report-back | The owner or host forbids the report file or the history entry. Present the body and summary labeled not persisted, skip navigation, read-back and the exit gate. Report done and not persisted, and end with the filled-in history entry for the caller to save |

## The exit gate

Run it for every target, in every mode.

1. Approval readiness still matches the current decisions. If it is stale, report that and take the blocked outcome, then resume under late change.
2. The report file was read after the last write.
3. Its last level-two heading is the report section.
4. The report table has all six columns (review, trigger, why, runs, status, findings), the verdict, and the outside coverage and cross-model lines when they apply.
5. Its final non-blank line is the exact unbolded no-unresolved line, or the last bullet under the unresolved heading. A bolded sentinel, a missing status or trailing prose fails.
6. The history entry was written and the readiness view was read at least once for this saved review.

Prose in the plan body never replaces the separate report section. After the gate passes, make no further change to the plan or its approvals.

## Related

- [review-ceo-outputs-and-report.md](review-ceo-outputs-and-report.md), review report. The shared report layout, freshness rules and exit gate.
- [review-ceo-autoplan-gate.md](review-ceo-autoplan-gate.md), implementation tasks. Merging task lists from several reviews.
- [review-eng-findings-and-decisions.md](review-eng-findings-and-decisions.md), approval readiness. The check that comes right before these outputs.
- [review-eng-tests-and-failure-modes.md](review-eng-tests-and-failure-modes.md), test plan. The QA artifact and failure table this report counts.
- [task-breakdown-and-sizing.md](task-breakdown-and-sizing.md), dependency order. Turning the lanes into sized tasks.
- [../split-work.md](../split-work.md), parallel lanes. Running the lanes as separate agents or worktrees.
- [../handoff.md](../handoff.md), blocked. Leaving a stopped review resumable.
- [../retro.md](../retro.md), lessons. Recording what the review taught.
- [../ship-it.md](../ship-it.md), shipping. The step after the review clears.
- [../split-work/worktree-isolation.md](../split-work/worktree-isolation.md), worktree lanes. Giving each lane its own working copy.
- [../retro/learnings-store.md](../retro/learnings-store.md), lessons. Types, sources and confidence of recorded lessons.
