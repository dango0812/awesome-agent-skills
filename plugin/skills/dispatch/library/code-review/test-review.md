# Test review

How to judge the tests in a diff. What is missing, which tests cannot fail, which are flaky or tied to the implementation, and what a test for this change should prove.

Keywords: test review, missing tests, test coverage, coverage gap, negative path test, edge case test, flaky test, timing assertion, test isolation, low value test, implementation coupled test, regression test, red green proof, mutation check, coverage diagram, negative assertion, 테스트 리뷰, 테스트 누락, 테스트 커버리지, 회귀 테스트, 플레이키 테스트, 엣지 케이스 테스트, 실패 경로 테스트, 테스트 품질

## The question behind every check

A test earns its place when a credible bug would make it fail. Read each test in the diff with that question. Then read the changed code and ask the reverse. Which credible bug in this code would no test catch?

Read the tests before the code. What they claim tells you what the author thinks the change does. If you cannot tell from the tests what the change is for, that is a finding too.

## Procedure

1. List the changed functions and the behavior each one promises.
2. For each, find the tests that drive it. Search by name, then read them. A test that imports the module but never calls the changed branch does not count.
3. Mark each branch, guard and error path as tested or not, using the coverage map below.
4. Read each new or changed test against the authoring gate.
5. Scan the test diff for flaky patterns, isolation leaks and weakened gates.
6. Sweep renames and removals for negative assertions they emptied.
7. When cheap, prove a gap by experiment with a mutation check.
8. Write each gap as a finding with a short test sketch.

## Coverage map

When the change is risky or the user asks, draw one tree per changed or public function, with the gap marker on the same row as the path it describes.

```text
src/billing.ts
processPayment(amount, currency)
  valid USD amount returns success              [tested]
  zero or negative amount is rejected           [gap]
  unsupported currency is rejected              [gap]
refundPayment(paymentId, reason)
  refund success and its guard branches         [gap]
Legend: [tested] a test drives this path, [gap] no test does
```

Read the source file and its test file side by side before drawing it. A tested row names the concrete input the test uses. A gap row sits under the function that owns the missing path. A summary table or a paragraph is not enough evidence on its own. A map or a test count is not proof the tests run and pass, so run them too.

## What to look for

### Missing failure-path tests

- New code that handles an error, a rejection or invalid input, with no test that drives it.
- Guard clauses and early returns that nothing exercises.
- Error branches in `try` and `catch`, `rescue`, or an error boundary with no failing case.
- Permission checks with no test for the denied case.
- Rate limits with no test that shows a request actually blocked.
- Input sanitizing with no test feeding malformed or hostile input.
- CSRF or CORS settings with no integration test.

### Missing edge cases

- Boundary values. Zero, negative, the maximum integer, empty string, empty list, null.
- A single-element list, where loops are often off by one.
- Unicode and special characters in user-facing input.
- Concurrent access with no test of the race. See [concurrency-and-state.md](concurrency-and-state.md).
- Where the happy path test already has a structure, the edge test is often one more row in the same table. That makes it cheap, so a gap there is worth naming.

### Coverage gaps

- A new public function with no test at all.
- A changed function whose tests still only check the old behavior, not the new branch.
- A utility used from several places but tested only through its callers.
- A path whose only tests are weak, such as a smoke test that the module loads, or a test that fails the authoring gate. A weak test never closes a gap.

### Negative assertions

- A new assertion that something is absent, such as `not.toContain`, `assertNotIn`, `not in`, or `pytest.raises` on a call that used to succeed, records a removed behavior. Ask for the spec line, plan item or PR text that allows the removal. Without one, it is a product decision shipped as a test.
- A rename or removal can empty a standing negative assertion. A test that asserts the old name is absent now passes forever and guards nothing. For each identifier, flag, heading or string the diff renames or deletes, search the tests for negative assertions naming the old value, including inside tests about something else, and report each as a gap whose fix names the new value.

```
git grep -n --untracked -F -e 'oldFlagName' -- test tests spec
```

### Test isolation

