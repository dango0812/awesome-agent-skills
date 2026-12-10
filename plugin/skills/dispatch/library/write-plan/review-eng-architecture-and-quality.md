# Engineering plan review: architecture, code quality and performance

Sections 1, 2 and 4 of an engineering plan review, with the design-twice pass, the eight design red flags, the shared-code rubric and the performance checks.

Keywords: architecture review, system design review, component boundaries, coupling, data flow, single point of failure, design it twice, deep module, shallow module, information leakage, pass-through method, code quality review, shared code, extract helper, duplication, performance review, n+1 query, 아키텍처 리뷰, 설계 검토, 모듈 경계, 결합도, 코드 품질, 중복 제거, 공통 함수 추출, 성능 검토

## How each section runs

Run architecture, code quality, tests and performance in that order, after the scope challenge in [review-eng-scope-challenge.md](review-eng-scope-challenge.md). Tests have their own file, [review-eng-tests-and-failure-modes.md](review-eng-tests-and-failure-modes.md).

At the end of each section, in this order.

1. Every finding in the calibrated format, most severe first, or "No issues found". The format is in [review-eng-findings-and-decisions.md](review-eng-findings-and-decisions.md).
2. One question per new or reopened choice, each answered before the next.
3. A line of dispositions. Each finding marked accepted, rejected, deferred or pending, with its question number or answer.

Start the next section only when nothing in this one is waiting for an answer.

## Section 1. Architecture

Look at each of these.

- **Boundaries.** Components, their dependencies and how tightly they are coupled.
- **Data flow.** Where data enters, where it is transformed and stored, bottlenecks, how it scales, and every single point of failure.
- **Security.** Authentication, data access and API boundaries, judged by concrete harm. Public exposure, an unauthorized external send, a leaked secret, a destructive action, risk to an account. Do not invent a hold out of vague caution. Product code that exposes private data, leaks a secret or sends end users' data to an unauthorized third party is always a finding.
- **Diagrams.** Which key flows need a text diagram, in the plan or next to the code.
- **One realistic production failure** for every new path or integration, and whether the plan handles it. These feed the failure table in the tests file.
- **Distribution.** For a new artifact, how it is built, published and updated, and whether that pipeline is in this plan or deferred.

### Two shapes before one (design it twice)

Run this only when the plan adds a new module, service, package or boundary, meaning a public surface other code calls. Otherwise say so in one line.

**Get a second shape.** A plan with one design usually took the first shape that worked in the author's head. Before judging it, require a second shape that differs in structure, not in detail. Another owner for the state, another split of responsibilities, another place for the boundary. A local fix inside the first shape does not count. When the plan offers none, sketch one yourself in about five lines, types and signatures only, with bodies left as not implemented, and record it as the alternative.

**Compare on depth.** For each shape, ask how much behavior and policy it hides behind how small a public surface. Prefer the shape that hides more behind less. A deep module is not a deep call chain. A chain spreads understanding across many layers, while a deep module gathers it behind one interface.

**Screen the chosen shape for eight red flags** before section 1 closes. Assume the next contributor is an agent that sees only the files it opened, copies the nearest example and takes the shortest path that compiles. Prefer the design where a change that looks right from one file is right for the whole repository. A flag is a finding with a file or symbol and a reason to change the shape, never a vague request for care.

| Red flag | What it looks like | The usual fix |
|---|---|---|
| Shallow module | A big interface over little hidden work. Several calls per operation, options that expose internal stages | Merge the stages behind one call with sensible defaults |
| Information leakage | One decision (a data format, a policy, a wire or storage detail) lives in more than one module. Re-exported transport types count | Parse outside data into domain types at the boundary and keep the decision in one place |
| Temporal decomposition | Modules split by execution order (load, validate, transform, save) instead of by the knowledge they own | Regroup by knowledge, so one module owns a format end to end |
| Pass-through method | A function that forwards the same arguments to another with the same shape | Remove it, or move the responsibility so it adds something |
| Split ownership | Two modules write the same state or each keep a copy, and an agent editing one cannot see the other | One owner per piece of state, everyone else asks it |
| Two ways to do one task | An agent copies whichever one it meets first | Keep one, move the callers and delete the rest in the same change |
| Importable internals | The shortest path that compiles imports them, so they become interface by accident | Make an outside import fail the build (export maps, package boundaries, lint rules) |
| Hand-synced list | The same items kept in two places, and an agent that sees one edits one | Derive the second list from the first, or fail the build when they differ |

Record under architecture both shapes, the pick, the depth argument for it, and each flag with its fix.

A small example of the depth comparison.

```text
Shape A (as planned)                  Shape B (second shape)
  RateLimiter.load(config)              RateLimiter.check(key) -> Decision
  RateLimiter.countFor(key)               (loads config lazily, counts,
  RateLimiter.compare(count, limit)        compares and records inside)
  RateLimiter.record(key)
  4 public calls per request            1 public call per request
  callers know the algorithm            callers know only allow or deny
Pick B. It hides the counting policy behind one call, so a new caller cannot get the order wrong.
```

## Section 2. Code quality

Look at each of these.

- How the code is organized and how modules are structured.
- Chances to share code across the target and its callers, judged with the rubric below. Do not sweep history or pull requests for duplicates on their own, and do not set a quota. Check what proposed callers assume against the interfaces that exist.
- Missing error handling and missing edge cases, named explicitly.
- Technical debt, fragility and needless complexity, judged by the engineering preferences.
- Whether the text diagrams in the files the plan touches are still accurate.

