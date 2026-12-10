# The test-first loop

The red, green, tidy cycle in full working detail, with the gates at each step, how to slice the work, and the excuses that break it.

Keywords: tdd, test driven development, red green refactor, red green, failing test first, write the test first, vertical slice, tracer bullet, horizontal slicing, seam, minimal code, test first, 테스트 주도 개발, 테스트 먼저, 레드 그린 리팩터, 실패하는 테스트, 수직 슬라이스, 최소 구현

## The one rule

No production code without a test that was seen failing first. If you did not watch the test fail, you do not know that it tests the right thing.

The loop applies to new features, bug fixes, behavior changes and edge case handling. It applies when the code is pasted inline, when the request does not mention tests, and when the answer looks obvious. The exceptions are throwaway prototypes, generated code, pure configuration and docs with no behavior. Name the exception in the report when you take it.

## Before the first cycle

1. Find the commands. See `finding-the-test-setup.md`.
2. Agree the seams. A seam is a public boundary where behavior can be observed without reaching inside: a function's return value, an `HTTP` response, a `CLI` exit code and output, a rendered element found by its role, a message put on a queue. Write each candidate with one line on what it catches and what it misses. For example, a service-level seam catches the business rules fast but misses the request parsing, an `HTTP`-level seam catches both but needs the app running. In an interactive session, show the seams and get a yes before the first test. Headless, pick them and name them in the report. No test goes at a seam nobody chose.
3. Write the behavior list. One sentence per behavior, ordered from the simplest happy path to the edges and the failures. "Creates a task with the pending status." "Rejects an empty title." "Returns 404 for another user's task." This list is the plan for the cycles. Each case from the entry process's case list becomes one line.
4. Pick the level for each line. See `test-levels.md`.
5. If the shape of the interface is itself unclear, settle that first. See `../lean-code/module-design.md`.

## The cycle

### 1. Red

Write one test for the next behavior on the list.

Before the body, answer one question. What change to the production code would make this test fail, and is that change a bug or a decision? A test earns its place by catching a wrong branch, a missing side effect, a wrong argument, a boundary or a broken contract.

- Cannot name a change. The test guards nothing. Redesign it around something a caller can observe.
- The only change is "the source text changed". Run the thing and assert its effects instead.
- Only intentional decisions fail it, such as a constant's value or exact wording. That is a change detector. Test the behavior that depends on the decision instead. Not "the retry limit is 5" but "a failing call is tried 5 times and the sixth attempt never happens".

Write the expected value as a literal or a fixture you checked by hand. Never compute it with the code under test or its helpers.

Write the test the way you wish the code worked. Start from the assertion if you are unsure what to write. The test shows the interface a caller wants.

### 2. Check that it fails, and fails right

Run the focused command. This step is never skipped.

- It must fail, not error. An import error, a typo, a missing fixture or a syntax error is not red. Fix the setup and run again.
- The failure message must match the reason. "expected 'Email required', got undefined" is the right red for a missing validation.
- It passed at once? Then it tests behavior that already exists, or it tests nothing. Find out which. Fix the test, or drop it if the behavior is already covered.
- You cannot explain why it failed? Stop and find out before writing code.

### 3. Green

Write the simplest code that makes this test pass.

- No options, parameters or branches for later tests.
- No refactoring of other code, no unrelated improvements.
- Hard-coding is allowed when it is honestly the simplest pass. The next test will force the general version.

### 4. Check that it passes, and nothing else broke

Run the focused command again, then the test's whole file.

- The new test passes.
- The other tests still pass.
- The output is clean. No new warnings, no stray errors in the log.
- It fails? Fix the code, not the test. Other tests fail? Fix that now, before the next cycle.

### 5. Tidy

With every test green, improve names, remove duplication and extract a helper where it reads better. Run the tests after each edit. Tidying adds no behavior. A new behavior needs its own red first.

The sources disagree on this step. One drops the refactor step from the loop and leaves it to review, because agents rarely did it. The others keep it. This library keeps a short tidy step inside the loop, since the code is freshest then, and leaves bigger restructuring to `../lean-code/refactoring-safely.md` and to `code-review`.

### 6. Next behavior

Take the next line of the list and go back to red. Commit at a green point if the workflow commits per slice. See `ship-it`.

### 7. Before calling it done

Run the project's full command, not only your file, even when the task named one test file. A scope statement limits what you build, not what you check. Every failure in that run goes in the report by name, including ones you did not cause.

## Vertical slices, not horizontal

Work one test, one implementation, then the next. The first cycle is a tracer bullet that proves a single thin path end to end. Each later test responds to what the last cycle taught you.

The opposite, all the tests first and all the code after, is horizontal slicing. Tests written in bulk check the shape you imagined, not what the code really has to do. They commit you to a structure before you understand the problem, and they tend to be insensitive to real changes.

## Code written before its test

If production code exists before its test, the test written now was not seen red.

