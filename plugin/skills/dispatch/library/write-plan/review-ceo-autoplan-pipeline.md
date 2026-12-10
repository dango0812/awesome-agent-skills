# Automatic review pipeline: phases and auto-decisions

How to run the CEO, design, developer experience and engineering reviews of a plan in one pass, deciding routine questions by fixed principles and saving the real choices for one final gate.

Keywords: autoplan, auto review, run all reviews, automatic review pipeline, review pipeline, auto-decide, decision principles, taste decision, user challenge, dual voices, consensus table, phase close, design review phase, engineering review phase, developer experience review, unattended review, 자동 리뷰, 전체 리뷰 실행, 리뷰 파이프라인, 자동 결정, 결정 원칙, 취향 결정, 합의표, 무인 실행

## When to run the whole pipeline

Use it when the owner asks for every review at once, or when the plan is large enough that answering dozens of review questions one by one would waste their time. The pipeline runs each review at full depth. It replaces the owner's answers to routine questions, never the analysis.

**Small-change check first** (interactive sessions only). Estimate how many files the plan touches. If it is 3 or fewer and the change is low risk, stop and ask once, naming the count. Low risk means no auth or security, no storage, migrations, sync or merge logic, no billing or money, no new model calls and no crossing of subsystem boundaries.

```text
A) Fast path: a focused engineering review, or just fix it (recommended)
B) Run the full pipeline
```

Skip this check in unattended or spawned runs, when the owner asked for the full pipeline, or for a review of the CEO lens only.

## The six decision principles

When the pipeline answers a question in place of the owner, it applies these.

1. **Completeness.** Prefer the option that covers more edge cases. Ship the whole thing.
2. **Boil the lake.** Fix everything in the blast radius (the files the plan changes and their direct importers) when it is small, under about a day, under five files and with no new infrastructure.
3. **Pragmatic.** When two options fix the same thing, take the cleaner one, fast.
4. **Reuse.** Reject what duplicates existing functionality.
5. **Explicit over clever.** A short obvious fix beats a large abstraction.
6. **Bias toward action.** Merging beats another review cycle. Flag concerns rather than block.

Ties break differently per phase. The CEO phase leans on 1 and 2, engineering on 5 and 3, design on 5 and 1.

The concrete-harm rule applies everywhere. Never invent a restriction without a named harm (public exposure, an unauthorized send, a leaked secret, an authorization or injection or denial-of-service hole, data loss or a destructive action, spend, account risk). Analysis of the owner's own records on AI endpoints they configured is not public exposure. A narrowing option states its cost in results or coverage.

## Three kinds of decision

| Kind | What it is | What happens |
|---|---|---|
| Mechanical | One clearly right answer | Decide silently and log it |
| Taste | Close approaches, borderline scope (3 to 5 files), or an outside reviewer disagreeing for a valid reason | Decide by the principles, log it, and show it at the final gate as `d1`, `d2` and so on |
| Owner challenge | Both reviewers recommend changing a direction the owner stated, or a premise is wrong | Never decide it. It waits for the final gate as `uc1`, `uc2` and so on, and is never raised mid-run. |

Only the owner's own words set the direction. Scope, order or features the planning agent wrote are proposals, so changing them is an ordinary finding, not an owner challenge.

## Phase order

Phases run strictly one after another. CEO, then design (only with UI scope), then developer experience (only with developer-facing scope), then engineering, always last. Keep exactly one phase open at a time.

- **UI scope** needs a rendered file in the plan (a template, stylesheet, component, or a script file that holds tagged HTML, CSS or SVG templates) or a UI word next to a visual noun. Bare UI words do not count.
- **Developer experience scope** needs at least two matching developer-facing terms in the plan, or a plan whose primary user is a developer or an AI agent.
- **Docs-only plans** (every planned path is a readme, changelog, TODO list or docs file) run the CEO phase with one reviewer, then engineering.

A skipped phase gets one line, for example "Phase 2 skipped, no UI scope detected", recorded in the plan. Phase announcements, skips included, are progress updates. Never stop and wait for "continue" after one.

