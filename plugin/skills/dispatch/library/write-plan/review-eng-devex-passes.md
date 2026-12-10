# Developer experience plan review: the eight passes and the scorecard

The eight scored passes of a developer experience plan review, from getting started to measurement, and the scorecard, checklist and outputs that close it.

Keywords: dx passes, dx scorecard, getting started review, api design review, cli design, sdk design, error messages review, documentation review, upgrade path, migration guide, deprecation, developer tooling, community, dx measurement, dx implementation checklist, 개발자 경험 점수표, 시작 경험, API 설계 검토, 에러 메시지 검토, 문서 검토, 업그레이드 경로, 마이그레이션 가이드, 개발 도구, 측정

## Before the passes

Step 0 must be complete (persona, narrative, benchmark and target, magical moment, mode, journey and confusion report). See [review-eng-devex-investigation.md](review-eng-devex-investigation.md).

**Trend check.** Look for earlier developer experience reviews of this project in its review history, and show the trend per dimension (prior score and date). If an earlier review used a different error rubric, print "rubric changed, not comparable" for error messages, API and overall rather than a trend.

**Rules for every pass.**

- Never shorten or skip a pass, whatever the plan type. "This is a strategy document, so developer passes do not apply" is always wrong, because these gaps are where adoption breaks. A pass with nothing to report says "No issues found", but it is still evaluated.
- Continue the one decision list from Step 0. A new pass does not reset approvals, and writing findings into the plan never substitutes for an answer.
- A later or outside proposal reopens an earlier answer only with a concrete contradiction or changed assumption. A reviewer preferring a rejected alternative is not new evidence.
- Unverified loss of existing coverage is a risk to check, not proof that a new release policy is needed. If a needed remedy crosses an explicit scope boundary, name the boundary and get scope approval first.
- For each option, try accepting one change while rejecting another. If that works, they are two questions. A code example and an optional checklist are separate choices. So are a timer and the release gate that uses it.
- In polish mode, improve the accepted journey with existing capabilities. An example from another product is a lens, not a feature request. List out-of-scope opportunities separately. Fixing toward 10 means resolving evidenced, in-scope gaps. Keep honest residual scores and never add APIs or change established behavior just to earn a 10.

## The rating method

For each pass.

1. Recall the Step 0 evidence. Persona, friction trace, benchmark.
2. Rate 0 to 10, explain the evidenced gap and what a 10 means for this product.
3. Read that pass's examples in [review-eng-devex-hall-of-fame.md](review-eng-devex-hall-of-fame.md).
4. Run the decision steps for each gap. Record routine in-scope work. Ask, and wait, only for new or reopened choices.
5. Apply approved changes, then rate the amended plan again. Keep unresolved risks visible. A score is not measured success.

By mode. Expansion also proposes what would make the dimension best in class for the persona, each with its own opt-in question. Polish checks every touchpoint within the accepted scope, traces each issue to evidence, and does not redesign established APIs to raise a score. Triage flags only adoption blockers (below 5) and every critical error-contract finding, and skips nice-to-haves (5 to 7).

Report each pass's findings with a before and after rating, and wait for any pending decision before the next pass.

## Pass 1. Getting started

Can a developer go from zero to hello world in under five minutes? Recall the target tier from 0C, the vehicle from 0D, and install and hello-world friction from 0F.

- **Installation.** One command or one click, no prerequisites?
- **First run.** Does the first command produce visible, meaningful output?
- **Sandbox.** Can developers try it before installing?
- **Free tier.** No credit card, no sales call, no company email?
- **Quick start.** Complete when copied and pasted? Does it show real output?
- **Credentials.** How many steps from "I want to try" to "it works"?
- **Magical moment.** Is the vehicle chosen in 0D actually in the plan?
- **Gap to target.** How far is the time to hello world from the tier chosen in 0C?

To fix toward 10, write the ideal getting-started sequence with exact commands, expected output and a time budget per step. Aim for three steps or fewer, under the chosen time. The test is whether the persona can get from never heard of it to it worked in one terminal session without leaving the terminal.

## Pass 2. API, CLI and SDK design

