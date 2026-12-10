# Ship coverage audit

How to audit, before shipping, whether every changed code path and user flow is protected by a test that would catch a real regression, write the missing tests within a fixed allowance, prove regression tests red first, and apply a coverage gate without lowering it.

Keywords: coverage audit, test coverage, code paths, user flows, coverage diagram, missing tests, generate tests, regression test, base control, coverage gate, minimum coverage, target coverage, weak tests, value card, e2e decision, 커버리지, 테스트 커버리지, 커버리지 감사, 누락된 테스트, 회귀 테스트, 테스트 생성, 커버리지 기준

## When to open this

Open it at step 7 of the ship flow in [ship-preflight.md](ship-preflight.md), after the suites pass in [ship-tests.md](ship-tests.md). The aim is that every changed behavior has a test that would fail if it broke. The number of tests is not the aim. Judge what the diff actually does, not what the plan said it would do.

## Who runs it

A fresh reviewer gives a read not anchored on the author's. Hand the audit to a subagent and wait for it to finish, or run it yourself when you cannot spawn one. Give it the base, the test command and framework decision from step 4, the paths and commands it may use, the gaps left from an earlier pass, how many generation passes are used, and the coverage settings below. It must not commit or push. It returns open decisions to you instead of asking anyone.

If it fails, returns invalid output or does not finish in about 10 minutes, stop it, confirm it stopped, then run the same audit yourself. The fallback recovers the audit. It never passes or skips the gate. Keep partial results marked incomplete.

## Limits

- At most 2 generation passes per ship run, counted before each pass starts, including a failed pass or one that wrote nothing. A rerun of the step never resets the count. A read-only reassessment uses no pass.
- At most 30 code paths in the trace.
- At most 5 new or extended tests per pass, unless the project sets another number. Extending an existing test uses one slot. Rejecting a proposal uses none.
- About 2 minutes of exploration per test.
- With no generation allowance left, the audit only lists proposals.

## Before you start

Find the framework the same way as step 4. With none, and setup declined in step 4, draw the diagram only and write "Test generation skipped, no test framework configured." Do not restart the bootstrap here.

Count test files for the PR body.

```bash
git ls-files | grep -cE '(\.test\.|\.spec\.|_test\.|_spec\.)'
```

A diff that changes only tests has no new application paths. Report the audit as skipped, with no percentage and no gaps.

Clear scratch worktrees an interrupted run left behind, before the first base control.

```bash
git worktree prune
git worktree list
```

## 1. Trace every changed code path

Use `git diff origin/<base>`, which includes uncommitted tracked changes, and read relevant untracked files too.

1. Read each changed file in full, not only the hunk. Read the source and its test files in one dedicated pass before you draw anything.
2. Trace the data from each entry point, such as a route handler, an exported function, an event listener or a component render, through every branch.
   - Where does the input come from? Request parameters, props, the database, an outside call.
   - What changes it? Validation, mapping, computation.
   - Where does it go? A database write, a response, rendered output, a side effect.
   - What can go wrong at each step? Null, invalid input, a network failure, an empty collection.
3. Diagram each changed file.
   - Every function added or changed.
   - Every branch. If and else, switch, ternary, guard clause, early return.
   - Every error path. Try and catch, rescue, error boundary, fallback.
   - Every call into another function, and that function's own untested branches.
   - Every edge. Null input, an empty array, a wrong type.

Every branch in the diagram needs a test that would catch a regression there. The value bar below decides whether that is a new test, an extension of an existing one, or already covered.

## 2. Map user flows and the errors a user sees

Code coverage misses how people use the feature. For each changed feature, add to the same diagram:

- The journey. The sequence of actions that reaches this code, such as click Pay, the form validates, the call goes out, a success or failure screen. Each step needs coverage.
- Unexpected actions. A double click or rapid resubmit. Navigating away mid-operation (back, close tab, another link). Submitting stale data after the page sat open for 30 minutes or the session expired. A slow connection where the call takes 10 seconds. Two tabs on the same form.
- Errors a user sees. A clear message or a silent failure? Can they retry, go back or fix the input, or are they stuck? What happens with no network, a 500, or bad data from the server?
- Empty and boundary states. Zero results, 10,000 results, one character, the maximum length.

A user flow with no test is as much a gap as an untested branch.

## 3. Check each path against the tests

For each path and flow, search for a test that drives it.

- A function such as `processPayment()`. Look for `billing.test.ts`, `billing.spec.ts`, `test/billing_test.rb`.
- An if and else. A test for both sides.
- An error handler. A test that triggers that exact error.
- A called helper with its own branches. Tests for those branches too.
- A user flow. An integration or end-to-end test that walks the journey.
- An unexpected action. A test that simulates it.

Rate each test you find.