## Phase 0. Intake

1. **Restore point.** Before anything else, copy the plan exactly to a backup with a dated name in a git-ignored scratch folder. To rerun from scratch, copy the backup over the plan and start again.
2. **Split the plan.** Reviewers get only the implementation plan section. Analysis, decisions and history go in a separate review record section of the same file, so a reviewer never reads another reviewer's verdict.
3. **Read context.** The project instruction file, the TODO list, the last 30 commits, the diff against the base branch, and any design note for this branch. Its problem statement, constraints and chosen approach feed every phase. If none exists, offer to frame the problem first, once (see [review-ceo-premise-and-scope.md](review-ceo-premise-and-scope.md)).
4. **Detect scope** with the rules above, and rerun detection whenever the plan changes.
5. **Load each review method only when its phase starts.** Never prefetch later phases. When following a review method inside the pipeline, skip its own setup, question format, history dashboard, report footer, next-step chaining and outside-voice step, since the pipeline handles those.
6. Tell the owner what you are working with. A one-line plan summary, whether UI and developer experience scope were found, and that the pipeline is starting with automatic decisions.

## Outside reviewer availability

Check once whether the outside reviewer can run, and record one status per phase. Completed, unavailable, disabled or skipped.

| Situation | What to do |
|---|---|
| Disabled by the owner | Skip the outside passes only. The in-tool independent reviewer still runs. |
| Tool missing, not signed in, broken install, quota used up, sandbox cannot start | Report the cause and its fix in one line. Keep the in-tool reviewer. Do not start a duplicate. |
| Reviewer ready, or its readiness check timed out | Run the outside pass and let its own verdict decide |

Every outside prompt starts by telling the reviewer not to read or run the agent's own skill files and to review only the repository. Write the prompt to a private file, never into a shell command.

## What every phase does

1. Load the phase's review method in full and note what was read.
2. Do the phase's required groundwork (for the CEO phase, all of the premise and scope steps, including the scope document's review loop).
3. Take a fresh snapshot of the implementation plan and give it unchanged to two independent reviewers. One in your own tool, which always runs, and one from a different model family when available. Each first reads the whole prompt and plan, with no summaries or earlier reviews. Wait for each to finish. A launched reviewer is not a completed review.
4. Check that each completed review names the snapshot it reviewed. Retry an invalid one once, then apply the failure rules.
5. Build the phase's consensus table, then run the review sections, deciding each issue by the principles and logging it.
6. Close the phase (below) before opening the next.

**Degraded reviews.** Outside reviewer fails, continue with the in-tool reviewer and tag the phase single-model. Both fail, say so and continue in single-reviewer mode. Tag results as outside-only or in-tool-only when one voice is missing.

**Consensus.** A dimension is confirmed only when both voices completed and agree. With a voice missing, every consensus cell is not applicable, never confirmed. Your own review cannot stand in for the outside one. Disagreements become taste decisions. Flag any critical finding that only one voice raised.

**Sections with no findings** get one or two sentences on what was examined and why nothing was flagged. Never shrink a section to its name in a table.

## CEO phase

Run the full CEO review ([review-ceo-scope-modes.md](review-ceo-scope-modes.md) and [review-ceo-review-sections.md](review-ceo-review-sections.md)) with these overrides.

- **Mode** is selective expansion.
- **Premises.** Accept reasonable ones (principle 6). Queue clearly wrong or disputed ones as owner challenges with the assumption, the reason and the cost of going ahead. Never stop mid-pipeline.
- **New parts.** List each part the plan adds to the tooling or process (a skill, a step, an instruction, a check, a default) with its evidence or a dated test plan with an owner. A missing one is a finding.
- **Model calls.** For any step that calls a language model, answer what a deterministic baseline without a model would achieve and what measured gain justifies the model's latency and tokens, with evidence or a test plan. Otherwise note that there is no model step. A missing answer is a finding.
- **Alternatives.** Pick the most complete (1). On a tie, the simplest (5). If the top two are close, mark a taste decision.
- **Scope additions.** Inside the blast radius and under a day of agent-assisted work, approve (2). Outside it, defer to the TODO list (3). Duplicates, reject (4). Borderline at 3 to 5 files, mark a taste decision.

