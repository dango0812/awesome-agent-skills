# Feedback loops, reproduction and shrinking

How to build a fast command that goes red on this exact bug, make it tight, raise the failure rate of a rare bug, and shrink the repro until every part is needed.

Keywords: reproduce, reproduction, repro, minimal reproduction, minimal repro, feedback loop, red loop, failing test, harness, replay, fuzz, differential testing, shrink, minimize, reduce, cannot reproduce, non-reproducible, human in the loop, 재현, 재현 방법, 최소 재현, 재현 안 됨, 피드백 루프, 실패 테스트, 재현 스크립트

## Why the loop comes first

A tight pass or fail signal that goes red on this bug is most of the work. Once it exists, bisection, hypothesis testing and probes all just consume it, and the cause falls out. Without one, no amount of reading code will get you there. So spend a large share of the effort here, and be inventive and stubborn about it.

The gate is simple. You can name one command (a script path, a test invocation, a curl) that you have already run at least once, and you can show the invocation and its output with secrets redacted. No such command, no hypotheses.

## Ten ways to build a loop

Try them roughly in this order. Earlier ones are cheaper and closer to the code.

1. A failing test at whatever seam reaches the bug. Unit, integration or end to end.
2. A curl or `HTTP` script against a running dev server.
3. A `CLI` call on a fixed input file, with the output diffed against a known good snapshot.
4. A headless browser script (Playwright or Puppeteer) that drives the page and checks the `DOM`, the console and the network.
5. A replay of a captured artifact. Save a real request, payload or event log to disk and run it through the code path in isolation.
6. A throwaway harness. A minimal slice of the system (one service, the other dependencies faked) that reaches the bug path with a single function call.
7. A property or fuzz loop. When the output is only sometimes wrong, run a thousand random inputs and look for the failure.
8. A bisection harness. When the bug appeared between two known states (commits, dataset versions, dependency versions), script "set up state X, check, report" so `git bisect run` can drive it. See `bisecting.md`.
9. A differential loop. Run the same input through the old and the new version, or two configs, and diff the outputs.
10. A scripted step for a person, as a last resort. When a human must click or look, write a small script that prints each instruction, waits for the person, and records their answer in a parseable form. The loop stays structured and the output comes back to you.

A sketch of the last kind, for Git Bash.

```bash
#!/usr/bin/env bash
# Each step prints an instruction and records the answer as key=value lines.
out=hitl-result.txt; : > "$out"
step() { read -r -p "$1 [y/n] " a; echo "$2=$a" >> "$out"; }
step "Open http://localhost:3000/cart and add two items. Does the badge show 2?" badge_shows_2
step "Reload the page. Does the badge still show 2?" badge_after_reload
cat "$out"
```

## The loop is ready when

- [ ] It is red capable. It drives the real bug path and checks the user's exact symptom, so it can go red on this bug and green once fixed. "Runs without error" is not a check.
- [ ] It is deterministic. Same verdict every run. For a flaky bug, a pinned and high failure rate.
- [ ] It is fast. Seconds, not minutes.
- [ ] It runs unattended. A person in the loop only through a scripted step as above.

## Tighten it

Treat the loop as a product. Once you have one, improve it.

- Faster. Cache setup, skip unrelated initialization, narrow the test scope to one file or one test name.
- Sharper. Assert the specific wrong value, message or timing, not "did not crash".
- Stable. Pin the clock, seed the random generator, use a fresh temp folder, keep the network out, fix the time zone and locale.

A thirty second flaky loop is barely better than none. A two second deterministic one makes the rest easy.

Focused test commands help. Use the project's own runner, for example these.

```bash
node --test --test-name-pattern="applies discount" test/cart.test.mjs   # Node built-in runner
npx vitest run test/cart.test.ts -t "applies discount"                 # Vitest
npx jest test/cart.test.ts -t "applies discount" --runInBand           # Jest, one process
python -m pytest tests/test_cart.py -k "discount" -x                   # pytest, stop at first failure
```

The Node line was run with Node 24. The others are the documented forms of those runners and were not run here.

## Rare bugs, raise the rate

For a bug that does not happen every time, the goal is not a clean repro. It is a higher failure rate. Fifty percent is easy to work with. One percent is not.