| Rating | Meaning | Counts as coverage |
|---|---|---|
| Three stars | Behavior with edge cases and error paths | Yes |
| Two stars | Correct behavior on the happy path only | Yes |
| One star | Smoke or existence check, a trivial assertion such as "it renders" or "it does not throw" | No, weak |

Rate only tests reachable from changed paths. Do not rate tests you wrote in this pass. They count as weak (unrated) until a second, read-only reviewer rates them.

### Two numbers

- X, value-weighted. Paths with a two or three star test, divided by all paths. The gate uses X.
- Y, any test. Paths with any test, divided by all paths.

A path with only a weak test is uncovered in X, covered in Y, and listed as a weak gap with its reason (one star, failed the value bar, or unrated). A path with no test at all is a gap. With zero paths, skip the gate.

### The value bar

Propose or write a test only with all four answers. The bar and the low-value patterns are in [../code-review/test-review.md](../code-review/test-review.md).

1. What observable behavior, invariant or outside contract does it protect?
2. What credible regression makes it fail?
3. Why does existing coverage not catch that? A row in an existing table-driven test or fixture beats a near copy.
4. Does it need a production seam (an export, flag, wrapper or hook) no production caller needs? Then test at the real boundary.

A test that breaks under a refactor that keeps behavior asserts the implementation. Rewrite it at the boundary that owns the behavior, unless exact output is the declared contract (goldens, prompt bytes, wire formats).

Each generated or extended test carries a value card as a header comment, next to any attribution. With no known comment syntax, put it in the PR body under test value details.

```text
Value: protects=refundPayment rejects an empty reason; fails_when=the reason guard is removed or inverted; why_new=billing.test.ts covers processPayment only; seam=none; no_claim=provider acceptance (mocked provider; unit only)
```

`no_claim` says in one sentence what a green run does not prove and which fakes stand in for what, or `none beyond protects`. It never waives a required live check. Keep each field short, about 160 bytes. A rejected proposal is recorded with its reason, for example "checkout renders: covered at checkout.e2e.ts:15, extend that test".

Keep any test that independently guards a public API, protocol, config, migration, storage format, security rule, platform behavior, default, prompt text, generated output, package, release or architecture rule. Static or slow is no reason to delete it.

### Unit, end to end or eval

Decide the right tool per path and mark it on the diagram.

| Mark | When |
|---|---|
| End to end, headless | Flows across services, such as an `API` call, a webhook, a queue, a worker and the database, or payment, messaging, code host or OAuth boundaries, where mocks hide real failures. Auth, payment or destructive contracts with outside guarantees, such as "charged at most once" or "no message sent without consent". Drive the app from code against local stand-ins that follow the real contract (an official local simulator, OpenAPI, Pact or WireMock stubs, or a stub on an ephemeral port). Do not run the project's own setup scripts to build them |
| End to end, browser | Multi-step UI journeys where rendering, the DOM or navigation is the contract, such as sign up, verify, check out, or a double-click submit. Keep Playwright, Cypress or Capybara for these |
| Eval | A model call whose output quality matters, or a change to prompt templates, system instructions or tool definitions |
| Fast unit test | Parsers, serializers, pure functions, auth and privacy boundaries, security guards, state machines, races, storage invariants, single-function edge cases |

Never assert the call order or call count of private helpers in a unit test. Test layers are covered in [../test-first/test-levels.md](../test-first/test-levels.md).

## Regressions get a test, always

A regression is code that used to work and the diff broke. The diff changes existing behavior, no existing test covers the changed path, or the change adds a new way for existing callers to fail. Write its test at once, without asking. When unsure, write the test.

### Red first, with a base control

1. Run the new test at HEAD before any repair. It must fail in its own assertion. A pass at HEAD drops the regression label. An import, fixture or environment error is a test defect. Correct it once or drop it.
2. Run it at the base as the control. It must pass. Copy only the test and any new fixtures it imports into a scratch worktree of the base.

```bash
BASE=main; TEST=neg.test.js; FIXTURES=""     # repo-relative paths
ROOT=$(git rev-parse --show-toplevel); CTL=$(mktemp -d)
git fetch -q origin "$BASE" && git worktree add -q --detach "$CTL/wt" "origin/$BASE"
for f in $TEST $FIXTURES; do mkdir -p "$CTL/wt/$(dirname "$f")"; cp "$ROOT/$f" "$CTL/wt/$f"; done
[ -d "$ROOT/node_modules" ] && ln -s "$ROOT/node_modules" "$CTL/wt/node_modules"
( cd "$CTL/wt" && timeout 90 node --test "$TEST" > "$CTL/out" 2>&1; echo "base exit=$?" )
tail -n 40 "$CTL/out"
git worktree remove --force "$CTL/wt"; rm -rf "$CTL"
```

