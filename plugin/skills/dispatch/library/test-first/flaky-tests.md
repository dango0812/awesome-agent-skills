# Flaky tests

What makes a test pass and fail on the same code, how to write tests that cannot flake, how to detect flakiness early, and the policy for a flake you cannot fix today.

Keywords: flaky test, flake, intermittent failure, nondeterministic test, test order dependence, shuffle tests, random order, repeat each, retries, quarantine, fixed sleep, race in test, test pollution, time zone test, ci only failure, 플레이키 테스트, 불안정한 테스트, 간헐적 실패, 테스트 순서 의존, 랜덤 순서, 재시도, 격리, 가끔 실패하는 테스트

## What a flake costs

A flaky test fails on code that did not change. People learn to rerun until green, and then a real failure gets rerun away too. One flaky test lowers trust in the whole suite. Treat every flake as a bug, either in the test or in the product. Many flakes are real races that users will hit.

Hunting down a flake that is already happening is the job of `../root-cause/flaky-and-timing.md`. Logging flakes and the daily fix pass are in `../split-work/flaky-test-ledger.md`. This file is about writing tests that do not flake and spotting the ones that do.

## Causes and the fix for each

| Cause | What it looks like | Fix |
|---|---|---|
| Fixed sleeps | `sleep(500)` then assert, passes on a fast machine, fails in CI | wait for the condition with a timeout, see below |
| Async not awaited | assertion runs before the work, or after the test ended | await every promise, use the runner's async assertions |
| Shared state between tests | fails only after a certain other test | each test creates and cleans its own data, restore globals |
| Order dependence | fails when tests are shuffled or run alone | remove the hidden dependency, never rely on another test's data |
| Real clock | fails at midnight, month end, on daylight saving days | pin the clock or pass it in |
| Time zone and locale | fails on one developer's machine or only in CI | set the zone and locale in the test config, assert in `UTC` |
| Unseeded randomness | fails once in a while with odd data | seed it, or pass the random source in, print the seed on failure |
| Unordered results | a set, a map or a query without `ORDER BY` returns a different order | sort before comparing, or compare as sets |
| Parallel workers | two tests use the same port, file, database row or account | unique names per test or per worker, a free port (`0`), a temp folder |
| Real network or outside service | fails when the service is slow or down | a local stub server or a fake at the boundary |
| Resource leaks | later tests time out, too many open files | close servers, connections and handles in after hooks |
| Leaked doubles | a mock or fake timer stays installed for the next test | restore in an after-each hook or use automatic restore |
| Floating point | `0.1 + 0.2` compared exactly | integer cents, decimals, or a tolerance |
| Timeouts too tight | passes locally, times out on a loaded CI runner | find what is slow. A bigger timeout is a last resort with a reason |
| Browser timing | animations, late rendering, stale element handles | auto-waiting locators and web-first assertions, see `ui-and-e2e-tests.md` |
| Case and paths | works on Windows or macOS, fails on Linux | match file name case exactly, build paths with the path library |

## Waiting for a condition instead of sleeping

A fixed sleep guesses how long something takes. Too short and the test flakes, too long and the suite crawls. Wait for the thing you need, with a timeout and a clear message, reading fresh state on every check.

```js
// Poll until the condition holds or the time runs out.
async function waitFor(check, { timeout = 5000, interval = 20, message = 'condition' } = {}) {
  const start = Date.now();
  for (;;) {
    const value = await check();
    if (value) return value;
    if (Date.now() - start > timeout) throw new Error(`Timed out after ${timeout} ms waiting for ${message}`);
    await new Promise((r) => setTimeout(r, interval));
  }
}

const job = await waitFor(async () => {
  const j = await getJob(id);          // fresh read every time
  return j.status === 'done' && j;
}, { message: 'job to finish' });
```

