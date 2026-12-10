# Hunting a flaky test or a timing bug

How to debug a test or behavior that passes sometimes and fails sometimes, by raising the failure rate, sorting it into one of a few causes, and replacing guessed delays with waits for the real condition.

Keywords: flaky test, flaky, intermittent failure, sometimes fails, race condition, timing bug, sleep in test, settimeout, arbitrary timeout, condition based waiting, waitfor, polling, fake timers, order dependent, passes locally fails in ci, 플레이키 테스트, 간헐적 실패, 가끔 실패, 타이밍 버그, 경쟁 상태, 대기 조건, 슬립 제거

## Where this fits

This topic is about debugging one live flake to its cause. Preventing flakes when writing tests and the quarantine policy belong to `test-first`. Logging flakes and the daily fix pass across a team or a fleet of agents are in `../split-work/flaky-test-ledger.md`. Races in product code, not only in tests, are in `concurrency.md`.

A flaky test is not noise. It is a test that depends on something it does not control, and often it is a real bug in the product that only shows under some timing. Do not ignore it, skip it, raise its timeout or wrap it in a retry and call that a fix.

## Step 1. Measure the rate

Run it many times and count. Alone and in the full suite, sequential and in parallel. Commands for Git Bash and PowerShell are in `feedback-loops.md`. A test in the lab that waited a guessed 35 ms for a job taking 20 to 40 ms failed 7 times in 40 runs sequentially and 6 in 40 with eight runs at once.

Write down the rate before changing anything. Every fix is judged against it.

## Step 2. Raise the rate until it is workable

Half the runs failing is workable. One in a hundred is not. Ways to push it up.

- Run copies in parallel (`xargs -P 8`), or several workers of the test runner.
- Add load on the machine (another heavy process, a `CPU` throttle).
- Add a delay at the suspected point to widen the window. A sleep before a write, before a callback, before a response.
- Run the test after the other tests in its file or the whole suite, to catch leaked state.
- Shuffle the test order if the runner supports it.
- Shorten timeouts in the test environment so a slow path fails instead of passing late.

When a delay at one point drives the rate near 100 percent, you have found the race window. That is strong evidence for the hypothesis.

## Step 3. Sort it into a cause

| Cause | Signs | Where to look |
|---|---|---|
| Guessed timing | `sleep`, `setTimeout`, fixed waits. Fails more under load or in `CI` | Replace with a wait for the condition, below |
| Order dependence | Passes alone, fails in the suite, or the reverse | Find the polluter with `bisecting.md` |
| Shared resource | Fixed ports, fixed file names, one database, a shared temp folder. Fails when runs overlap | Unique ports (`0` lets the system pick), unique temp folders, per test schemas or transactions |
| Real race in the code | Unawaited promises, callbacks after teardown, two writers | See `concurrency.md` |
| Time and date | Fails at midnight, month end, on daylight saving days, in another time zone | A pinned clock or fake timers |
| Randomness | Random data that sometimes hits an edge case | Log the seed, then pin it. Keep the bad case as a fixed test |
| Outside dependency | Network calls, third party sandboxes, clock sync | Fake the boundary in the test. Test the real one separately |
| Resource limits | Fails only in `CI` with less memory or fewer cores, timeouts on slow machines | See `ci-failures.md` |
| Async leftovers | Timers or handles still running when the test ends. Errors appear in the next test | Close handles and clear timers in teardown. The runner's open handle detection helps |

## Wait for the condition, not for a guess

Tests that guess how long something takes pass on a fast machine and fail under load. Wait for the actual condition you care about, with a timeout and a clear message.

```js
// Before. A guess at the timing.
await new Promise((r) => setTimeout(r, 50));
expect(getResult()).toBeDefined();

// After. Wait for the thing itself.
await waitFor(() => getResult() !== undefined, 'the result to be set');
expect(getResult()).toBeDefined();
```

A small generic helper. Run with Node 24, it returned as soon as the event arrived and threw a clear message when the condition never came.

