# CEO review: scope modes, expansion and the scope document

How to choose between expanding, cherry-picking, holding or cutting a plan's scope, and how to run each mode through to an approved scope document.

Keywords: scope expansion, selective expansion, hold scope, scope reduction, cherry-pick, think bigger, expand scope, minimum viable, 10x check, platonic ideal, delight opportunities, mode selection, scope creep, defer, spec review loop, temporal interrogation, 범위 확장, 범위 축소, 범위 유지, 선택적 확장, 최소 기능, 스코프 결정, 기능 미루기, 범위 조정

## The four modes

The mode sets which work is in play. It never changes how deep the review goes or which sections run. Every mode reviews and produces outputs for the work that was accepted.

| Mode | Posture | The owner sees |
|---|---|---|
| Scope expansion | Build the ideal version. Ask what would make it ten times better for twice the effort. Recommend additions with enthusiasm. | Each addition offered on its own, to accept or refuse |
| Selective expansion | Treat the current scope as the baseline and make it solid. Separately, lay out each possible addition with its value, effort and risk, neutrally. | Each cherry-pick offered on its own |
| Hold scope | Scope is accepted. Make it bulletproof. Trace failures, edge cases, error paths, tests and observability. Neither cut nor add. | No additions; only real gaps |
| Scope reduction | Act like a surgeon. Find the smallest version that still reaches the core outcome and cut the rest, but only with approval. | Each cut offered on its own |

In every mode, completeness means coverage. Prefer the approach that covers the whole requirement, with its tests, edge cases and error paths, over a shortcut that gets 90 percent. Add no code beyond accepted scope, and when two options cover the same ground, take the smaller diff.

Once a mode is chosen, commit to it. Raise scope concerns at the start, then stop. Do not argue for less in an expansion, do not add or cut quietly in selective expansion, and do not sneak scope back in after a reduction.

## Step 0E. Select the mode

1. **An explicit choice wins.** Phrases like "go big", "be ambitious" or "build the cathedral" mean scope expansion. "Hold scope but tempt me", "show me options" or "let me cherry-pick" mean selective expansion. Skip to the announcement.
2. **Otherwise recommend, without selecting.** Count the distinct files the plan adds, edits or deletes, and mark the count as an estimate when it is one. Apply the first rule that matches.
   - More than 15 changed files, recommend reduction.
   - The categories below overlap or are unclear, recommend hold.
   - A new product or system (greenfield), recommend expansion.
   - A feature added to something that exists, recommend selective expansion.
   - A bug fix, hotfix or refactor, recommend hold.

   The reason must name a fact about this plan and what the recommended mode would do with it that the nearest other mode would not. "Because it touches 18 files" alone is not a reason.
3. **Ask.** Offer all four modes in one question with your recommendation marked, and wait. The owner's choice wins. Modes differ in kind, so give no completeness score. If the owner has a standing rule to auto-decide this question (see [review-ceo-question-tuning.md](review-ceo-question-tuning.md)), take the recommendation instead and say so.
4. **Announce.** Before any other step, post one short message that starts with the mode line, then how the mode applies here and why, then every approved decision that governs the review with its row id, the answer it rests on and the scope it covers. Keep the rows separate.

```text
Mode: Selective expansion; approved decisions: A1 (approach B, owner reply 2), none other. Baseline is the import fix; three additions will be offered one at a time.
Auto-decided review mode: Hold scope (your standing preference). Approved decisions: none. Bug fix with a clear repro, so the review traces failure paths instead of offering additions.
```

Record where the mode came from. An explicit instruction, a standing preference with the recommendation it took, or an answered question with its answer reference.

**Changing mode later.** Pause, ask with the same four-mode menu and keep the current mode until answered. If it changes, announce again, record the provenance, run any Step 0 work the new mode needs that has not run, reuse everything already answered and resume where you paused.

Choosing a mode approves nothing. Every addition or cut, including those prompted by a file-count rule, still gets its own question.

### What each mode runs next

| Mode | Remaining scope steps |
|---|---|
| Scope expansion, selective expansion | Expansion framing, mode analysis, scope document with its review loop, temporal interrogation |
| Hold scope | Mode analysis, temporal interrogation |
| Scope reduction | Mode analysis |

## Step 0F. Frame the candidates (expansion modes)

Build one pending list of candidate additions. For each, describe the user's experience, what gets added, effort as S, M, L or XL, risk and impact. In scope expansion, write with enthusiasm. In selective expansion, weigh benefits and tradeoffs evenly and promise nothing you cannot back. Mark one option recommended. The owner still decides each one.