- Tests that share mutable state, such as class variables, global singletons, or database rows nobody cleans up.
- Tests that pass in order and fail when shuffled.
- Tests that depend on the machine's clock, time zone or locale.
- Tests that make real network calls instead of using a stub or a local fake.

### Flaky patterns

- A test that compares elapsed time with a bound, such as `expect(Date.now() - t0).toBeLessThan(400)` or `assert elapsed < 0.5`, or that sleeps a fixed time and then asserts. Assert on the outcome instead, inject a clock, force the deadline, or poll with a deadline. Keep a timing bound only when timing is the behavior under test, and say so in a comment on the line.
- Waits with tight timeouts, such as `waitFor` with a short limit.
- Assertions on the order of results that have no order, such as object keys, set iteration or the order async work resolves in.
- Tests that depend on outside services with no fallback.
- Random test data with no fixed seed.
- A browser test that reaches an element by pressing Tab or ArrowDown a counted number of times, then asserts on whatever has focus. The count encodes today's DOM order, so a reorder makes the test fail, or pass for the wrong reason. Find the target by role, label or test id and assert focus on it. Keep a counted loop only when the count is the behavior, and name it in the test title.

### Fixes that only touch the test

A diff that fixes a flake by raising a timeout, adding a retry, loosening an assertion or skipping the test has not found the cause. Ask two things.

1. Does the test wait on the wrong signal? Then replace the bound or retry with an injected clock, a barrier or a deterministic poll with a deadline.
2. Does the product say it is done before its work settles? Then it is a product bug. Fix the product and keep a test that failed first.

Ask the author to show the chance the test catches a real regression before and after the change, measured by forcing the regression. Without that, treat it as a weakened gate. For logging flakes and fixing them at the cause, see [../split-work/flaky-test-ledger.md](../split-work/flaky-test-ledger.md).

### Regression tests with no red proof

A test named or commented as a regression test should have failed before the fix. When neither the commit history nor the PR shows it failing on the old code, ask for that record. A regression test that never failed may prove the mock, not the fix. You can check it yourself by checking out the old code, running the new test, and expecting a failure.

## The authoring gate for new tests

A new or changed test passes only when all four answers exist. A header comment such as `Value: protects=...; fails_when=...; why_new=...; seam=...` answers them on the spot when the project uses one.

1. What observable behavior, invariant or outside contract does it protect?
2. What credible regression makes it fail?
3. Why does existing coverage not catch that already? Adding a row to an existing table-driven test or shared fixture beats a near copy.
4. Does it need a production seam, such as an export, a flag, a wrapper or an injection hook, that no production caller needs? If so, test at the real boundary instead.

An optional note can say what a green run does not prove, and which fixtures or mocks stand in for what. It never waives a required live check.

### Low-value and implementation-coupled patterns

These findings are should fix at most, never must fix, and never an automatic delete. Recommend rewriting the test at the boundary it should guard, extending an existing test, or retiring it with a full case for why.

- Tests with no assertion, which only prove the code ran.
- Self-comparisons and identity copies, such as comparing a value with itself or with a copy made in the test.
- Copied fixtures, inventories or export lists that just repeat the source.
- Exact greps of source text, imports or strings that are not a declared contract.
- Tests of a private predicate or call shape that a test at the real boundary already covers.
- Two tests calling the same contract the same way.
- Each caller replaying the shared helper's own tests.
- A test whose only purpose is keeping a test-only export, global or wrapper alive.
- Production code whose only callers are tests.

For the last two, check for real callers. Run this per symbol the diff adds or exports, quoting the symbol, and only for plain identifiers.

```
git grep -n --untracked -F -w -e 'parseInvoice' -- . ':!test/' ':!tests/' ':!spec/' ':!**/__tests__/**' ':!**/*.test.*' ':!**/*.spec.*' ':!**/*_test.*' ':!**/test_*.py'
```

`git grep` exits 1 when nothing matches. Record the command, the exclusions and the hit count, and say the evidence is from grep only, since it cannot see re-exports, dynamic dispatch or generated code. The command was run with Git for Windows.

For a retirement, give the full case. Which test, what it detects, its callers outside tests, the search used, the stronger proof that replaces it, its history, what removing it unlocks, and how the removal was validated.