- The strict rule from one source is to delete the code and start again from the test, and not to keep the old code open as a reference.
- The practical rule this library follows is to set the code aside (stash it, comment it out or revert it), write the test from the requirement, watch it fail without the code, then bring the code back and keep only what the tests demand.

Either way, the test is written from the requirement, never bent to fit the code you already have. Time already spent is not a reason to keep code you cannot trust.

## A worked example

Behavior. "Retry returns the result once a failing operation succeeds on the third try."

```js
// retry.test.mjs (red first: retry.mjs does not exist yet)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { retry } from './retry.mjs';

test('retry returns the result once a failing operation succeeds on the third try', async () => {
  let attempts = 0;
  const operation = async () => {
    attempts += 1;
    if (attempts < 3) throw new Error('temporary');
    return 'done';
  };

  const result = await retry(operation, { times: 3 });

  assert.equal(result, 'done');
  assert.equal(attempts, 3);
});
```

The minimal pass.

```js
// retry.mjs
export async function retry(operation, { times }) {
  let lastError;
  for (let attempt = 1; attempt <= times; attempt += 1) {
    try {
      return await operation();
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError;
}
```

No backoff option, no callback, no jitter. Those wait for a test that needs them. The next behavior on the list might be "retry rethrows the last error after the final attempt", which gets its own red. Verified with `node --test` on Node 24.

The bad version of the same test replaces the operation with a mock that rejects twice and asserts only the call count. It checks the mock, not the result a caller sees.

## Who writes the repro test

For a hard bug, a second agent can write the failing test from the bug description alone, without seeing the fix. The main agent then checks that it fails, writes the fix and checks that it passes. A test written without knowledge of the fix is harder to bend toward it. See `../split-work/writing-briefs.md` for how to brief that agent.

## Browser tests and the loop

End-to-end browser tests are slow enough that the red, green rhythm stops paying for itself. Drive the behavior with unit and integration tests, then add the browser test once the behavior works. A browser test written first for a feature that does not exist yet tends to send an agent into a long loop of blaming the test. See `ui-and-e2e-tests.md`.

## When stuck

| Problem | What to do |
|---|---|
| Do not know how to test it | Write the call you wish existed, then the assertion. Ask if a person is there. |
| The test is complicated | The design is complicated. Simplify the interface. |
| Everything must be mocked | The code is too coupled. Pass dependencies in. See `test-doubles.md`. |
| The setup is huge | Extract helpers. Still huge? Simplify the design. |
| The test passes at once | It tests existing behavior or nothing. Check which. |
| The failure message makes no sense | The test or setup is wrong. Fix it before the code. |

## Excuses and the answer

| Excuse | Answer |
|---|---|
| Too simple to test | Simple code breaks too, and the test takes a minute. |
| I will write the tests after | Tests written after pass at once and prove nothing. They check the cases you remembered, not the ones you would have found. |
| Tests after do the same job | Tests first answer what the code should do. Tests after answer what it does. |
| I already checked it by hand | A manual check leaves nothing to rerun and no record of what was covered. |
| Deleting this work is wasteful | The time is spent either way. Code you cannot trust is the waste. |
| I need to explore first | Fine. Explore, throw the exploration away, then start with a test. See `../lean-code/prototyping.md`. |
| Hard to test, so skip it | Hard to test means hard to use. Fix the design. |
| It is only a prototype | Prototypes become production. Either it is thrown away or it gets tests. |
| The existing code has no tests | You are improving it. Add tests for what you touch. See `tests-for-existing-code.md`. |
| Let me run the same tests again to be sure | On unchanged code a second run adds nothing. Run again after an edit. |

## Red flags

- Code before test, or a test added later.
- A test that passed on its first run.
- A failure you cannot explain.
- "Just this once", "this case is different", "I am being pragmatic".
- "All tests pass" with no count shown, or zero tests collected.
- A guessed test command.
- A skipped or disabled test to make the run green.

## Check

1. Every new behavior has a test, and each was seen red for the right reason, then green.
2. The code is the least that passes the tests.
3. The full suite ran with the project's command, with the count, zero failures, no new skipped tests and clean output.
4. Expected values are literals or hand-checked fixtures.
5. Mocks appear only at boundaries you do not own.
6. Edge cases and error paths from the behavior list are covered.

## Related

- [finding-the-test-setup.md](finding-the-test-setup.md) shares "test command". Find the focused and full commands first.
- [writing-good-tests.md](writing-good-tests.md) shares "name the break". The rules each red test must meet.
- [bug-regression-tests.md](bug-regression-tests.md) shares "failing test first". The same loop when the input is a bug report.
- [testing-anti-patterns.md](testing-anti-patterns.md) shares "horizontal slicing". The ways the loop goes wrong.
- [../lean-code/implementation-slices.md](../lean-code/implementation-slices.md) shares "vertical slice". Slicing the build the same way the tests are sliced.
- [../write-plan/tickets-and-vertical-slices.md](../write-plan/tickets-and-vertical-slices.md) shares "tracer bullet". Slicing at the planning stage.