## Step 0G. Run the mode

### Scope expansion

1. **Ten-times check.** Describe the version that is ten times more valuable for twice the effort.
2. **Ideal version.** What would the best engineer, with unlimited time and perfect taste, build? Start from the user's experience, not the architecture.
3. **Delight scan.** List at least five small improvements next to this work, about 30 minutes each, that would make a user smile.
4. **Opt-in ceremony.** Present each proposal led by what the user will feel, then its shape, effort and impact. The owner decides.

### Selective expansion

1. Run all three hold-scope checks below, including their defer or keep questions.
2. Describe the ten-times ambition, run the delight scan and judge platform potential. Candidates stay pending until the owner answers.
3. **Cherry-pick ceremony.** Present each candidate with effort and risk. With more than eight, show the top five or six and offer the rest on request.

For both expansion modes, ask about each addition separately, in turn, with no "do them all" shortcut.

```text
A) Add to this plan's scope
B) Defer to the TODO list
C) Skip
```

Accepted additions govern every later section.

### Hold scope

1. **Complexity check.** With more than 8 files or more than 2 new classes or services, ask whether fewer moving parts reach the same goal.
2. Find the smallest set of changes that reaches the goal. Flag work that could be deferred without blocking it.
3. Keep every stated invariant and acceptance criterion. Repairs needed to meet them are in scope, not expansions.

In hold scope, a TODO is only for an evidenced gap in accepted scope or in its correctness and operability. Hypothetical future capacity, optional features and alternatives to an adequate approved fix are expansions even when labeled TODO, so do not raise them. Still audit observability and performance against the requirements, and ask about each real deferred gap on its own.

### Scope reduction

Propose the minimum scope that still delivers the core outcome. Separate what can follow in a later pull request. Ask about each proposed deferral with the defer or keep menu and keep everything else.

### Deferring current scope

In reduction, in hold, and in the hold checks of selective expansion, ask about each item separately.

```text
A) Defer this item to the TODO list
B) Keep it in scope
```

A deferral changes delivery scope only. Record its answer and reason beside the earlier approval and leave all other approvals and limits as they were. The review then covers retained work and accepted additions and leaves out deferred or rejected work.

### Where each answer goes

| Answer | Goes to |
|---|---|
| Add or keep | The accepted scope of the working plan |
| Defer | The TODO list with context, and the not-in-scope list with the reason. Deferring postpones; it does not reject. |
| Skip or cut | The not-in-scope list with the reason. No TODO. |

Do not ask again about scope already answered. Implementation choices stay pending until they get their own answer.

## Mode quick reference

| Step | Expansion | Selective | Hold | Reduction |
|---|---|---|---|---|
| Scope proposals | Additions, one by one | Cherry-picks, one by one | None | Cuts, one by one |
| Ten-times check | Required, additions need approval | Required, additions need approval | Skip | Skip |
| Ideal version | Required | Skip | Skip | Skip |
| Delight ideas | At least 5, each opt-in | At least 5, each opt-in | Skip | Skip |
| Complexity focus | Review the accepted ambition | Baseline plus accepted additions | Simplest correct accepted scope | Minimum valuable scope |
| Temporal interrogation | Run | Run | Run | Skip |
| Separate scope document | Write | Write | Skip | Skip |
| Long-term section | Accepted trajectory | Accepted cherry-picks | Maintainability, no expansions | Maintainability of what remains |
| Design section | If UI scope | If UI scope | If UI scope | If UI scope |

## Step 0H. The scope document (expansion modes)

Prepare two things that agree with each other. The full amended working plan, and a separate one-page scope summary. The summary never stands in for the plan.

Save both where the project keeps such notes, under a dated name such as `2026-12-08-csv-export.md`. If writing is not allowed, present both in full in chat and label them not persisted. Archiving old summaries (older than 30 days, or for merged or deleted branches) needs the owner's approval.

```markdown
---
status: active
---
# Scope summary: {feature name}
Date {date}. Branch {branch}. Mode {expansion or selective expansion}. Repo {owner/repo}.

## Plan under review
{path of the working plan, or "complete text in chat, not persisted"}

## Vision
### Ten-times check
{the ten-times version}
### Ideal version
{expansion mode only}

## Scope decisions
| # | Proposal | Effort | Decision | Reasoning |
|---|----------|--------|----------|-----------|
| 1 | {proposal} | S/M/L/XL | accepted / deferred / skipped | {why} |

## Accepted scope (added to this plan)
- {what is now in scope}

## Deferred to the TODO list
- {item with context}

## Reviewer concerns
- {unresolved issues from the review loop, naming which document owns each, or "None"}
```