Use the project's one-file command in place of `node --test`. Verified in Git Bash with Node 24, where the test failed at HEAD (exit 1) and passed at base (exit 0). In Git Bash without native symlinks turned on, `ln -s` copies the folder instead of linking it, so a large `node_modules` is slow (the link line was not exercised here). Install nothing and run no build or postinstall script in the scratch tree.

3. Read the base result.
   - Pass. Base control passed.
   - Exit 124 from `timeout`. Unavailable, over budget.
   - A failure in the test's own assertion. The test is wrong. Correct it once or drop it.
   - An import, collection, generated-file or dependency error. Unavailable, collection error. The test stays.
4. Run it after the repair. It must pass.

Budget about 90 seconds per test and 3 minutes per ship run for base controls. Past that, record "base control unavailable: budget" and report "N of M regression tests got a base control". The owner can turn base controls off. Record each test in one line.

```text
Regression proof. Fails at HEAD: yes. Passes at base: yes | unavailable (<reason>) | manual. Passes after fix: yes | pending.
```

More on the red-first proof is in [../test-first/bug-regression-tests.md](../test-first/bug-regression-tests.md).

## 4. The coverage diagram

Put code paths and user flows in one diagram. Mark the tool each gap needs on the gap's own row.

```text
CODE PATHS                                   USER FLOWS
src/services/billing.ts                      Payment checkout
  processPayment()                             [3 stars] Complete purchase, checkout.e2e.ts:15
    [3 stars] happy, declined, timeout         [GAP] [E2E browser] Double-click submit
    [GAP]     Network timeout                  [GAP] [E2E headless] Webhook retry, order sync
    [GAP]     Invalid currency                 [GAP] Navigate away mid-payment
  refundPayment()                            Error states
    [2 stars] Full refund, :89                 [2 stars] Card declined message
    [1 star]  Partial, non-throw only, :101    [GAP] Network timeout message

Model calls: [GAP] [EVAL] Prompt template change needs an eval

COVERAGE: 5 of 12 paths tested (42%). Code paths 3 of 5 (60%). User flows 2 of 6 (33%).
QUALITY: 3 stars 2, 2 stars 2, 1 star 1. GAPS: 7 (2 end to end, 1 eval).
Legend: [GAP] no test, [E2E] needs an end-to-end test, [EVAL] needs an eval
```

Avoid bare `[ ]` and `[x]` unless the legend defines them. When every path is covered, say "Step 7, every new code path has coverage" and move on.

## 5. Write the missing tests

1. Apply the value bar first. Extend an existing test (a new table row, a fixture case, an assertion) before creating a file.
2. Never add a production seam for a test. A seam other than none names its non-test callers and the search that found them.
3. Errors and edge cases first, since happy paths are usually tested already.
4. Read two or three existing tests and match their conventions exactly.
5. Write the smallest test in the project's own style. Mock only unrelated services. Route integration points where mocks hide failures to end-to-end tests, and model output to the project's eval framework, or flag a manual eval when it has none.
6. Run each test. A pass keeps it, uncommitted, for the commit step. A failure means find out whether the test is wrong or the product breaks a declared contract. Correct a test defect once. Keep a valid red regression test red and route the product failure to a fix through the normal approval path. Never delete or weaken a test to get green. Keep the gap on the diagram.
7. Record every proposal you decline with a reason. Duplicates an existing protection, needs a seam, incomplete value card, no credible regression, covered elsewhere, tied to the implementation. One gap lands in exactly one list. Extended beats added beats rejected.
8. List each remaining gap under the diagram as a proposed test with its value card.

Count test files again and report `Tests: <before> to <after> (+<n> new)`, and one line, "Test coverage audit: N new code paths. M covered (Y% any test, X% value-weighted). K tests written, awaiting commit."

### Rules for whoever writes the tests

1. The acceptance criteria are each test's protects, fails when and no claim. Never "make the tests pass".
2. Real code and real tests land in the same change. A placeholder, a stub assertion or a test deferred to later is not done.
3. Any change to a test, validator, CI step, timeout, tolerance, threshold, snapshot or suppression comment is reported on its own line, with its reason, before any other result.
4. A reported command names the command and what it showed (exit code, counts, the failing line). A command not run is not reported. Never silence stderr in a cited command.
5. The report is a claim until the caller reruns it. Say what was verified, what was reused and what could not be checked.

## 6. Check what came back

Before anything else reads the diff, check every test written in this run.