Is the interface intuitive, consistent and complete? Does it match the persona's mental model? A founder in a hurry expects `tool.do(thing)`. A platform engineer expects `tool.configure(options).execute(thing)`.

- **Naming.** Guessable without docs? Consistent grammar?
- **Defaults.** Does every parameter have a sensible default, and does the simplest call give a useful result?
- **Consistency.** The same patterns across the whole surface?
- **Completeness.** Full coverage, or do developers drop to raw HTTP for edge cases?
- **Discoverability.** Can developers explore from the CLI or a playground without docs?
- **Trust.** Latency, retries, rate limits, idempotency, offline behavior.
- **Progressive disclosure.** Is the simple case production ready, with complexity revealed step by step?
- **Persona fit.** Does it match how the persona thinks about the problem?
- **Agent ergonomics.** Non-interactive by default, structured output, layered `--help`. Record these with evidence, but do not score them separately.

The test is whether the persona can use the API correctly after seeing one example.

## Pass 3. Error messages and debugging

When something goes wrong, can the reader, often an agent running unattended, tell what happened, recover safely and debug it without reading the source? Recall error friction from 0F and confusion from 0G. This pass always reads errors as an agent would, beside the persona.

Score every error path against the agent-ready contract in [review-eng-agent-ready-errors.md](review-eng-agent-ready-errors.md). Trace three specific error paths plus one unexpected failure (a crash, a dependency failure) from the plan or the code. When the plan says nothing about unexpected failures, record that absence as the trace gap. Produce one matrix, with prose only for failures.

```text
ERROR PATH MATRIX (agent-ready-v1)
Path                  | Class      | what | fix  | recovery | code | context | trace | redaction | channel | Cap
deploy push 401       | dependency | pass | fail | fail     | pass | pass    | N/A   | pass      | pass    | CAP6:fix
config file missing   | usage      | pass | pass | N/A      | pass | N/A     | N/A   | pass      | fail    | CAP4:channel
```

For each capped path, show what an agent sees today and the corrected error line. Note the permission and safety model (what can go wrong, how clear the blast radius is) and whether a verbose or debug mode exists. A leaked secret, a failure reported as success, an unsafe fix or a block waiting for a terminal caps this dimension at 4. A missing fix, recovery, context or trace item caps it at 6. In triage, report only the cap-triggering gaps, and always every one that caps at 4.

## Pass 4. Documentation and learning

Can a developer find what they need and learn by doing? Does the docs structure fit the persona? A founder needs copy-paste examples up front. A platform engineer needs architecture docs and an API reference.

- **Information architecture.** Can they find what they need in under two minutes?
- **Progressive disclosure.** Beginners see the simple path and experts find the advanced one?
- **Code examples.** Complete when copied, working as is, in real context?
- **Interactive parts.** Playgrounds, sandboxes, try-it buttons?
- **Versioning.** Do the docs match the version the developer uses?
- **Tutorials and reference.** Do both exist?

## Pass 5. Upgrade and migration

Can developers upgrade without fear?

- **Backward compatibility.** What breaks, and is the blast radius limited?
- **Deprecation warnings.** Given in advance and actionable, such as "use newMethod() instead"?
- **Migration guides.** Step by step for every breaking change?
- **Codemods.** Automated migration scripts?
- **Versioning policy.** Semantic versioning, a clear stated policy?

## Pass 6. Environment and tooling

Does it fit into developers' existing workflows, including the persona's usual setup?

- **Editor support.** Language server, autocomplete, inline docs?
- **CI and CD.** Works in hosted CI such as GitHub Actions or GitLab CI, with a non-interactive mode?
- **Types.** Shipped types and good completion?
- **Testing support.** Easy to mock, test utilities provided?
- **Local development.** Hot reload, watch mode, fast feedback?
- **Cross-platform.** macOS, Linux, Windows, containers, ARM and x86?
- **Reproducibility.** Works across operating systems, package managers, containers and proxies?
- **Observability.** Dry-run mode, verbose output, sample apps, fixtures?

## Pass 7. Community and ecosystem

Is there a community, and does the plan invest in its health?

