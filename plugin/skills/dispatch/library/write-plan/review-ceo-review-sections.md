# CEO review: the eleven review sections

The checklist a plan is reviewed against once scope and mode are agreed, from architecture and error paths to rollout, long-term cost and design intent.

Keywords: plan review sections, architecture review, error and rescue map, threat model, security review, data flow, shadow paths, edge cases, async ordering, race condition, code quality, test review, performance review, observability, rollout, rollback, reversibility, design review, 아키텍처 검토, 에러 처리 맵, 보안 위협 모델, 엣지 케이스, 성능 검토, 관측성, 배포 롤백, 테스트 검토

## How the sections run

- Evaluate sections 1 to 10 in full for every plan, whether it is strategy, a spec, code or infrastructure. Run section 11 when accepted work adds or changes screens, components, interactions, frontend frameworks, visible states, mobile behavior or the design system. Otherwise record "Section 11 skipped (no UI scope)".
- Say "No issues found" only when a section truly has zero findings, and add a sentence or two on what you examined.
- Never condense, abbreviate or skip a section because of the plan's type.
- Use the depth chosen at the start (see [review-ceo-premise-and-scope.md](review-ceo-premise-and-scope.md)). Strategy-only reviews use capability-level rows and "the implementation owner must prove that ..." notes. Implementation-ready reviews name the method or code path, its contract, its rescue and its test. For scope prioritization, use each section to decide inclusion and feasibility, and make diagrams show candidate boundaries, failure mechanisms, feasibility conditions and open risks.
- Resolve material blockers now and revisit priorities when new evidence changes them. Leave non-blocking implementation choices pending with an owner and the verification they need.
- Ask about each issue one at a time, never in a batch. Close every section with analyze, resolve, apply (see [review-ceo-decisions-and-approval.md](review-ceo-decisions-and-approval.md)) before the next.
- Report what is approved, what is verified and what is still unchosen. Finishing prioritization does not mean the implementation is ready.

## Before section 1, restate the current scope

Post a short scope update in chat. The selected mode with its reason and where the choice came from, each governing ledger row with its disposition and answer reference (including scope decisions made after the mode), and which work is accepted, deferred, rejected or pending. This is an update, not a second mode announcement. Do not ask about the mode again.

## Section 1. Architecture

Evaluate and draw.

- System design and component boundaries. Draw the dependency graph.
- Every new data flow, with a diagram of all four paths. Happy (data flows correctly), missing (input is null or absent), empty (input is present but zero-length), error (an upstream call fails).
- State machines. A diagram for every new stateful object, including impossible or invalid transitions and what prevents them.
- Coupling. What new coupling appears and is it justified? Draw dependencies before and after.
- Scaling. What breaks first at 10 times and at 100 times the load?
- Single points of failure. Map them.
- Security architecture. Auth boundaries, data access patterns, API surfaces. For each new endpoint or data change, who can call it, what they get and what they can change.
- Production failures. For each integration point, one realistic failure and whether the plan handles it.
- Rollback posture. If this ships broken, what is the rollback path and how long does it take?
- **Value test for artifacts about the work.** When the plan adds a status report, audit matrix, certificate, meta-report or conformance check that nothing consumes, ask who uses it, what decision or delivered behavior changes because it exists, why this is the smallest useful version and when it retires. An explicit owner request answers the first two and is recorded as the reason, but the last two still need answers. A credible, named preventive risk is a valid answer even without a past incident. Inventing a consumer to pass the test is the problem, not the answer. Product observability (dashboards, alerts and runbooks for the shipped system), user-facing docs and instructions that agents consume are product, not process artifacts, and are exempt.

Expansion modes also ask what would make this architecture obvious and elegant to a new engineer, and what infrastructure would turn it into a platform for later features. In selective expansion, check how accepted cherry-picks fit the architecture and flag any that add coupling or integrate badly. That is a chance to revisit them with new information.

Required diagram. The full system, showing new components and how they relate to existing ones.

## Section 2. Error and rescue map

This section catches silent failures. For strategy-only depth, map each retained capability, integration or data boundary that can fail. For implementation-ready depth, map every new method, service or code path that can fail. Use the same two tables either way.

```text
  METHOD/CODEPATH          | WHAT CAN GO WRONG           | ERROR CLASS
  -------------------------|-----------------------------|-----------------
  ImportService.run        | upstream API timeout        | TimeoutError
                           | upstream returns 429        | RateLimitError
                           | malformed JSON body         | JSONParseError

  ERROR CLASS        | RESCUED? | RESCUE ACTION          | USER SEES
  -------------------|----------|------------------------|------------------
  TimeoutError       | Y        | retry 2x, then raise   | "Service busy, try again"
  RateLimitError     | Y        | backoff and retry      | nothing (transparent)
  JSONParseError     | N  GAP   | none                   | 500 error  BAD
```

Rules.