Before each run of the scope document's review loop, refresh the review input from the current working plan and reconcile it with the scope summary. Dispositions, counts, proposal IDs and references must match, deferrals must link to real TODO entries, and drift in the summary is fixed without changing decisions. Keep one fixed checkpoint of the plan from before the loop as the baseline for amendments, and never hand that old checkpoint to a reviewer as the current plan.

Outside prompt, in substance. Act as a CEO or founder advisor. Are the premises valid or assumed? Is this the right problem, or is there a reframing ten times more valuable? Which alternatives were dismissed too fast? Which competitive or market risks are unaddressed? Which scope decisions will look foolish in six months? Concrete harms only. Be adversarial, no compliments, only the strategic blind spots. An outside disagreement on a premise or scope decision for a valid strategic reason is a taste decision. Both reviewers agreeing that the owner's stated structure should change (merge, split, add, remove) is an owner challenge.

```text
CEO CONSENSUS TABLE
  Dimension                             In-tool  Outside  Consensus
  1. Premises valid?                     .        .        .
  2. Right problem to solve?             .        .        .
  3. Scope calibration correct?          .        .        .
  4. Alternatives explored enough?       .        .        .
  5. Competitive or market risks covered?.        .        .
  6. Six-month trajectory sound?         .        .        .
```

Required outputs. The reality rows with a complete check, not in scope, what already exists, the error and rescue registry, the failure modes registry, the dream state delta and the completion summary.

## Design phase (UI scope only)

- Cover every relevant design dimension (1).
- Structural issues such as missing states or a broken hierarchy are fixed automatically (5).
- Aesthetic issues are taste decisions.
- Align with the design system file when one exists and the fix is obvious.

Steps. Rate the plan's design completeness from 0 to 10, check the design system file and map existing patterns. Run both voices. The outside one also sees the CEO findings, while the in-tool one stays independent. Outside prompt, in substance. Does the information hierarchy serve the user or the developer? Are loading, empty, error and partial states specified or left to the builder's imagination? Is responsive behavior intentional? Are keyboard navigation, contrast and touch targets specified or only hoped for? Are the UI decisions specific or generic? Which ambiguities will haunt the builder? Be opinionated. Then produce a design scorecard and run each design pass, rating it 0 to 10 and deciding each issue, raising disagreements with both views. A disagreement with valid UX reasoning is a taste decision. The design method itself is in `ui-quality`.

## Developer experience phase (developer-facing scope only)

- Mode is polish.
- Persona. Infer it from the readme and docs and pick the most common developer type (6).
- Benchmark against competitors through a read-only search, or reference benchmarks when search is unavailable (1).
- Deliver the first moment of delight through the lowest-effort vehicle that reaches the competitive bar (5).
- Getting started always moves toward fewer steps (5).
- Error messages must meet a full contract (what happened, how to fix it, how to recover, a code, context, a trace, redaction of secrets, the right channel) (1).
- Naming of the API or CLI favors consistency over cleverness (5).
- Opinionated defaults against flexibility is a taste decision.

Outside prompt, in substance. You have never seen this product. How many steps and minutes from zero to a working hello world (target under 5 minutes)? Are errors actionable? Are API and CLI names guessable and defaults sensible? Can a developer find what they need in the docs in under 2 minutes, with complete copy-paste examples? Can they upgrade without fear? Judge it against three competitors.

```text
DX CONSENSUS TABLE
  1. Getting started under 5 minutes?   4. Docs findable and complete?
  2. API or CLI names guessable?        5. Upgrade path safe?
  3. Error messages actionable?         6. Dev environment friction-free?
```

Required outputs. The developer journey map, a first-person empathy narrative, a scorecard of eight dimensions, an implementation checklist and the time-to-hello-world assessment with its target. The developer experience method itself is in the engineering review files of this folder.

## Engineering phase (always last)

