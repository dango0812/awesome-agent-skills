# Automatic review pipeline: the final gate and unattended runs

How an automatic plan review logs its decisions, checks its outputs, puts the real choices to the owner on one page, applies the reply, and behaves when no one is watching.

Keywords: approval gate, final gate, decision audit trail, owner approval, owner brief, gate reply, rec, as-is, owner challenge, taste decision, unattended run, headless review, ceo-only review, review rounds, reviewer result format, findings severity, spend cap, decision trail, 최종 승인, 승인 게이트, 결정 감사 기록, 무인 실행, 자동 승인 금지, 리뷰 라운드, 지출 한도, 소유자 승인

## Decision audit trail

Right after each automatic decision, append one row to a table in the plan.

```markdown
## Decision Audit Trail

| # | Phase | Decision | Classification | Principle | Rationale | Rejected |
|---|-------|----------|----------------|-----------|-----------|----------|
| 1 | CEO | Defer bulk export | mechanical | P3 outside blast radius | 2 days, new queue | Add now |
| 2 | Eng | Stream instead of buffer | taste | P5 vs P1 | simpler, covers 1M rows | Paginated API |
```

Classification is mechanical, taste or owner challenge (see [review-ceo-autoplan-pipeline.md](review-ceo-autoplan-pipeline.md)). The rejected column names the alternative not taken, so the owner can reverse it.

## Check outputs before the gate

| Phase | Must exist |
|---|---|
| CEO | Premise checks (reality rows), findings or a no-findings note per section, error and rescue registry, failure modes, not in scope, what already exists, dream state delta, completion summary, consensus table |
| Design (if it ran) | Seven dimension scores, decided issues, scorecard |
| Developer experience (if it ran) | Eight scores, journey map, empathy narrative, time to hello world, checklist, consensus table |
| Engineering | Scope challenge with reality rows, architecture and test diagrams, test plan file, not in scope, what already exists, failure modes, completion summary, consensus table |

Also check each phase's voice status, themes that recur across phases and the audit trail rows. Repair missing outputs, at most twice, then warn. A missing reality row makes an unattended run incomplete, never a mere warning.

## Merging the task lists

Each review phase leaves its own task list. Before the gate, combine them.

- Only lists for this branch and its last five commits count, so stale standalone reviews drop out. Within one phase, take only the latest run.
- Two tasks are duplicates only when component, the sorted file list and the title all match exactly. Keep the one with the highest priority, and on a tie the one from the earliest phase in the order CEO, design, engineering, developer experience. Tasks that merely look alike stay separate and are marked as possible duplicates.
- Sort by priority (P1, P2, P3), then by phase.
- With no lists at all, say so and say where the lists were expected, instead of showing an empty section.

## The gate

Stop after the engineering phase closes and present one short brief to the owner, never the full review. Save the full review and the brief as files beside the plan.

```markdown
## Automatic review complete

## Urgent, outside this plan
[security or data-loss findings this plan does not own, with a suggested owner, or "None."]

### Plan summary
[one to three sentences]

### Decisions made: N total (M automatic, K taste choices, J owner challenges)
Automatic decisions are in the plan's Decision Audit Trail.

### Review scores
[per phase: summary, each voice's status, consensus; "skipped" where a phase did not run; total time]

### Cross-phase themes
[concerns raised independently in two or more phases, or "None."]

### Deferred to the TODO list
[items with reasons]

### Implementation tasks (merged across phases)
[the merged list]
```

The urgent section also goes at the top of the plan, above the implementation plan.

### Gate items

| Item | Kind | Content |
|---|---|---|
| `uc1`, `uc2` ... | Needs approval | What the owner said, what both reviewers recommend instead, why, what the reviewers may be missing, and the cost if they are wrong |
| `d1`, `d2` ... | Already decided, can be overridden | The principle applied and what the alternative would have changed |
| `p1` | The plan as a whole | a) approve as is, b) take the recommended changes, c) ask questions, d) revise, e) reject |

Recommend `b` for `p1` if any recommended option changes the plan, otherwise `a`. Every option says whether choosing it changes the plan. A narrowing option states its cost and is never recommended without a named harm beside it, so a bulk "take every recommendation" never adopts a silent cut or an invented hold. In a first version, every quote from the owner that this version does not fully do, and every cut, becomes its own lettered item.

### Reading the reply

A reply binds to the version of the gate the owner saw. If the gate changed since, show it again and ask again.

| Reply | Meaning |
|---|---|
| `rec` (also "all" or "do it") | Every item takes its recommendation, plan changes included |
| `as-is` | Keep every direction as first written. No plan change. |
| `d3b uc1a` | One token per item the owner sets. Unanswered automatic items keep their default (a finding keeps the plan as written). |
| `rec except d3b` | Recommendations, with the listed overrides |