- A catch-all handler (`except Exception`, `catch (Exception e)`, `rescue StandardError`) is a smell. Name the specific errors.
- Logging only a generic message is not enough. Log what was attempted, with which arguments, for which user or request.
- Every rescued error must do one of three things. Retry with backoff, degrade gracefully with a message the user can see, or re-raise with added context. Swallowing and continuing is almost never acceptable.
- For each gap (an error that should be rescued and is not), specify the rescue action and what the user should see.
- For calls to a language model, treat malformed output, empty output, output that parses but is invalid or invented, and a refusal as four separate failure modes.

## Section 3. Security and threat model

Count concrete harms only. Public exposure, unauthorized sends, leaked secrets, authorization or injection or denial-of-service holes, data loss or destructive actions, and account risk. No holds for vague reasons or unconfirmed policy. Analysis the owner authorized, on their own or internal records, through AI endpoints they already configured, is not public exposure. Still flag explicit opt-outs and product code that sends end users' data to unauthorized third parties.

Evaluate.

- Attack surface (endpoints, parameters, files, jobs) and input validation for null, empty, wrong type, oversized, unicode and embedded HTML or script.
- Authorization (scoping by user and role, insecure direct object references) and secrets (kept in environment variables only, and rotatable).
- Dependencies, data classification (personal data, payment data, credentials), injection (SQL, shell command, template, prompt injection into a model) and audit logging.

For each finding give the threat, its likelihood (high, medium, low), its impact (high, medium, low) and whether the plan mitigates it.

## Section 4. Data flow and interaction edge cases

Trace data and user interactions as an adversary would.

**Data flow.** For every new flow, draw the pipeline with its shadow paths, and say for each node what happens on each shadow path and whether a test covers it.

```text
INPUT ---> VALIDATION ---> TRANSFORM ---> PERSIST ---> OUTPUT
  |            |               |             |            |
  null/empty   invalid/long    exception     conflict     stale/partial
  wrong type                   timeout/OOM   duplicate    encoding
                                             lock
```

**Async ordering.** For flows that share mutable state.

1. Define the boundary. State the invariant and the exact caller and time window it covers. Draw one combined schedule with a column per operation and one for the shared state.
2. Exercise both orders. For each pair of overlapping awaits that can affect the invariant, show both completion orders. At each await, callback or job handoff, pause, let the competing operation finish, resume, then start a fresh consumer. Rule an order out only by naming the mechanism that prevents it.
3. Compare. Show the observed result against the invariant. The invariant is a requirement, not proof the code meets it. Separate diagrams, one lucky schedule, single-threaded execution and atomic calls do not prove ordering across awaits. An accepted exception needs its exact contract clause. Bounded damage is not enough.
4. Specify the regression proof. Test the relevant completion orders with controlled pause and release points. Relevant pairs are enough; all permutations are not needed.

**Interaction edge cases.** For every new interaction, fill a table of interaction, edge case, handled or not, and how. Include double click or stale submit, navigating away, timeout and retry, zero items, very many items and a list that changes underneath, and failed, duplicated or backlogged jobs. Each unhandled case is a gap with a specified fix.

## Section 5. Code quality

- Organization and module structure. Does new code fit the existing patterns?
- Duplicated behavior. If the same logic exists elsewhere, cite file and line. Code that only looks alike is no reason to extract.
- Naming. Are new classes, methods and variables named for what they do, not how?
- Error handling patterns. This section judges the patterns; section 2 maps the specifics.
- Missing edge cases. Null, empty, rate limits and timeouts, boundary values.
- Over-engineering, meaning abstractions for problems that do not exist yet.
- Under-engineering, meaning fragile happy paths and missing defensive checks.
- Branching. Flag any new method with more than five branches and propose a refactor.

## Section 6. Tests

Carry forward the coverage the owner already asked for or approved without asking again. For an open test-method choice or extra verification, name the regression existing tests would miss and resolve it through the decision procedure before prescribing it. An approved runtime contract alone does not choose extra verification.

Diagram every new thing the plan introduces. User flows, data flows, code paths, background or async work, integrations and external calls, and the error paths from section 2. For each item, answer these.

- Which kind of test covers it (unit, integration, system, end to end)?
- Does the plan include that test? If not, draft its heading within approved coverage and keep new proposals pending.
- What is the happy-path test, which specific failure does the failure test cover, and what is the edge-case test (null, empty, boundaries, concurrent access)?

For each behavior, complete an assertion check.

1. **Map the requirement.** Name the observable assertion, a wrong result it would reject, and what a green run does not prove, including which fixtures or mocks stand in for what. For example "does not prove the provider accepts it (provider mocked, unit only)", or "nothing beyond what it protects". Write this yourself, never ask the owner for it, and never let it excuse a required live check. Translate counts, conditions and quantifiers exactly. Never weaken an exact count to "at least".
2. **Reuse settled proof.** Picking an existing probe or spelling out a check that is already determined is implementation work, not a new approval. Verify the caller's path; coverage of a helper alone does not prove it. Honor risks the owner already accepted.
3. **Resolve real gaps.** Explain what the existing requirement fails to cover before calling a check missing. Ask separately only for an open behavior choice, a new outcome or an independent uncovered failure. Never silently add, defer or waive a missing behavioral assertion.

