# Testing anti-patterns

The ways tests go wrong, how to spot each one in a diff or a suite, and the fix, so a green run means what it says.

Keywords: testing anti-patterns, test smells, implementation coupled test, tautological test, mirror assertion, change detector, testing the mock, over-mocking, snapshot abuse, shared state, test pollution, skipped test, missing await, false pass, assertion free test, coverage chasing, 테스트 안티패턴, 테스트 냄새, 나쁜 테스트, 거짓 통과, 과도한 모킹, 스냅샷 남용

## The three that make a suite worthless

### Implementation-coupled

The test mocks internal collaborators, tests private methods, asserts call counts or order on your own code, or checks through a side channel such as reading the database instead of using the interface.

- The tell. It breaks when you rename or restructure inside the unit while behavior stays the same.
- Why it hurts. Every refactor turns red, people learn to update tests mechanically, and the suite stops catching anything.
- Fix. Test inputs and outputs through the public interface. Keep collaborators you own real. See `writing-good-tests.md`.

### Tautological

The expected value is computed the way the code computes it, a snapshot is produced by the code and then blessed, or a value is compared with itself.

- The tell. `expect(add(a, b)).toBe(a + b)`, a `reduce` in the test that mirrors the one in the code, a builder used on both sides of the assertion.
- Why it hurts. It passes by construction and can never disagree with the code.
- Fix. Literal expected values from the spec, a worked example or a hand check.

### Horizontal slicing

A batch of tests lands before any implementation, or a batch of code before any test.

- The tell. Ten new test cases and no code, or a finished module with tests that all passed on their first run.
- Why it hurts. Bulk tests check imagined shapes, not real behavior, and commit you to a structure before you understand the problem.
- Fix. One test, one slice of code, repeat. See `tdd-loop.md`.

## The full catalog

| Anti-pattern | How to spot it | Fix |
|---|---|---|
| Change detector | fails only when a constant, message wording or private structure changes on purpose | test the behavior that depends on the decision |
| Testing the mock | asserts that a mock rendered or was called, with a `*-mock` test ID | assert the real component's behavior, or unmock |
| Mocking everything | most of the test is mock setup, your own modules are replaced | real code, then fakes, then stubs, then mocks, at boundaries only. See `test-doubles.md` |
| Partial fake data | the fake response holds only the fields this test reads | mirror the full documented shape |
| Test-only production code | a `reset()`, flag or export that only tests call | move it to test utilities, test at the real boundary |
| Testing the framework | asserts that the router calls a handler, or that the ORM saves | test your contract at the boundary |
| Source or text greps | reads a source file and checks it contains a line | run the code and assert its effect, unless the text is a declared contract |
| Snapshot abuse | large snapshots, updated without reading | assert the specific values that matter, review every snapshot diff |
| Shared mutable state | passes alone, fails in the suite, or the reverse | each test sets up and cleans its own state |
| Order dependence | fails when the order is shuffled | remove the hidden dependency, see `flaky-tests.md` |
| Fixed sleeps | `sleep(2000)` before an assertion | wait for the condition with a timeout |
| Real time and randomness | uses the current date or an unseeded random | pin the clock, seed or inject the random source |
| Permanent skip | `skip`, `xit`, `@pytest.mark.skip` with no issue or date | fix it or delete it, with a reason in the commit |
| Skipping to get green | a test disabled in the same change that made it fail | find the cause through `root-cause` |
| Loosened assertion | an exact check changed to "is truthy" to pass | restore the exact check, fix the code |
| Raised timeout | the timeout doubled to make a slow test pass | find why it is slow or what it waits for |
| Overly broad assertion | `toBeDefined`, "no error thrown", status `2xx` only | assert the exact value, status and lasting effect |
| Missing await | an async assertion not awaited | await it. See the example below |
| Assertion-free test | runs code, asserts nothing | add the assertion the behavior needs, or delete |
| Coverage chasing | tests written to raise a number | test behaviors with a named break, see `test-audit.md` |
| Duplicate tests | the same contract tested twice at the same level | keep one, add rows to a table instead of copies |
| Per-caller replays | a shared helper's tests repeated for every caller | test the helper once, each caller only for its own logic |
| Mystery guest | the input lives in a far fixture file the reader never sees | build the input in the test, or name the fixture by what it is |
| Logic in tests | loops and conditions decide what to assert | flat tests, or a table with literal rows |
| Giant test | one test checks a dozen rules | one behavior per test |
| Private method tests | a test reaches into internals | test through the public method that uses it |
| Passes at once | a new test never seen red | revert the code under test and watch it fail, see `tests-for-existing-code.md` |
| Bulk rewrites of tests with a refactor | the refactor needed test edits | a behavior-keeping refactor needs no test edits, find what changed |

## A false pass from a missing await

Verified with `node --test` on Node 24. The first test is reported as passing, with only a warning about activity after the test ended. The second, the same check awaited, fails as it should.

```js
const load = async () => { throw new Error('boom'); };

test('missing await', () => {
  assert.rejects(load(), /other message/); // not awaited, reported as a pass
});

test('awaited', async () => {
  await assert.rejects(load(), /other message/); // fails correctly
});
```

Turn on the lint rules that catch this where the project allows it, such as `@typescript-eslint/no-floating-promises` or the runner's own lint plugin.

## Signs a whole suite has gone wrong

- Refactors routinely need test edits.
- People run the suite and ignore a few known failures.
- The suite is green and production still breaks in covered areas.
- Most tests are mock setup.
- Nobody can say what a given test protects.
- Coverage is high and mutation testing kills few mutants. See `property-and-mutation.md`.

When you see these, run an audit. See `test-audit.md`.

## In someone else's diff

Reviewing tests in a pull request, check these first. Were the new tests seen red (ask, or revert the code and run them)? Are expected values literals? Do mocks stay at boundaries? Did any existing test get loosened, skipped or deleted? Does the test name state the behavior? See `code-review` for the rest of the review.

## Related

- [writing-good-tests.md](writing-good-tests.md) shares "change detector, tautological". The positive rules.
- [test-doubles.md](test-doubles.md) shares "over-mocking". Keeping doubles honest.
- [flaky-tests.md](flaky-tests.md) shares "order dependence, fixed sleep". The nondeterminism anti-patterns in depth.
- [test-audit.md](test-audit.md) shares "low value tests". Finding these across a whole suite.
- [../code-review/correctness-and-edge-cases.md](../code-review/correctness-and-edge-cases.md) shares "test review". What a reviewer checks beside the tests.