```js
async function waitFor(condition, description, timeoutMs = 5000, intervalMs = 10) {
  const start = Date.now();
  for (;;) {
    const result = condition();            // read fresh state on every pass
    if (result) return result;
    if (Date.now() - start > timeoutMs) {
      throw new Error(`Timed out after ${timeoutMs} ms waiting for ${description}`);
    }
    await new Promise((r) => setTimeout(r, intervalMs));
  }
}
```

The same in Python, run with Python 3.12.

```python
import time

def wait_for(condition, description, timeout=5.0, interval=0.01):
    deadline = time.monotonic() + timeout
    while True:
        result = condition()                     # fresh state on every pass
        if result:
            return result
        if time.monotonic() > deadline:
            raise TimeoutError(f'timed out after {timeout} s waiting for {description}')
        time.sleep(interval)
```

Common conditions.

| Waiting for | Condition |
|---|---|
| An event | `() => events.find((e) => e.type === 'DONE')` |
| A state | `() => machine.state === 'ready'` |
| A count | `() => items.length >= 5` |
| A file | `() => fs.existsSync(path)` |
| A compound condition | `() => obj.ready && obj.value > 10` |
| A server | A health check request that succeeds |

Mistakes with polling.

- Polling every millisecond wastes `CPU`. About 10 ms is plenty for tests.
- No timeout means a hang instead of a failure. Always cap it and say what was awaited.
- Stale data. Reading the state once before the loop and checking the copy. Call the getter inside the loop.

Most test frameworks have this built in (Testing Library `waitFor`, Playwright's auto-waiting assertions such as `expect(locator).toBeVisible()`). Prefer the built-in one when the project has it.

## When a fixed delay is right

Only when the timing itself is what you are testing, such as a debounce, a throttle interval or a periodic tick. Then follow three rules.

1. First wait for the triggering condition.
2. Base the delay on the known timing, not a guess.
3. Write a comment saying why.

```js
await waitForEvent(manager, 'TOOL_STARTED');   // first, the trigger
await new Promise((r) => setTimeout(r, 200));  // the tool ticks every 100 ms. Two ticks are needed to see partial output
```

Better still, use fake timers (`vi.useFakeTimers()`, `jest.useFakeTimers()`, the `mock.timers` `API` of Node's test runner) and advance the clock by exactly the interval. Then the test is fast and exact.

## Step 4. Fix and prove it

1. Fix the cause. A wait for the condition, isolation of the shared resource, teardown that restores state, or the race fixed in product code.
2. Rerun the same count as in step 1, under the same stress. The fix is proven only when the rate goes to zero over enough runs. Zero failures in 20 runs says little about a 1 in 100 flake. Run several hundred, or keep the widened window from step 2 in place while testing the fix.
3. Remove the stress delays you added.
4. Record what the cause was. A one line note in the commit message is enough.

What is not a fix. A bigger timeout, a retry, a skip, marking it as known flaky, or moving it to run last. Each hides the flake and leaves the bug.

## Results from the field

When a suite with many guessed sleeps was moved to condition waits, a set of fifteen flaky tests across three files went from a 60 percent pass rate to 100 percent and ran 40 percent faster, because the waits ended as soon as the condition held instead of always sleeping the full guess. This is a reported result from one project, not measured here, but the direction is typical.

## Related

- [concurrency.md](concurrency.md): race condition, races in product code.
- [bisecting.md](bisecting.md): order dependent test, finding the polluting test.
- [feedback-loops.md](feedback-loops.md): flake rate, loops that count passes and failures.
- [ci-failures.md](ci-failures.md): passes locally fails in ci, environment differences in pipelines.
- [../split-work/flaky-test-ledger.md](../split-work/flaky-test-ledger.md): flaky test, the rerun rule and the ledger of flakes.
- [../experiment-loop/noise-and-baselines.md](../experiment-loop/noise-and-baselines.md): flaky benchmark, timing noise in measurements.
- [../test-first/flaky-tests.md](../test-first/flaky-tests.md): fake timers, writing tests that do not flake.