1. The value card has protects, fails when, why new and seam filled in. An older card without no claim is fine. Otherwise reject it as an incomplete card.
2. No two tests protect the same thing, compared after lower-casing and stripping punctuation and extra spaces. A later duplicate is rejected.
3. The seam is none, or a named seam with at least one non-test caller. Find callers with the `git grep` search in [../code-review/test-review.md](../code-review/test-review.md).
4. Remove each rejected test now. Delete an untracked new file. In a tracked file, revert only this run's hunk, never the whole file. A rejected path must not stay on disk. If every test in a pass is rejected, say so, and the gate proceeds with the unchanged number.
5. Have a second, read-only reviewer rate the surviving tests against the stars and the value bar, and recompute X and the weak gaps. Until rated, they count as weak. If rating fails, skip the gate for this run and say "rating unavailable".
6. Read every gate edit in the whole candidate, not only the paths the writer reported. Tests, CI, runner and lint config, snapshots and goldens, and suppression tags in product code. A green run from a writer is a claim until you read its gate hunks. A loosened test the writer did not author is a review finding even when it passes. The scan and the decision rules are in [../code-review/test-gate-integrity.md](../code-review/test-gate-integrity.md). If the scan could not run, report it as unavailable, never as none detected.
7. Put the diagram in the PR body under a test coverage heading, and print one line. "Coverage: X% value-weighted (Y% including W weakly covered paths), N gaps. K tests added."

## 7. The coverage gate

You own the gate, also after a fallback. It asks. It never hard-fails. Generated tests stay uncommitted until the commit step.

Read the project's coverage settings from its instruction file, under a `Test Coverage` heading. Defaults when missing.

| Setting | Default |
|---|---|
| Minimum | 60% |
| Target | 80% |
| Generation cap | 5 tests per pass |
| Base control | on, about 90 seconds per test |
| Star rating | on |

Pick the gate number from the first row that matches. Never substitute 0.

| Result | Gate number |
|---|---|
| Rating failed or timed out | Skip the gate, say rating unavailable |
| Zero paths, a test-only diff, or no readable percentage | Skip the gate, say the percentage could not be determined |
| Star rating turned off | Y, and still list weak paths |
| X missing or outside 0 to 100 | Y, and say value-weighted coverage was unavailable |
| X above Y | Y, since X cannot exceed it, and say the inputs were inconsistent |
| Otherwise | X |

Slots left are 2 times the cap, minus tests added or extended so far, and 0 once both passes are used.

- At or above target. Pass. List weak paths in the PR body as proposed strengthening.
- At or above minimum, below target. Offer to strengthen the weak tests and write tests for the gaps with the slots left (recommended, since weak and untested paths are where regressions slip through), to ship and accept the risk, or to mark the paths as deliberately uncovered. With no slots left, the first choice only lists the gaps as proposals. The PR body says "Coverage gate: X%, risk accepted" or "Coverage gate: X%, N paths deliberately uncovered".
- Below minimum. Offer the same first choice, or an override. An override goes in the PR body as "Coverage gate: overridden at X%".
- At 100%. Pass.

A chosen generation pass runs once with the weak paths and gaps, then the gate is read again. At the cap, never another pass.

Headless default. Ask nothing. Use the slots left for true gaps only, never edit tests for weak paths, and list the weak paths in the PR body as proposed strengthening. Report the gate number and which row chose it.

## A test plan for manual QA

After the diagram, write a short test plan the QA step can use. Keep it with the ship log, outside the tree.

```markdown
# Test plan
Branch: <branch>. Repo: <owner/repo>. Date: <date>.

## Affected pages and routes
- <path>, what to test and why

## Key interactions
- <interaction> on <page>

## Edge cases
- <edge case> on <page>

## Critical paths
- <end-to-end flow that must work>
```

See [../verify-work/qa-process.md](../verify-work/qa-process.md) for running it.

## Common mistakes

- Counting a smoke test as coverage.
- Writing a near copy of an existing test instead of adding a row.
- Calling a test a regression test without showing it red at HEAD.
- Deleting a failing generated test to reach green, or keeping a rejected one on disk.
- Adding an export or flag only so a test can reach the code.
- Reporting the any-test number as the coverage figure.

## Related

- [ship-tests.md](ship-tests.md) shares "test". The suites run before this audit.
- [verify-and-push.md](verify-and-push.md) shares "verification". Generated tests make earlier receipts stale.
- [../code-review/test-review.md](../code-review/test-review.md) shares "coverage map". The same value bar at review time.
- [../code-review/test-gate-integrity.md](../code-review/test-gate-integrity.md) shares "gate edits". Reading every loosened test or config.
- [../test-first/bug-regression-tests.md](../test-first/bug-regression-tests.md) shares "regression test". Proving a test red first.
- [../test-first/test-levels.md](../test-first/test-levels.md) shares "e2e". Picking unit, integration or end to end.
- [../test-first/test-audit.md](../test-first/test-audit.md) shares "test audit". A repo-wide sweep beyond this diff.
- [../verify-work/qa-process.md](../verify-work/qa-process.md) shares "test plan". Running the plan by hand.
