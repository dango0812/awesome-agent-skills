# Regression tests for bugs

How to turn a bug report into a test that fails on the bug, passes on the fix, and is proven to guard it, so the same bug cannot quietly come back.

Keywords: regression test, bug fix test, reproduce bug, repro test, prove it, failing test for bug, revert check, fails before fix, git stash, regression proof, bug report to test, 회귀 테스트, 버그 재현, 재현 테스트, 버그 수정 테스트, 수정 검증, 재발 방지

## The rule

When a bug is reported, do not start by fixing it. Start by writing a test that shows it. Never fix a bug without a test.

Finding the cause is the job of `root-cause`. That card builds the fast red loop and the shrunk repro. This file turns the repro into a test that lives in the suite.

## The steps

1. Write a test that shows the exact symptom the user reported. Not a nearby symptom. The wrong bug leads to the wrong fix.
2. Pick a seam where the real pattern of the bug happens. If the bug needs two callers, a chain of calls, a retry, a second request or existing data, a single-call unit test is too shallow and gives false comfort. Go up a level. See `test-levels.md`.
3. Run it and see the symptom as the failure. The failure must come from the test's own assertion. An import error, a missing fixture or an environment failure is a broken test, not a reproduction. Fix it once, or drop it and try another seam.
4. Fix the code at the cause. See `../root-cause/debugging-process.md` for where the fix belongs.
5. Run the test and watch it pass.
6. Prove that the test guards the fix. Revert only the fix, watch the test fail, restore the fix, watch it pass.
7. Run the full suite.
8. Search for the same pattern in sibling code (other callers, routes, workers, commands) and add a row or a test for each one that shares it.

## Proving the guard

The test was red before the fix, but was it red for the reason the fix addresses? The revert check answers that.

```bash
# The fix is uncommitted in src/tasks.mjs, the new test is in tests/tasks.test.mjs.
git stash push -- src/tasks.mjs   # take the fix out, keep the test
node --test                       # must fail on the new test's assertion
git stash pop                     # put the fix back
node --test                       # must pass
```

Verified with Git for Windows and Node 24 in a scratch repo. With the fix already committed, check out the parent version of the file instead (`git checkout HEAD~1 -- src/tasks.mjs`, run, then `git checkout HEAD -- src/tasks.mjs`). If you forced the red by editing code or a fixture by hand, compare against a clean copy to be sure the edit took and was fully undone.

### The regression proof record

For a change that claims to fix a regression, record three facts.

| Check | Expected | When it does not hold |
|---|---|---|
| Fails on the broken code (`HEAD` before the fix) | yes, in its own assertion | passes, then it does not reproduce, drop the regression label. Errors, then it is a test defect |
| Passes on the last known good version (the base) | yes, as the control | an assertion failure there means the test is wrong. Any other failure means the base control is unavailable, say why |
| Passes after the fix | yes | the fix is incomplete |

A one-line form for the report or the pull request.

```
Regression proof. Fails at HEAD: yes. Passes at base: yes (or unavailable, reason). Passes after fix: yes.
```

The base control matters most when the bug is a regression. It shows the test describes behavior that used to work, not a new rule.

## An example

Bug report. "Completing a task does not record when it was completed."

```js
// Reproduction, red before the fix.
test('completing a task records when it was completed', () => {
  const done = completeTask({ id: 1, status: 'pending' }, new Date('2025-05-01T10:00:00Z'));
  assert.equal(done.status, 'completed');
  assert.deepEqual(done.completedAt, new Date('2025-05-01T10:00:00Z'));
});
```

```js
// The fix. The missing field.
export function completeTask(task, now) {
  return { ...task, status: 'completed', completedAt: now };
}
```

The clock is passed in, so the test can state the exact expected time.

Another. "An empty email is accepted."

```js
test('rejects an empty email', async () => {
  const result = await submitForm({ email: '' });
  assert.equal(result.error, 'Email required');
});
```

Red reads "expected 'Email required', got undefined". The fix adds the guard. Then whitespace-only input gets its own row, since `'   '` is the next believable regression.

## Writing the test without knowing the fix

For a tricky bug, let a second agent write the reproduction from the bug description alone. The main agent checks that it fails, writes the fix and checks that it passes. A test written by someone who has not seen the fix cannot be shaped around it. See `tdd-loop.md`.

## When no seam can reproduce it

Say so in the report. That is a finding about the design, not a reason to skip the test. Name what would make it testable, such as passing the clock in, splitting a function that both fetches and decides, or a test hook at a real boundary. If the bug only shows in one environment, see `../root-cause/environment-and-build.md`.

## Bugs that need special care

- Timing and races. A test that fails one run in a hundred is not a reproduction. Raise the failure rate first. See `../root-cause/flaky-and-timing.md` and `../root-cause/concurrency.md`.
- Data already stored. Reproduce with a record in the old shape, not only freshly created data.
- Time. Pin the clock at the boundary that broke, such as midnight in the user's zone, the day daylight saving changes or the last day of a month.
- A renamed or removed value. A standing test that asserts the old value is absent passes forever once it is gone. Update it to assert the new value is present.
- Crashes and rollbacks. Use the real boundary, a real database transaction or a real process, not a mock. See `test-doubles.md`.

## The commit

The test and the fix go in together. The commit message names the cause as a mechanism, so the next person learns it. "Store completedAt when a task is completed. completeTask spread the task and set only the status." See `ship-it`.

## Check

1. The test shows the reported symptom at a seam where the real pattern happens.
2. It failed before the fix in its own assertion, and passes after.
3. With the fix reverted it fails again, and with the fix restored it passes.
4. For a regression, it passes on the last good version, or the report says why that control was not possible.
5. The full suite passes.
6. Sibling code with the same pattern was checked.

## Related

- [tdd-loop.md](tdd-loop.md) shares "failing test first". The loop this file applies to bugs.
- [tests-for-existing-code.md](tests-for-existing-code.md) shares "prove a test can fail". The same revert check for other tests.
- [../root-cause/feedback-loops.md](../root-cause/feedback-loops.md) shares "repro". Building the loop that this test is made from.
- [../root-cause/defense-in-depth.md](../root-cause/defense-in-depth.md) shares "regression". Guards at each layer after the fix.
- [../root-cause/bisecting.md](../root-cause/bisecting.md) shares "last good version". Finding the base for the control run.
- [../verify-work/qa-fix-loop.md](../verify-work/qa-fix-loop.md) shares "regression test". Tests added after a bug is found in QA.