- Never reduce scope in this phase (2).
- Run both voices. The outside one sees the CEO, design and developer experience consensus summaries.
- Concrete security harms only.
- Architecture choices favor explicit over clever (5). An outside disagreement with a valid reason is a taste decision, and both voices agreeing on a scope change is an owner challenge.
- Include every relevant eval suite (1).
- Write the test plan to a file.
- Collect every earlier phase's deferred additions and write them to the TODO list.

Steps. Read the actual code the plan references, map each sub-problem to existing code, run the complexity check and write the reality rows. Build the consensus table (architecture sound, test coverage sufficient, performance risks with a budget or benchmark named, security threats covered, error paths handled, deployment risk manageable). Then the architecture diagram, code quality, a test review that maps every new flow, path and branch to existing or missing tests, and performance, where a hot path with no budget and no benchmark step is a finding.

Required outputs. Not in scope, what already exists, the architecture diagram, the test diagram and test plan file, the failure modes registry with critical gaps, the completion summary and the TODO updates. The engineering method itself is in the engineering review files of this folder.

## Accepted obligations

Each phase records what it accepted in one marked block in the review record. Each line is one requirement with all its conditions and the tests that verify it. No analysis, severity or verdict. With nothing accepted, write "None" and why the implementation stays unchanged. On a rerun, carry unchanged accepted requirements forward and never replace them with None. Earlier blocks are never edited. State replacements in the current block. Taste decisions stay provisional, and owner challenges keep the original requirements until the owner decides.

## Closing a phase

Read these steps afresh at every phase exit.

1. **Finish and save.** All required reads, outputs and writes are done and every reviewer has finished. A reviewer still running keeps the phase open. Unavailable or disabled voices get no completion credit. Note the wall time.
2. **Reconcile** accepted requirements into the phase's block.
3. **Build the close packet.** The full current implementation plan with accepted changes applied, plus the fixed checkpoint.
4. **Read the whole packet,** through to its end. Reading only the edited tail, or an older snapshot, does not count.
5. **Verify by meaning.** Compare the current plan with accepted decisions, source requirements, conditions, tests and required outputs. Byte counts, hashes, keyword searches and a sentence saying "read back" do not perform this review. Fix any omission, rebuild the packet and read it all again.
6. **Publish** the phase report as its own visible message.

```text
Phase 1 complete.
Outside review: completed, 4 concerns. In-tool review: completed, 6 issues.
Consensus: 3/6 confirmed; 2 disagreements go to the gate.
Passing to Phase 3 (design and developer experience skipped, no scope).
```

  For the developer experience phase, add the overall score and the time to hello world, observed and target. Write not applicable for consensus when a voice is missing.
7. **Move on** in the same turn. Never draft a later phase's review or outputs early. Headings and promises are not completion.

**After a context reset.** Reload the current phase's instructions and method, then reconcile saved files and sent messages separately. A verified phase with no announcement resumes at publication. A pending reviewer is waited for, not replaced. A phase whose reviewers were never launched finishes its groundwork first. Stale inputs go back to building the packet.

## Related

- [review-ceo-autoplan-gate.md](review-ceo-autoplan-gate.md), final gate. The audit trail, gate items and unattended rules that end the pipeline.
- [review-ceo-scope-modes.md](review-ceo-scope-modes.md), selective expansion. The mode the CEO phase uses.
- [review-ceo-outputs-and-report.md](review-ceo-outputs-and-report.md), outside voice. The single-review version of the independent challenge.
- [review-ceo-question-tuning.md](review-ceo-question-tuning.md), auto-decide. Standing rules for which questions skip the owner.
- [../split-work.md](../split-work.md), parallel reviewers. Running independent agents and merging their results.
- [../ui-quality.md](../ui-quality.md), design review. The design method behind the design phase.
- [../code-review.md](../code-review.md), engineering review. Reviewing architecture and tests in built code.
- [../split-work/orchestration-patterns.md](../split-work/orchestration-patterns.md), dual voices. Fan-out of independent reviewers and the merge step.
- [../brainstorm/second-opinion.md](../brainstorm/second-opinion.md), outside voice. Getting an independent cold read.