- Loop the trigger a hundred times and count. Run copies in parallel. Add load. Narrow the timing window. Inject sleeps or delays at the suspected point to widen the race.
- Add timestamps to logs around the suspected area.
- Run the failing scenario alone and after other operations, to catch leaked state.

A counting loop for Git Bash and one for PowerShell, both run when this was written against a test that fails about one time in five.

```bash
pass=0; fail=0
for i in $(seq 1 100); do
  if node --test test/job.test.mjs >/dev/null 2>&1; then pass=$((pass+1)); else fail=$((fail+1)); fi
done
echo "pass=$pass fail=$fail"
# eight at a time, to add load
seq 1 40 | xargs -P 8 -I{} sh -c 'node --test test/job.test.mjs >/dev/null 2>&1 && echo pass || echo fail' | sort | uniq -c
```

```powershell
$fail = 0
1..100 | ForEach-Object { node --test test/job.test.mjs *> $null; if ($LASTEXITCODE -ne 0) { $fail++ } }
"failed $fail of 100"
```

More on timing bugs in `flaky-and-timing.md` and `concurrency.md`.

## When it will not reproduce

Work through the likely reasons before giving up.

| Likely reason | What to try |
|---|---|
| Timing | Timestamps in logs, artificial delays to widen the window, load and concurrency |
| Environment | Compare runtime and browser versions, `OS`, environment variables, locale, time zone. Try a clean environment such as `CI` or a fresh container |
| Data | Empty versus populated database, the user's actual record, size of the input |
| State | Leaked state between tests or requests, globals, singletons, shared caches. Run it alone and after other work |
| Truly random | Add defensive logging at the suspected spot, set an alert for the error signature, write down the conditions seen, revisit when it recurs |

## When you cannot build a loop at all

Stop and say so plainly. List what you tried. Name what would unblock it.

- Access to the environment that reproduces it.
- A captured artifact with secrets removed. A `HAR` file from the browser, a log dump, a core dump, a screen recording with timestamps.
- Permission to add temporary instrumentation in production.

Do not move on to hypotheses without a loop. In a headless run, write this as a blocker in the report with the exact ask.

## Reproduce

Run the loop and watch it go red. Then confirm three things.

- [ ] It produces the failure the user described, not a different one nearby. Wrong bug, wrong fix.
- [ ] It reproduces across several runs, or at a rate high enough to debug against.
- [ ] You captured the exact symptom (message, wrong value, timing) so you can prove later that the fix addresses it.

## Shrink

Once it is red, reduce it to the smallest scenario that still goes red. Remove inputs, callers, config, data and steps one at a time, and rerun after each cut. Keep only what the failure needs. You are done when every remaining part is load bearing, so removing any single one turns the loop green.

Why it pays. A minimal repro shrinks the space of suspects for the hypothesis phase, and it becomes the clean regression test at the end. It also often makes the cause obvious on its own.

Ways to shrink faster.

- Halve the input. Cut the data file in half, keep the half that still fails, repeat. This is bisection over input. See `bisecting.md`.
- Delete code paths in a scratch copy. Stub out whole calls and see if it stays red.
- Replace real dependencies with the simplest fake that keeps it red.
- For a failing page, strip components until it passes, then put back the last one.

## Redaction

You will show commands, outputs and captured artifacts. Remove every secret first and write `<REDACTED>` in its place. Build loops that read credentials from environment variables, so the value stays in the environment and never in what you show. Captured requests carry auth headers and cookies. Quote only the lines that carry the signal. If the redacted output is not enough to diagnose the bug, say so and ask, rather than showing the secret.

## Related

- [debugging-process.md](debugging-process.md): debugging, where the loop sits in the whole method.
- [bisecting.md](bisecting.md): bisection, the loop as a `git bisect run` script and halving inputs.
- [flaky-and-timing.md](flaky-and-timing.md): flaky, raising the failure rate of an intermittent bug.
- [logging-and-probes.md](logging-and-probes.md): redaction, keeping secrets out of logs and output.
- [../experiment-loop/loop-setup.md](../experiment-loop/loop-setup.md): loop, the same idea of a fast repeatable check for experiments.
- [../test-first/bug-regression-tests.md](../test-first/bug-regression-tests.md): failing test, turning the repro into a test.