When a summary is later promoted into the repository's design docs, change its status from active to promoted.

### Review loop on the scope document

Before showing the documents to the owner, have an independent reviewer attack them.

1. Give one fresh reviewer both documents in full (or both full texts if either is not saved) and nothing else from the conversation. Ask it to read both, judge them together on five dimensions, flag contradictions between them, accepted expansions with no support, and required behavior missing from both, and cite the document and requirement for each finding. If either document is missing or incomplete, it must report that instead of grading part of it.
2. The five dimensions.

   | Dimension | Question |
   |---|---|
   | Completeness | Are all requirements and edge cases covered? |
   | Consistency | Do the two documents contradict each other or themselves? |
   | Clarity | Could someone build this without asking follow-up questions? |
   | Scope | Is there unapproved creep or anything nobody needs yet? |
   | Feasibility | Can it be built with the stated approach? |

3. The reviewer returns a score from 1 to 10 and, for each dimension, a pass or numbered issues with suggested fixes. Overall pass only when every dimension passes.
4. Process the result.
   - **Pass.** Stop the loop.
   - **Issues.** Any new or reopened change goes through the decision procedure. Amend both documents, keep them consistent, and send both updated documents back with the same instructions.
   - **Stop** after the third review, or when two reviews in a row report the same unresolved issues.
   - **Unavailable** (launch failed, timed out, or could not read both inputs). Stop, say "Spec review unavailable, presenting an unreviewed document", keep the failure and all earlier findings, and record the outcome.
5. At most three reviewer launches. A missing score alone is no reason for another round. At the cap, list unresolved issues as numbered gaps and never re-review unchanged input. Check each listed fix against the amended text and report "issues verified: k of N", or report "N fixes unconfirmed" and add a decision that the spec was not re-verified. A run that ends with gaps reports done with concerns and names them next to the score.
6. Record the outcome. Iterations (actual launches), issues found, issues fixed (confirmed by the reviewer), issues remaining, and the latest score, or null when the review was unavailable or the score invalid. Use actual counts, never estimates. Label older scores as prior. Unresolved issues go under reviewer concerns in the summary, naming the owning document.

Then ask the owner to approve the documents.

```text
A) Approve these documents and continue
B) Revise these documents
C) Pause this review
```

Recommend A only if both documents reflect the exact decisions made. A approves these versions only. Unresolved amendments and the implementation stay unapproved. B resolves each requested change through the decision procedure, updates both and asks again. C stops.

## Step 0I. Temporal interrogation

In expansion, selective expansion and hold modes, walk through the build hour by hour to surface decisions that will otherwise be made in a hurry mid-build.

```text
  HOUR 1    (foundations)   What does the builder need to know first?
  HOUR 2-3  (core logic)    Which ambiguities will they hit?
  HOUR 4-5  (integration)   What will surprise them?
  HOUR 6+   (polish, tests) What will they wish had been planned?
```

Resolve blockers to scope and feasibility now, through the decision procedure. Leave other design choices pending unless the owner asked for implementation planning. Save the sequence, the blockers and the pending choices in the plan, with an effort estimate for a human team and for an agent-assisted build. Carry the ledger and each answer's exact scope into the review sections.

## Related

- [review-ceo-premise-and-scope.md](review-ceo-premise-and-scope.md), premise challenge. The audit and alternatives that come before mode selection.
- [review-ceo-decisions-and-approval.md](review-ceo-decisions-and-approval.md), approval. Every addition, cut and deferral is asked through this procedure.
- [review-ceo-review-sections.md](review-ceo-review-sections.md), review sections. Sections reuse the mode's accepted scope.
- [review-ceo-outputs-and-report.md](review-ceo-outputs-and-report.md), not in scope and TODO entries. Where deferrals and cuts are written up.
- [../split-work.md](../split-work.md), scope reduction. Separating follow-up pull requests and slicing work.
- [../brainstorm.md](../brainstorm.md), think bigger. Divergent ideas before a plan exists.
- [../brainstorm/design-review-loop.md](../brainstorm/design-review-loop.md), spec review loop. The same three-round adversarial loop on a design note.
- [task-breakdown-and-sizing.md](task-breakdown-and-sizing.md), minimum viable scope. Sizing the tasks that remain after cuts.