A bare "yes" or "no" is ambiguous. Ask again; never guess. Any item still pending means nothing is approved yet. A bare `p1a` with owner challenges still open does not approve them, so read the owner's whole reply.

### Acting on the reply

| Outcome | Action |
|---|---|
| A, approved | Mark the plan approved, write the review history, suggest the shipping step |
| B, recommended changes taken | Apply each chosen change, rerun the affected phases, show the gate again |
| B2, owner challenges accepted | Apply each accepted challenge (rejected ones keep the owner's direction), rerun engineering, show the gate again |
| C, questions | Answer them, show the gate again |
| D, revise | Make the changes and rerun the affected phases, then engineering |
| E, reject | Start over |

Which phase reruns. A scope change reruns CEO, a design change reruns design, a developer experience change reruns that phase, and a test plan or architecture change reruns engineering. Engineering always runs last. B and D share a cap of three cycles.

On a rerun, keep the implementation plan and earlier accepted obligations intact. Move the edits already applied into the review record's history with the original version's fingerprint, and start the amendment baseline fresh. Never replay old replacements or rewrite history.

## Review rounds and escalation

- One review round per phase by default. A second only when a high or critical finding is open. Never more than two.
- A revision whose decisions are all below high is applied without another review, and the report says so.
- At the cap with a high finding still open, escalate to the owner with "evidence sufficient, decision needed". Do not ask for another round.
- **Carrying words forward.** A later gate that asks nothing new may reuse the owner's answer from the gate before it, and say so. A plan edit that only adds plain-language explanation needs no new stop. When in doubt, leave it for the owner, and have a reviewer from another model family read the change before carrying anything.

## The reviewer's result format

Every reviewer, in-tool or outside, returns the same shape so results can be merged mechanically.

1. First line names the phase and the fingerprint of the snapshot it reviewed. A result for another snapshot is refused.
2. The full review in prose.
3. One fenced block of findings, one JSON object per line. An empty block means no findings, and a missing block is refused.

```findings
{"id":"F1","severity":"High","title":"No rescue for malformed rows","file":"src/export/index.ts","line":12,"fix":"Skip the row, count it, show the count"}
{"id":"F2","severity":"Medium","title":"Bulk export belongs in a later PR","changes":"scope","fix":"Defer to the TODO list"}
```

Any fence label works as long as every reviewer uses the same one and the merge step looks for it. Each line needs at least a severity and a title.

- **Severity** is critical, high, medium, low or informational.
- **What it changes.** A finding that recommends changing scope, cost or direction says so. One that only changes packaging (how the work is split into pull requests) or ordering says that instead, and needs no plan edit. Naming and other reversible choices change nothing.
- **Against the owner's words.** Only when a change goes against a specific quoted line from the owner is it an owner challenge, naming that line. A plan with no quoted owner words treats any change to its stated direction as an owner challenge.
- **Narrowing a request.** Check every "not yet" cut and every "does it" line against each quoted owner line. A cut that does less than the owner asked is a scope finding naming that line, even when the two share no words.
- **Urgent.** A security or data-loss finding that this plan does not own is marked urgent with a suggested owner.
- **No invented holds.** The concrete-harm rule applies to findings too.

## Owner's words and first versions

When the plan is the first version of something, quote the owner under an "Owner's words" heading, one line each, with who and when, and for each whether this version does it or what was chosen instead, its size, any reason to leave it out, and any ruling the owner made with the date of the reply that holds it. A ruling stands against a reviewer only when the recorded reply actually contains it; otherwise the gate asks the owner and recommends it.

On any plan, write each thing the owner asked for that the plan leaves out as an "Asked for" line under a "What it won't do yet" heading, with its size and reason. The gate turns each into its own choice and recommends building it unless the line gives a reason. A gate that misses one is refused.

A first version is not done until the owner can use it. Prove the delivered build from the same install path the owner will use, finish one real task with it, and do not let a local copy stand in. A brand-new app first proves a small working slice on a modest budget before a large parallel build.

## Kinds of run

| Kind | What runs |
|---|---|
| Bug fix | No review. The fix still needs proof, either a reproduction on the current main branch or a failing test written first. |
| Lean feature run | One reviewer with the CEO and engineering lenses merged (plus design or developer experience when scope calls for them), each a short role plus that review's checklist. It always asks whether any outside terms, licences or rights are involved, and it sees the draft code as a diff from the merge base, including untracked files. No outside voice, one round, one gate revision. |
| Full run | Every phase and both voices. The default in an interactive session. |
| CEO lens only | Phases 0 to 1, then a review file. Never approves. See below. |

## Unattended runs

When a parent agent drives the review with nobody at the keyboard.

- Phases close themselves, engineering still runs last, and outside reviewers run in the foreground within the turn, with a time limit. An unattended session ends with its turn, so never wait in the background.
- A timed-out or failed outside pass is missing coverage, not a clean result. Record it and continue with the in-tool voice.
- If the owner's stored settings enable the outside reviewer, that setting is their standing consent to send each phase's review input to it.
- **Never approve the gate on your own judgment.** With no owner reply, the run stops at "gate pending". When an owner's reply is relayed to you, record it yourself together with their exact words, and do not hand them a command to run.
- Accepted plan changes from the reply must be edited into the plan before the run can be marked complete.
- The completion check is a validation of the run's saved artifacts, not a message saying it finished.

### CEO lens only, zero questions

This kind reviews but never approves.

- Ask nothing, ever, and wait for no reply. A setup prompt that would ask takes its non-consenting default (off, not now, skip). Each decision takes its recommended option, else the six principles. Consent, destructive or irreversible options take the conservative choice. Log each in the audit trail.
- Pick the mode by the normal recommendation rule (an explicit mode in the request wins) instead of forcing selective expansion.
- Never apply an owner challenge. Keep the direction and list the challenge.
- Skip the framing offer, the mode question, archive cleanup, next-step chaining and promotion, logging each as skipped.
- Write a review file with a title line, the mode, the outside-voice status and "Not approved", then sections for owner challenges (plan says, proposal, why, cost if wrong), scope added, conservative choices, findings (severity, section, fix, disposition) and the audit trail, each "None." when empty.

## Working under a coordinator

When several agents each run a lane of work under one coordinator, each lane inherits these rules.

- **Merging.** A lane's pull request merges only when its required checks are green on the exact tree, no other open lane plans to touch the same files, its body carries the lane's completion receipt, and the coordinator says merge. A lane never merges itself, rebases another lane or force-pushes.
- **Behavior changes.** Every user-visible behavior change outside the plan's own items is listed in the pull request under "Behavior changes" with the file, old behavior and new behavior, before review starts. An omitted change found in review is a critical finding, whatever its size.
- **Spend caps.** Each lane runs under the cap the coordinator names. At the cap it stops as incomplete and reports spent, reserved and unknown charges. Spend it cannot see is reported as unknown, never zero. Paid evaluations are never rerun to change a verdict; a rerun needs a named repair.
- **Before done.** Push a work-in-progress commit after each step and run the checks on a pushed commit. A lane is done only when the project's pre-merge checks pass.
- **Handoff order.** Identifiers first, because prose after them may be cut. Pull request link (or "no PR" with branch and commit), the result line, the checks line, a summary of passed, failed and skipped checks, behavior changes (or none), spend, then what could not be verified. Use full thread identifiers in cross-thread messages, never short codes.
- **Decision trail.** One row per fork, unit of work, revert or blocker, with phase, decision, why, a pointer to evidence that resolves, and the result. Before done, audit the trail against what actually happened, supersede a wrong row with a new one instead of editing it, have a reviewer from another model family read it, and end the report with an attention section naming that reviewer and any flags, or "No flags".

## Related

- [review-ceo-autoplan-pipeline.md](review-ceo-autoplan-pipeline.md), auto-decide. The phases and principles that lead to this gate.
- [review-ceo-decisions-and-approval.md](review-ceo-decisions-and-approval.md), approval. The one-question-at-a-time version used in interactive reviews.
- [review-ceo-question-tuning.md](review-ceo-question-tuning.md), predicting the owner. Forecasting gate answers to learn what the owner wants.
- [review-ceo-outputs-and-report.md](review-ceo-outputs-and-report.md), implementation tasks. The task list format each phase emits.
- [../split-work.md](../split-work.md), coordinator. Splitting work into lanes and merging them.
- [../handoff.md](../handoff.md), handoff order. Reporting state so another agent can continue.
- [../ship-it.md](../ship-it.md), merge conditions. What happens after the plan is approved.
- [../split-work/final-review-and-merge.md](../split-work/final-review-and-merge.md), merge conditions. Integrating lanes and handing rulings to the owner.
- [../split-work/cost-and-models.md](../split-work/cost-and-models.md), spend cap. Counting what parallel reviewers cost.
- [../split-work/ledger-preflight-and-resume.md](../split-work/ledger-preflight-and-resume.md), decision trail. Rulings and resuming an unattended run.