### Shared-code rubric

1. **Prove the callers.** Require at least two real, first-party source locations, with function names and lines. Code already added or uncommitted counts. Only a plan review may count proposed callers, and they must be labeled as assumptions apart from existing source. Similar names or formatting do not prove equal behavior. Generated and third-party copies are never callers and never count toward savings. Follow a generated copy back to the template that produces it. An existing dependency is still a valid thing to reuse.
2. **Reuse before you extract.** Look at existing libraries and helpers first. Compare behavior, inputs, outputs, error handling, side effects, security needs, dependencies and the runtime or deployment boundary. Keep the differences callers need. Do not bridge two languages or two separately deployed systems without a practical shared contract.
3. **Keep the helper small.** Name where it lives, its contract, the callers to migrate and the smallest order of adoption. Avoid helpers with many options and avoid coupling unrelated parts. Point to existing tests or proven use, say which tests will cover the shared contract and each caller's integration, and describe what breaks for everyone if the helper fails.
4. **Count the whole change.** Name the blocks removed and what replaces them. Give implementation lines removed, added and saved, then the totals with tests and integration. Savings equal removed minus added. Count moved code on both sides, leave out generated and vendored lines, use ranges when unsure, and never count one removal twice across two opportunities. Say when tests or integration may make the total grow.
5. **Rank what is worth doing.** Favor reliability gains and total net savings first, then low risk in adoption and testing. Prefer proven code that several callers already use. Recent activity breaks ties between equal benefits but is never evidence by itself. Explain any choice built on old code. Reject look-alikes whose contracts differ, and any extraction whose benefit does not pay for the abstraction.

An extraction is always its own decision. Approving the scope does not approve an extraction. For an accepted extraction, the tests section audits the shared-contract tests (behavior, errors, side effects, boundaries) and each migrated caller. A rejected extraction still needs tests for any real defect the duplicated code carries.

Example of a counted opportunity.

```text
Opportunity: parseDateRange in reports/filters.ts:40 and export/query.ts:112
Callers proven: 2 existing (lines cited), 1 proposed (plan step 4, assumption)
Contract differences: export accepts open-ended ranges, reports does not; keep as an option? No, reject open-ended in reports at the call site
Implementation lines: removed 38, added 22, saved 16
With tests and integration: removed 38, added 61, net growth 23 (new shared-contract tests)
Blast radius: both report filters and CSV export fail together on a parsing bug
Verdict: worth it for reliability (two divergent bugs fixed once), not for line count
```

## Section 4. Performance

Look at each of these.

- Database access patterns, N+1 queries above all.
- Memory use, and the largest size each new structure can reach.
- Caching chances and their invalidation.
- Slow or complex paths.

On any path that runs per request or inside a loop, check for queries in loops, unbounded queries or caches, missing indexes, loading whole files into memory, and blocking calls with no timeout. Give each finding its scale (rows, requests per second, bytes) or mark the scale unknown. Never invent a benchmark number. For a claimed speedup, see the perf-table and units rows in the scope challenge.

| Check | Question to ask the plan |
|---|---|
| Query in a loop | Does any loop issue a query per item? Batch or preload instead |
| Unbounded read | Is there a limit, a page size or a stream on every read that can grow? |
| Index | Does every new filter or join have an index, checked against the schema? |
| Whole-file load | Is a file read whole when it could be streamed? What is its largest size? |
| Blocking call | Does every network or disk call on a hot path have a timeout and a failure path? |
| Cache | What is cached, for how long, how is it invalidated, and how large can it grow? |

## Diagrams the review asks for

Draw every non-trivial flow, state machine and pipeline as text diagrams in the plan. Name files where a complex model, service or state needs a diagram in a comment next to the code. Section 2 checks that diagrams in touched files are still accurate, and a stale one is a finding.

```text
  request ──> validate ──> enqueue job ──> 202 Accepted
                 │              │
                 │ invalid      │ queue down
                 v              v
              400 + field    503 + retry-after   (user sees a clear error)
  worker ──> fetch rows ──> write file ──> notify
                 │               │
                 │ timeout       │ disk full
                 v               v
              retry x3       mark failed, alert   (silent unless notify fails too)
```

Each branch in a diagram later gets a test or is marked as a gap in the test review.

## Related

- [review-eng-tests-and-failure-modes.md](review-eng-tests-and-failure-modes.md), failure modes. The test review and the failure table that use these diagrams.
- [review-eng-findings-and-decisions.md](review-eng-findings-and-decisions.md), findings. How to score and decide each finding.
- [review-ceo-review-sections.md](review-ceo-review-sections.md), architecture review. The strategy review's eleven sections, including error maps and rollout.
- [task-breakdown-and-sizing.md](task-breakdown-and-sizing.md), modules. Splitting the chosen shape into tasks.
- [../lean-code.md](../lean-code.md), needless complexity. Keeping the change small and the abstraction honest.
- [../code-review.md](../code-review.md), code quality. Reviewing the built code against the same flags.
- [../split-work.md](../split-work.md), boundaries. Parallel work needs clean module boundaries.
- [../code-review/correctness-and-edge-cases.md](../code-review/correctness-and-edge-cases.md), edge cases. Finding the inputs and boundaries that break a diff.
