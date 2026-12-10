# Engineering plan review: tests and failure modes

Section 3 of an engineering plan review. Trace every code path and user flow, rate the tests that exist, decide which new tests earn their place, and write the test plan and the failure table.

Keywords: test review, test plan, test coverage, coverage diagram, code paths, user flows, test gaps, test value, regression test, e2e or unit, eval, llm eval, test framework detection, failure modes, critical gap, silent failure, qa test plan, 테스트 계획, 테스트 커버리지, 회귀 테스트, 실패 모드, 사용자 흐름, 테스트 공백, 엣지 케이스, 테스트 검토

## Goal and limits

Every changed behavior is protected by a test that would catch a real regression. The number of tests is not a goal. This section names the tests each planned path needs. It does not write or run them.

- Required proof for a behavior the owner already approved is added without asking again.
- A new policy, a new framework or an optional deeper check is a decision. Its tests are pending until answered (see [review-eng-findings-and-decisions.md](review-eng-findings-and-decisions.md)).
- Run the five steps below once, after the scope challenge, architecture and code quality. Do not restart them.

Two terms. A targeted audit reviews named source and test files or a branch diff. A prototype is runnable code that exists today and that the plan refers to, never a proposed component.

## Find the test framework first

1. Read the project's agent instruction file (`CLAUDE.md`, `AGENTS.md` or similar) for a testing section with the test command and framework. If present, it wins.
2. Otherwise detect it. The markers are evidence, not commands to run.

```bash
[ -f manage.py ] && echo "runtime: python (django)"
{ [ -f pyproject.toml ] || [ -f pytest.ini ] || [ -f tox.ini ] || [ -f setup.cfg ] || [ -f requirements.txt ]; } && echo "runtime: python"
{ [ -f Gemfile ] || [ -f .rspec ]; } && echo "runtime: ruby"
[ -f package.json ] && echo "runtime: node"
[ -f go.mod ] && echo "runtime: go"
[ -f Cargo.toml ] && echo "runtime: rust"
[ -f pom.xml ] && echo "runtime: jvm (maven)"
{ [ -f build.gradle ] || [ -f build.gradle.kts ]; } && echo "runtime: jvm (gradle)"
ls jest.config.* vitest.config.* playwright.config.* cypress.config.* pytest.ini phpunit.xml 2>/dev/null
[ -f package.json ] && grep -q '"test"[[:space:]]*:' package.json && echo "script: npm test"
[ -f Makefile ] && grep -qE '^(test|check):' Makefile && echo "target: make test"
echo "test files: $(git ls-files | grep -cE '(^|/)(tests?|spec|__tests__)/|_test\.(go|py|rb)$|(^|/)test_[^/]+\.py$|\.(test|spec)\.[cm]?[jt]sx?$|_spec\.rb$|Test\.(java|kt)$')"
```

Checked in Git Bash on Windows against a small Node repository with a vitest config and a `test` script.

3. If nothing is found, say the framework is unknown and carry on with the diagram and the planned assertions. Proposing a new framework is a decision for step 5. Do not install a framework or write tests during the review.

## Step 1. Trace every code path

For each new feature, service, endpoint or component, follow the planned execution, not just the list of planned functions.

1. **Read first.** Where the plan rests on real source and test files, read them in one dedicated call before drawing anything, for example `cat -n src/f.ts && echo -- && cat -n test/f.test.ts`. Keep diffs, searches, config and git output in separate calls. Base the diagram on that read.
2. **Trace the data from each entry point** (route handler, exported function, event listener, component render) through every branch.
   - Where does the input come from? Request parameters, props, database, an API call.
   - What changes it? Validation, mapping, computation.
   - Where does it go? A database write, an API response, rendered output, a side effect.
   - What can go wrong at each step? Null or undefined, invalid input, network failure, an empty collection.