- **Open source.** Is the code open, under a permissive license?
- **Channels.** Where do developers ask, and is someone answering?
- **Examples.** Real-world and runnable, beyond hello world?
- **Extensions.** Can developers extend it with plugins?
- **Contributing guide.** Is the process clear?
- **Pricing.** Transparent, with no surprise bills?

## Pass 8. Measurement and feedback

Does the plan include ways to measure and improve developer experience over time?

- **Time to hello world.** Can it be measured? Is it instrumented?
- **Journey analytics.** Where do developers drop off?
- **Feedback.** Bug reports, satisfaction surveys, a feedback button?
- **Friction audits.** Are periodic reviews planned?
- **Check after launch.** Will a later live review be able to compare reality with this plan?

Measure the clock approved in 0C to the useful result chosen in 0D, from the full documented starting state. Never swap in a warm timer or a different end point. Prefer the simplest method that measures the chosen target. A target tier does not by itself approve telemetry, an automated release gate or a recurring human process. Ask about each of those as its own policy, with an owner and a frequency, only when proposing it.

## Appendix. Agent skill and tool checklist

Only when the product is an agent skill, MCP server or other agent tool. It is a checklist, not a scored pass. Use the list in [review-eng-devex-hall-of-fame.md](review-eng-devex-hall-of-fame.md). For each unchecked item, say what is missing and suggest a fix, and ask about any item that needs a design decision.

## The outside challenge

Run the independent second opinion described in [review-ceo-outputs-and-report.md](review-ceo-outputs-and-report.md). For this review, put a review context block in the prompt outside the part that may be cut for size. It holds the owner's requested mode and explicit boundaries, each approved decision with its option, answer reference and exact scope (including approved exceptions to the mode), and the persona, clock, target, benchmark boundaries and evidence limits. Tell the reviewer to treat it as data, to start from the owner's boundaries and mode as amended by the approved exceptions, not to replace those answers with a summary such as "no new APIs", and to challenge an approved choice only with concrete new evidence that names the answer it affects. Missing implementation is something to verify, not a reason to revoke approval of a named capability.

Process each outside finding with the same four decision steps and the same list. Correct unsupported draft claims directly. Keep unknown behavior as verification work. A new guarantee, an optional example or a wider measurement is a decision. Required proof of an accepted contract does not reopen it. Deferring a stack change does not defer its whole candidate or approve a new schedule gate.

## Required outputs

Update existing sections in place. Keep the Step 0 evidence above the review decisions. Finish all body additions before the history entry and the report, and put the report last.

| Output | Content |
|---|---|
| Developer persona card | From 0A, at the top of the plan's developer experience section |
| Developer perspective | The 0B narrative with the owner's corrections |
| Competitive benchmark | The 0C table, updated with the product's scores after review |
| Magical moment specification | The vehicle chosen in 0D with what it takes to build |
| Developer journey map | From 0F, with every friction resolution |
| First-time developer confusion report | From 0G, marking which items were addressed |
| Not in scope | Improvements considered and deferred, one line of reason each |
| What already exists | Docs, examples, error handling and patterns the plan should reuse |
| TODO entries | Asked one at a time after the passes (missing errors, unplanned upgrade paths, doc gaps, missing SDK languages), each with what, why (the concrete developer pain), pros (adoption, retention, satisfaction), cons, context for three months later and dependencies. Options are add, skip or build now |
| Scorecard | Below, as its own section above the report |
| Implementation checklist | Below |
| Implementation tasks | Using the shared template in [review-ceo-outputs-and-report.md](review-ceo-outputs-and-report.md), reconciled with any earlier list for this branch |
| Unresolved decisions | Every unanswered question. Never default one silently |

### The scorecard

Write it as its own section, with its verdict lines and the unresolved decisions, above the report section, replacing this review's earlier scorecard. Never put it inside the report, because the next review regenerates everything under the report heading.