When a finding says why a new test fails the gate, use plain reasons. Duplicates an existing protection, needs a seam, retirement case incomplete, no credible regression, covered elsewhere, tied to the implementation.

### Tests to keep

Never flag a test that independently guards a public API, protocol, config, migration, storage format, security rule, platform behavior, default, prompt text, generated output, package layout, release or architecture rule. Keep tests of call order when the order is observable, and source inspection when it is the cheapest independent guard. Keep anything reachable from the package entry point. Static or slow is not a reason to delete. Skip tests the project marks as deliberately kept, and report how many you skipped in one line.

## Weakened gates, in short

A gate is anything that would have made the change fail. A test, an assertion, a threshold, a timeout, a lint rule, a type check, a CI job, a snapshot. For every hunk in the diff that removes, skips, loosens or suppresses one, ask one question. Does this silence the failure it was added for, or does a measurement or decision visible in the diff justify it?

- Treat a source change plus its regenerated snapshots, or one timeout raised in many tests, as one decision.
- A commit message or comment that claims a measurement is something any author can type. Check it, then still put the question to the owner.
- A diff that adds an evaluation's success bar and its results together could have set the bar after seeing the result. Ask for the bar to land first, or for proof it was merged earlier.
- Gate findings are for the owner to decide, never fixed silently.

The full method is in [test-gate-integrity.md](test-gate-integrity.md).

## Prove a gap by experiment

When it is cheap, flip one condition the change added, such as `>` to `>=` or a removed guard, run the tests, then restore the file from a copy. If the suite stays green, the gap is real. Name the test that would have caught it.

## Exploring beyond the tests

For risky contracts, run one exploratory pass before fixes. Check real effects on requests, queues and storage, not only return values. Try retries, duplicates and recovery after an interrupted run. When a probe finds a bug and it becomes a regression test, the test must fail on the bug before the repair, then pass after it, along with the original and nearby probes. Never accept a golden file that records the buggy output, and never throw away a valid red test to get green. Unit tests suit logic. Real integration or end-to-end tests protect the boundaries that mocks hide.

## Writing the finding

```
3. src/billing.ts:42. Should fix. Zero and negative amounts reach the charge call,
   and no test covers them. Add to test/billing.test.ts:
   it('rejects a zero amount', () => {
     expect(() => processPayment(0, 'USD')).toThrow(/amount/)
   })
```

A must fix when the untested path moves money, guards access, writes data, or is the bug the change claims to fix. A should fix for other risky logic. Leave trivial getters alone.

## Do not flag

- "This assertion could be tighter" when it already covers the behavior.
- A test that checks several guards at once. Tests need not isolate every guard.
- Hard-coded values in tests and fixtures. Tests should hard-code their expectations.
- Changes to evaluation thresholds as a code style point, such as "name this constant". Those values are tuned by measurement. This never excuses a loosened gate, which stays a gate question.
- A single smoke test or assert-based self-check in a small tool. That is the minimum, not bloat.

## Related

- [test-gate-integrity.md](test-gate-integrity.md) shares "weakened gate". Skipped tests, loosened assertions and suppressions in full.
- [correctness-and-edge-cases.md](correctness-and-edge-cases.md) shares "edge case". Which inputs and boundaries to cover.
- [error-handling-review.md](error-handling-review.md) shares "error path". Which failure branches need a test.
- [concurrency-and-state.md](concurrency-and-state.md) shares "state machine". The kind and action matrix with a test per cell.
- [../ship-it/ship-coverage-audit.md](../ship-it/ship-coverage-audit.md) shares "coverage". Running the suite and writing missing tests before ship.
- [../split-work/flaky-test-ledger.md](../split-work/flaky-test-ledger.md) shares "flaky test". Logging flakes and fixing them at the cause.
- [../write-plan/review-eng-tests-and-failure-modes.md](../write-plan/review-eng-tests-and-failure-modes.md) shares "test plan". Planning the tests before code exists.
- [../test-first/writing-good-tests.md](../test-first/writing-good-tests.md) shares "test quality". How to write the tests this review asks for.