3. **Diagram the execution.** For each component in scope, show every function, every conditional branch (if and else, switch, ternary, guard clause, early return), every error path (try and catch, rescue, error boundary, fallback), every call into another function (and that function's own untested branches), and every edge case (null input, empty array, wrong type).

This map of everything that can run differently is the heart of the section. Every branch on it needs coverage that would catch a regression, whether by a new test, an extended test or a test that already exists.

## Step 2. Map user flows, interactions and error states

Code coverage alone misses how people use the thing.

- **User flows.** The sequence of actions that reaches this code, for example click Pay, form validates, API call, success or failure screen. Each step needs coverage.
- **Unexpected actions.** Double click or fast resubmit. Leaving mid-operation (back button, closed tab, another link). Submitting stale data (the page sat open for 30 minutes, the session expired). A slow connection (the API takes 10 seconds, what does the user see?). Two tabs on the same form.
- **Errors the user sees.** For each handled error, is there a clear message or a silent failure? Can the user retry, go back or fix the input, or are they stuck? What happens offline, on a 500 from the API, or with bad data from the server?
- **Empty, zero and boundary states.** Zero results, 10,000 results, a one-character input, a maximum-length input.

Add these to the diagram beside the code branches. An untested user flow is as much a gap as an untested if and else.

## Step 3. Check each branch against existing tests

Go through the diagram branch by branch, code paths and user flows alike, and search for a test that exercises each one.

- A function such as `processPayment()`. Look for `billing.test.ts`, `billing.spec.ts`, `test/billing_test.rb` and the like.
- An if and else. Look for tests of both the true and the false path.
- An error handler. Look for a test that triggers that exact error.
- A call into a helper with branches of its own. Those branches need tests too.
- A user flow. Look for an integration or end-to-end test that walks the journey.
- An unexpected action. Look for a test that simulates it.

Rate what you find.

| Rating | Meaning | Counts as coverage |
|---|---|---|
| `[***]` | Behavior with edge cases and error paths | Yes |
| `[**]` | Correct behavior, happy path only | Yes |
| `[*]` | Smoke or existence check, a trivial assertion such as "it renders" or "it does not throw" | Never |

### The test value bar

Propose or write a new test only when all four answers exist. Otherwise extend an existing test or drop the idea.

1. What observable behavior, invariant or independent contract does it protect?
2. What believable regression makes it fail?
3. Why does existing coverage miss that? Prefer adding a row to an existing table-driven test or a shared fixture over a near copy.
4. Does it need a seam in production code (an export, a flag, a wrapper, an injection hook) that no production caller needs? If so, test at the real boundary instead.

A test that breaks under a refactor that keeps behavior is testing the implementation. Rewrite it at the boundary that owns the behavior, unless exact output is the declared contract (golden files, prompt bytes, wire formats).

Give each proposed test a value card. Keep each field short, about 160 bytes.

```text
Value: protects=<behavior>; fails_when=<regression>; why_new=<what existing tests miss>; seam=none|<name>; no_claim=<what a green run does not prove>
```

The no_claim field says in one sentence what a pass does not prove and which fixtures or mocks stand in for what, for example `no_claim=provider accepts the refund (provider mocked, unit only)`, or `no_claim=none beyond protects`. It never excuses a required live check.

```text
Value: protects=refundPayment rejects an empty reason; fails_when=the reason guard is removed or inverted; why_new=billing.test.ts covers processPayment only; seam=none; no_claim=provider accepts the refund (provider mocked, unit only)
Rejected (covered elsewhere): "checkout renders". checkout.e2e.ts:15 already covers it, extend that test.
```

Two ratios summarize coverage. Strong coverage is paths with a `[**]` or `[***]` test divided by all paths, and it is the one that gates. Any coverage is paths with any test divided by all paths. Weak tests never count.

**Keep a test** that on its own enforces a public API, protocol, config, migration, storage, security, platform, default, prompt-byte, golden output, package, release or architecture contract. Being static or slow is no reason to delete it.

### Choosing the kind of test

| Choose | When | Mark on the diagram |
|---|---|---|
| Headless end-to-end | Flows across services, webhooks, CLIs, RPC or workers where a mock would hide the real failure (API, webhook, queue, worker, database), or payment, auth and external-service boundaries. Contracts about destructive or external effects, such as at most one charge or no message sent without consent. Drive the app in code against local stand-ins backed by a contract, such as an official local simulator, an OpenAPI, Pact or WireMock stub, or a stand-in bound to `127.0.0.1` on a free port | `[needs e2e] (headless)` |
| Browser end-to-end | Multi-step UI journeys where rendering, the DOM or navigation is the contract, such as sign up, verify, check out, or a double-click submit. Reserve Playwright, Cypress or Capybara for these | `[needs e2e] (browser)` |
| Eval | A model call whose output quality matters, or a change to prompt templates, system instructions or tool definitions | `[needs eval]` |
| Fast unit test | Parsers, serializers and pure functions. Auth and privacy guards, state machines, concurrency and races, storage invariants, assertions on external boundaries. Single-function edge cases such as null input or an empty array | none |

Never write white-box tests that choreograph mocks to assert how often or in what order private helpers were called.

### The regression rule

When a planned change puts existing behavior at risk and no test protects it, that coverage is a critical requirement. Carry forward an exact regression contract the owner already approved. Otherwise settle it with one dedicated question covering the behavior to keep, the intended changes and the assertions, then add the approved contract to the plan. Ask how to cover it, never whether to skip it, and never fold it into a question about test depth.

A proposed rewrite is a regression risk, not proof that something already broke. Name the callers and the behavior at risk, keep unchanged behavior unchanged, and list the intended differences.

## Step 4. Draw the coverage diagram

In a targeted audit, open the test review with this diagram. In a full plan review, put it inside the test section. Show code paths and user flows together.

```text
CODE PATHS                                         USER FLOWS
[+] src/services/billing.ts                        [+] Checkout
  ├── processPayment()                               ├── [*** tested] Complete purchase, checkout.e2e.ts:15
  │   ├── [*** tested] happy, declined, timeout      ├── [gap] [needs e2e] (browser) Double-click submit
  │   ├── [gap]        Network timeout               ├── [gap] [needs e2e] (headless) Webhook retry to order sync
  │   └── [gap]        Unsupported currency          └── [gap] Leave the page mid-payment
  └── refundPayment()                              [+] Error states
      ├── [** tested]  Full refund, :89                ├── [** tested] Card declined message
      └── [* tested]   Partial (no-throw only), :101   └── [gap] Network timeout message

Model call: [gap] [needs eval] Receipt summary prompt change

Coverage: 5/12 paths tested (42%) | code paths 3/5 (60%) | user flows 2/6 (33%)
Quality: ***:2 **:2 *:1 | gaps: 7 (2 e2e, 1 eval)
Legend: *** behavior, edges and errors | ** happy path | * smoke only
        [needs e2e] integration test | [needs eval] model-output eval
```

Avoid bare `[ ]` and `[x]` unless the block carries its own legend for them. Keep the headless and browser qualifiers on branch rows only.

If every path is covered, write "Test review: all new code paths have test coverage" and still do the model-call check and the test plan below.

**Model and prompt changes.** If the project lists file patterns for prompts or model calls, and the plan touches any of them, name the eval suites that must run, the cases to add and the baselines to compare against. Unapproved eval scope is one of the choices in step 5.

## Step 5. Add the missing tests to the plan

For each gap and any eval scope, write the requirement.

- The test file to create, following the existing naming.
- What it asserts, as specific inputs and expected outputs or behavior.
- Its kind, from the table above.
- Its value card.
- For a regression risk, mark it critical and name the behavior it protects.

A proposal that fails the value bar becomes "extend <existing test>" or is dropped with a one-line reason. Also list tests this plan makes obsolete. That list is only a proposal. Retiring a test later needs its own justification at build time.

Then decide each new or reopened choice, one at a time, and wait for each answer before applying that remedy or moving to performance.

## The test plan for QA

Write this artifact after the decisions, even if some choices are still unanswered (in a headless run, for example), and update it if a later answer changes the tests. Save it in the project's notes folder as `<user>-<branch>-eng-review-test-plan-<YYYYMMDD-HHMMSS>.md`, or present it labeled not persisted. Take the repository name from `git remote get-url origin`, or write local-only.

```markdown
# Test Plan
Generated by the engineering plan review on {date}
Branch: {branch}
Repo: {owner/repo}

## Affected Pages/Routes
- {URL path}, {what to test and why}

## Key Interactions to Verify
- {interaction} on {page}

## Edge Cases
- {edge case} on {page}
  Value: protects={...}; fails_when={...}; why_new={...}; seam=none; no_claim={...}

## Critical Paths
- {end-to-end flow that must work}
  Value: protects={...}; fails_when={...}; why_new={...}; seam=none; no_claim={...}

## Tests to Retire
- {existing test made obsolete and why, or none}

## Pending Decisions
- {unapproved test requirement and its ledger row, or none}
```

It tells a tester what to test and where, not how the code works. Give every edge case and critical path its value card. A later test audit can take the Tests to Retire list as its starting candidates.

## Failure modes

For each new path on the diagrams, name one realistic production failure and answer three questions. Is there a test for it? Is there error handling for it? Does the user see a clear error or does it fail silently?

| Path | Realistic failure | Test | Handled | User sees |
|---|---|---|---|---|
| Export worker writes file | Disk full mid-write | none | no | nothing, job looks stuck |
| Checkout submit | Double click sends two charges | e2e planned | idempotency key | one charge, one receipt |
| Webhook handler | Provider retries a delivered event | unit | dedupe by event id | nothing, correct |

A failure with no test, no handling and no visible error is a critical gap. Flag every one. The count of critical gaps goes into the completion summary and decides whether the review is clean. The strategy review's longer registry with rescue and logging columns is in [review-ceo-outputs-and-report.md](review-ceo-outputs-and-report.md).

## Related

- [review-eng-architecture-and-quality.md](review-eng-architecture-and-quality.md), diagrams. The flows these tests cover.
- [review-eng-outputs-and-report.md](review-eng-outputs-and-report.md), critical gaps. Where the failure count and test plan land in the report.
- [review-ceo-review-sections.md](review-ceo-review-sections.md), test review. The strategy review's test section and assertion check.
- [spec-writing.md](spec-writing.md), test seams. Naming seams in the spec.
- [../test-first.md](../test-first.md), regression test. Writing the failing test first when the plan is built.
- [../verify-work.md](../verify-work.md), verification. Running the tests and reading their output before calling work done.
- [../code-review.md](../code-review.md), test quality. Reviewing tests in the finished change.
- [../ui-quality.md](../ui-quality.md), user flows. Empty, error and loading states in the interface.
- [../experiment-loop.md](../experiment-loop.md), eval. Measuring model output against a baseline.
- [../code-review/correctness-and-edge-cases.md](../code-review/correctness-and-edge-cases.md), edge cases. The boundaries a test plan must cover.
- [../experiment-loop/eval-preregistration.md](../experiment-loop/eval-preregistration.md), eval. Writing down what an eval measures before running it.