Most runners ship this. Testing Library has `waitFor` and `findBy*` queries, Playwright locators and `expect` retry until their timeout. Use the built-in one when it exists. A fixed delay is allowed only when timing itself is the behavior under test, with a comment saying why. Prefer fake timers then. See `test-data-and-fixtures.md`. The full method, with pitfalls such as caching state outside the loop, is in `../root-cause/flaky-and-timing.md`.

## Detecting flakiness before it bites

Run new and changed tests in the ways that expose hidden dependencies. All flags below were checked against the installed versions when this was written (Vitest 5, pytest 9 with pytest-randomly 5 and pytest-repeat 0.9, Playwright 1.65, Node 24).

| Check | How |
|---|---|
| Repeat a test many times | `npx playwright test --repeat-each=20 path`, `python -m pytest --count=50 -x tests/test_x.py` (pytest-repeat), or a shell loop around the focused command |
| Shuffle the order | `npx vitest run --sequence.shuffle` (add `--sequence.seed=N` to replay), pytest-randomly shuffles by default and prints `Using --randomly-seed=N`, replay with `--randomly-seed=N` or `--randomly-seed=last`, turn it off with `-p no:randomly` |
| Run alone and in the suite | the focused command on one test, then the full suite, compare |
| Run in parallel and serially | Playwright `--workers=1` against the default, `node --test --test-concurrency=1` against the default |
| Run under load | run the suite twice at once, or on a slower CI machine |
| Change the zone | run once with `TZ=Pacific/Auckland` or another zone far from yours on Linux and macOS (on Windows, set the zone inside the test config) |

A test that is red once in fifty runs is flaky. Do not merge it.

Repeat counts are not proof of absence. Twenty green runs make a flake less likely, not impossible. A race needs a reason to believe it is gone, such as the cause found and removed.

## Retries

Automatic retries in the runner (`--retries` in Playwright, `retry` in Vitest, rerun plugins for pytest) turn a flake into a pass and hide it.

- Do not add retries to make a red test green.
- If the project uses retries for browser tests, keep the report of tests that passed only on retry and treat each as a bug. Playwright marks them as flaky, and `--fail-on-flaky-tests` makes such a run fail.
- A retry in the product code (a network call) is a different thing. Test it on purpose with a fake that fails a set number of times.

## When a flake cannot be fixed today

1. Rerun once on the same commit. Red then green on unchanged code is a flake. Red twice is a real failure until shown otherwise. The rule and the record are in `../split-work/flaky-test-ledger.md`.
2. Record it with both runs, the error, the seed if any, and the date.
3. Quarantine only with an owner, an issue and a date. Skip it with a reason that names the issue, or move it to a quarantine tag that still runs and reports but does not block. Never delete it quietly and never skip it without a link.
4. Fix it at the cause soon. A quarantined test protects nothing.

Raising a timeout, adding a retry, or adding a sleep is not a fix. The ledger file lists what counts as one.

## Before merging a new test

- It passed alone, in the suite, and with the order shuffled.
- It passed repeated runs if it touches time, async work, a browser or a database.
- It uses no fixed sleep, no real clock, no unseeded random, no real network.
- It cleans up everything it creates.

## Related

- [../root-cause/flaky-and-timing.md](../root-cause/flaky-and-timing.md) shares "flaky test, condition-based waiting". Hunting a flake that is already failing.
- [../split-work/flaky-test-ledger.md](../split-work/flaky-test-ledger.md) shares "rerun, quarantine". Logging flakes and fixing them in a daily pass.
- [writing-good-tests.md](writing-good-tests.md) shares "deterministic test". The rules that prevent most flakes.
- [test-data-and-fixtures.md](test-data-and-fixtures.md) shares "fake clock, seed". Controlling time and randomness.
- [ui-and-e2e-tests.md](ui-and-e2e-tests.md) shares "auto-wait". Flake-free browser tests.
- [../experiment-loop/noise-and-baselines.md](../experiment-loop/noise-and-baselines.md) shares "flaky benchmark". Noise in performance runs.