Ambition check, in every mode.

- Which test would make you confident shipping at 2am on a Friday?
- Which test would a hostile tester write to break this?
- What is the chaos test?

Also check the pyramid (many unit, fewer integration, few end to end, or inverted?), flag flaky tests that depend on time, randomness, external services or ordering, and require load tests for any hot or data-heavy path. If the plan changes prompts or model calls and the project lists eval suites for them, name which suites must run, which cases to add and which baselines to compare.

## Section 7. Performance

- N+1 queries. Does the plan preload or batch instead of querying in a loop, especially when walking associations through an ORM?
- Memory. For each new data structure, its maximum size in production.
- Indexes. Is there one for every new query?
- Caching. Should each expensive computation or external call be cached?
- Background jobs. Worst-case payload, runtime and retry behavior for each.
- Slow paths. The three slowest new paths and their estimated 99th percentile latency.
- Connection pools. New database, cache or HTTP connections and the pressure they add.

## Section 8. Observability and debuggability

New systems break, so make sure you can see why.

- Logging. Structured lines at entry, exit and each significant branch of every new path.
- Metrics. For each feature, which metric says it works and which says it is broken?
- Tracing. Trace IDs carried across new service or job hops.
- Alerts and dashboards. Which new alerts, and which panels on day one?
- Debuggability. If a bug is reported three weeks after launch, can you reconstruct what happened from the logs alone?
- Admin tooling. New operational tasks that need an admin screen or script.
- Runbooks. The operational response for each new failure mode.

Expansion modes also ask what observability would make this a joy to operate, including for accepted cherry-picks.

## Section 9. Deployment and rollout

- Migration safety. Is each new migration backward compatible and free of downtime? Does it lock tables?
- Feature flags. Should any part sit behind one?
- Rollout order. Migrate first, deploy second?
- Rollback. Step by step.
- The risk window. What breaks while old and new code run side by side?
- Environment parity. Was it tested in staging?
- Post-deploy checks. What to watch in the first five minutes and the first hour.
- Smoke tests. Which automated checks run right after deploy?

Expansion modes also ask what deploy tooling would make shipping this routine, and whether accepted cherry-picks change the deployment risk.

## Section 10. Long-term trajectory

- Debt introduced, in code, operations, tests and docs.
- Path dependency. Does this make later changes harder?
- Knowledge concentration. Is there enough written down for a new engineer?
- Reversibility, rated 1 to 5, where 1 is a one-way door and 5 is easy to undo.
- Ecosystem fit. Does it follow this repository's framework conventions?
- The one-year question. Will this be obvious to a new engineer in twelve months?

Expansion modes add what comes after launch (phase 2, phase 3) and whether the architecture supports it, and whether this creates capabilities other features can use. Selective expansion also looks back. Were the right cherry-picks accepted, and did any rejected one turn out to carry weight for an accepted one?

## Section 11. Design and user experience (UI scope only)

This is not a pixel audit; that belongs to `ui-quality`. It checks that the plan has design intent.

- Information architecture. What does the user see first, second and third?
- Interaction states. A table of feature against loading, empty, error, success and partial.
- Journey coherence. Storyboard the emotional arc.
- Generic-pattern risk. Does the plan describe stock patterns instead of specific choices?
- Alignment with the project's design system file, if it has one.
- Responsive intent. Is mobile planned or an afterthought?
- Accessibility basics. Keyboard navigation, screen readers, contrast, touch targets.

Expansion modes add what would make the interface feel inevitable, and which 30-minute touches would make users think someone thought of them.

Required diagram. The user flow with screens, states and transitions. With significant UI scope, recommend a dedicated design review of the plan before building, and a visual check of the rendered result after building.

## Two checks some reviewers split out

A shorter variant of this review lists database and API work as their own sections. Here they live inside sections 1, 3, 7 and 9, but check them explicitly.

- **Database and state.** New tables, indexes, migrations and query patterns, N+1 risk and data integrity constraints.
- **API design and contract.** New endpoints, request and response shapes, backward compatibility, versioning and rate limiting.

## Related

- [review-ceo-decisions-and-approval.md](review-ceo-decisions-and-approval.md), analyze resolve apply. How each section's findings are decided.
- [review-ceo-outputs-and-report.md](review-ceo-outputs-and-report.md), error and rescue registry. The registries and diagrams these sections feed.
- [review-ceo-scope-modes.md](review-ceo-scope-modes.md), expansion modes. Which extra questions each mode adds.
- [../code-review.md](../code-review.md), security review. Reviewing the built change.
- [../test-first.md](../test-first.md), test review. Writing the tests this section asks for.
- [../ui-quality.md](../ui-quality.md), design review. Interaction states and accessibility in depth.
- [../root-cause.md](../root-cause.md), error paths. Finding the cause when a mapped failure happens.
- [../ui-quality/accessibility-keyboard-and-focus.md](../ui-quality/accessibility-keyboard-and-focus.md), accessibility. Keyboard and focus checks behind section 11.
- [spec-quality-gate.md](spec-quality-gate.md), spec review. The executability check a spec passes before building.