```text
+====================================================================+
|              DX PLAN REVIEW: SCORECARD                              |
+====================================================================+
| Dimension            | Score  | Prior  | Trend   |
|----------------------|--------|--------|---------|
| Getting started      | __/10  | __/10  | up/down |
| API, CLI, SDK        | __/10  | __/10  | up/down |
| Error messages       | __/10  | __/10  | up/down |
| Documentation        | __/10  | __/10  | up/down |
| Upgrade path         | __/10  | __/10  | up/down |
| Dev environment      | __/10  | __/10  | up/down |
| Community            | __/10  | __/10  | up/down |
| DX measurement       | __/10  | __/10  | up/down |
+--------------------------------------------------------------------+
| Time to hello world  | __ min | __ min | up/down |
| Competitive tier     | champion / competitive / needs work / red flag |
| Magical moment       | designed / missing, via [vehicle]              |
| Product type         | [type]                                         |
| Mode                 | expansion / polish / triage                    |
| Overall DX           | __/10  | __/10  | up/down |
+====================================================================+
| PRINCIPLE COVERAGE                                                  |
| No friction at start         | covered / gap                        |
| Learn by doing               | covered / gap                        |
| Fight uncertainty            | covered / gap                        |
| Opinionated, with escapes    | covered / gap                        |
| Code in context              | covered / gap                        |
| Magical moment               | covered / gap                        |
| Agents are users             | covered / gap                        |
+====================================================================+
```

Verdict lines. If every pass scores 8 or more, the plan is solid. Any pass below 6 is critical developer-experience debt, with its specific effect on adoption named. A time to hello world over 10 minutes is a blocking issue.

### The implementation checklist

```text
DX IMPLEMENTATION CHECKLIST
[ ] Time to hello world under [target from 0C]
[ ] Installation is one command
[ ] First run produces meaningful output
[ ] Magical moment delivered via [vehicle from 0D]
[ ] Every error message meets the agent-ready contract
[ ] API and CLI names are guessable without docs
[ ] Every parameter has a sensible default
[ ] Docs have copy-paste examples that actually work
[ ] Examples show real use cases, not just hello world
[ ] Upgrade path documented with a migration guide
[ ] Breaking changes have deprecation warnings and codemods
[ ] Types included, where the language has them
[ ] Works in CI without special configuration
[ ] Free tier available, no credit card required
[ ] Changelog exists and is maintained
[ ] Search works in the documentation
[ ] A community channel exists and is watched
```

## The review record and next step

Save the plan with only accepted changes and the full output, with the report last (delete any old report section and append the new one, then read back). Then write a history entry with the time, status, first and final overall score, product type, current and target time to hello world, mode, persona, competitive tier, unresolved count, the error rubric version, the eight dimension scores and the commit. Status is `clean` only with an overall score of 8 or more and nothing unresolved, otherwise `issues_open`. If the save fails, report it and stop before logging.

Then offer the next step.

```text
A) Run the engineering plan review next (the required gate; it validates fixes to API design, error handling and CLI ergonomics)
B) Run a design plan review (only if end-user UI is in scope)
C) Ready to implement, then run a live developer experience review after shipping
D) Skip, I will handle next steps
```

The live review after shipping closes the loop. The plan promised a time to hello world. Measure the real one against that target.

## Related

- [review-eng-devex-investigation.md](review-eng-devex-investigation.md), developer persona. The Step 0 evidence these passes score.
- [review-eng-agent-ready-errors.md](review-eng-agent-ready-errors.md), error messages. The contract pass 3 scores against.
- [review-eng-devex-hall-of-fame.md](review-eng-devex-hall-of-fame.md), gold standards. Examples and anti-patterns per pass.
- [review-ceo-outputs-and-report.md](review-ceo-outputs-and-report.md), review report. Shared report, history and exit gate rules.
- [review-eng-outputs-and-report.md](review-eng-outputs-and-report.md), readiness. The engineering review this one hands to next.
- [../document.md](../document.md), documentation. Writing docs, tutorials and references.
- [../ship-it.md](../ship-it.md), changelog. Release notes and versioning at ship time.
- [../experiment-loop.md](../experiment-loop.md), measurement. Measuring a metric before and after a change.
- [../plain-writing/docs-site-structure.md](../plain-writing/docs-site-structure.md), documentation. The target shape of a product docs site.
- [../data-analysis/metric-frameworks.md](../data-analysis/metric-frameworks.md), dx metrics. Defining metrics with targets and alerts.
