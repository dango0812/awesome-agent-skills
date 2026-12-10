# experiment-loop

Improves one number through single-change experiments that are measured against noise and kept or reverted.

## Core

- Fix four things first. One metric command, the files you may edit, a guardrail that stays green, a budget per run.
- Run the untouched baseline at least twice, five times when the call is close. The spread between runs is the noise band.
- One change per run. Commit, measure, log a row, failures included.
- Keep a change only when it beats the best by more than the noise with the guardrail green. Otherwise revert, neutral included.
- Never edit the metric, the grader or the guardrail during a run.
- Name the limiter. A gain larger than the limiter allows measured something else.

## Topics

The full working detail is in the folder. The list with keywords is in [experiment-loop/index.md](experiment-loop/index.md).

- [loop-setup.md](experiment-loop/loop-setup.md). Before the first run. Sizing the question, the four fixed things, branch, data check, baseline.
- [running-the-loop.md](experiment-loop/running-the-loop.md). During the loop. Keep or revert, the simplicity rule, crashes, timeouts, unattended runs, running out of ideas.
- [experiment-log.md](experiment-loop/experiment-log.md). Starting or reading the log of attempts, the tab separated loop log and the human ledger.
- [ml-training-runs.md](experiment-loop/ml-training-runs.md). A loop that tunes a model training script, a fair metric, and shrinking the run for a small machine.
- [noise-and-baselines.md](experiment-loop/noise-and-baselines.md). Taking a baseline, warmup, interleaving, reading the spread, a rank test script.
- [vet-the-number.md](experiment-loop/vet-the-number.md). Before reporting any speedup or regression. The seven questions and the verdict format.
- [web-page-benchmark.md](experiment-loop/web-page-benchmark.md). Measuring page load numbers in a browser, saving a baseline, regression thresholds, budgets, grade and trend.
- [web-vitals-and-budgets.md](experiment-loop/web-vitals-and-budgets.md). The published Core Web Vitals and related thresholds, the Lighthouse score, budget values and CI gates.
- [performance-workflow.md](experiment-loop/performance-workflow.md). Something is slow. Measure, identify, fix, verify, guard, with symptom tables and excuses.
- [frontend-performance.md](experiment-loop/frontend-performance.md). Browser bottlenecks. Images, bundles, main thread and INP, re-renders, CSS, fonts, network, rendering.
- [backend-performance.md](experiment-loop/backend-performance.md). Server bottlenecks. One query per row, pagination, query plans and indexes, connection pools, API handlers.
- [caching.md](experiment-loop/caching.md). Before adding a cache. Layer, key, invalidation, stampede protection, negative caching.
- [profiling-tools.md](experiment-loop/profiling-tools.md). Picking the profiler or measurement tool for browser, Node, Python and the database.
- [model-comparison.md](experiment-loop/model-comparison.md). A quick comparison of AI models on one prompt or skill.
- [eval-preregistration.md](experiment-loop/eval-preregistration.md). Before spending on an eval. Bars, decisions, arms, decoys, stop rules, the bare arm, the interim look.
- [eval-grader-integrity.md](experiment-loop/eval-grader-integrity.md). Proving and locking the grader, calibrating a model judge, blinding, held-out leaks, hostile repos.
- [eval-pilot-and-spend.md](experiment-loop/eval-pilot-and-spend.md). The free dry run, the priced pilot, the spend ledger, the approval ask and the results checks.

## When to use

- Use it to make a number better. Speed, size, memory, cost, accuracy, an eval score, a pass rate.
- Use it for performance work and for designing an eval before spending on it.
- Do not use it without evidence of a problem. Measure first. If nothing is slow, there is nothing to tune.
- A correctness bug is `root-cause`, not a tuning loop. A question about existing data is `data-analysis`.

## 1. Set up once

1. Size the question. Name the decision the result feeds and what you would do for each outcome. If no result changes the action, do not run it.
2. Metric. One command that prints one number, with its unit and direction. It must be fair across every kind of change you might try. Write down soft limits beside it, such as memory may grow a little for a real gain but must not blow up.
3. Editable surface. The files you may change, ideally few. Everything else is read only. The measuring code, the data, the fixed constants and the dependency list most of all. No new packages unless allowed.
4. Guardrail. The tests or checks that must stay green, and any correctness check on the output.
5. Budget. A fixed time, sample count or request count per run, so runs compare. A five minute budget gives about twelve runs an hour. A fixed time budget ties results to this machine, so say so.
6. If any of the four is missing, get it before the first run. Interactive, ask. Headless, pick the most reasonable one, write it down and say so in the report. Never guess a metric silently.
7. Read every in-scope file. Check that the data and fixtures exist. If they do not, report that and stop rather than building them.
8. Write the sentence you expect to ship, such as the build time drops from a to b at the median on this machine. Read what the measuring script times, counts and ignores.
9. Work on a fresh branch.
10. Run the untouched baseline. Save it with the target, time, branch, run count, the median and the range of each metric, and the biggest contributors. Never overwrite a baseline outside an explicit baseline step.
11. Start the log as tab-separated text, kept out of version control. Columns are commit, metric, a second resource such as peak memory, status as keep, discard or crash, and one line on the idea. A crash logs zero for its numbers.

## 2. Loop

1. Read the log before choosing, so a dead idea is not tried twice.
2. Pick one idea, the cheapest and most promising first.
3. Make the change and commit it.
4. Run the measurement with all output sent to a log file. Read only the lines with the number.
5. No number means a crash. Read the last fifty or so lines of the error.
6. Run the guardrail.
7. Append a row to the log.
8. Decide.
   - Better than the best by more than the noise band, guardrail green. Keep it, and put the before and after numbers in the commit message.
   - Inside the noise band. Revert. Say no measurable difference.
   - Worse. Revert.
   - Better but a test went red. Revert. It is a regression dressed as a win.
9. After a guardrail fires, take a fresh baseline before the next idea.
10. Repeat.

Decision rules.

- Simpler wins ties. The same result with less code is a keep. A tiny gain bought with about twenty lines of hacky code is a discard. A tiny gain from deleting code is a keep.
- Sunk cost is no reason to keep anything.
- Correctness gates the metric. A gain that skips needed work, such as a validation, an awaited call or a fresh read, is a regression.
- Two changes that must ship together get measured alone first.
- A crash from a typo or a missing import gets fixed and rerun. A crash from the idea itself gets logged, and you move on. After a few failed fixes, drop the idea.
- Kill a run that takes about twice the budget. Log it as a failure and revert.
- Out of ideas? Re-read the in-scope files, read the references the code cites, combine near misses, try something more radical. Rewind to an earlier kept state only rarely.
- Told to run unattended, do not stop to ask whether to continue. Keep looping until the budget or the stop condition is reached.
- Unattended runs never approve their own spending. When a run costs money, stop at the cap and report. Never split work to slip under a cap.

## 3. Vet every number

Answer each from a run, not from reading code.

1. What is the limiter? Name the one resource or stage the time goes to. Profile in a separate run you do not report, since profilers slow the work. If a change did not move the number, find the limiter before calling it useless.
2. Were both sides tuned alike? Same build mode, flags, data, versions and cache warmth that users see. A debug build or cold cache on one side compares setups, not code.
3. Is it possible? Removing a step that took a tenth of the run can speed it up by about a ninth at most. A result past the arithmetic limit measured a cache, a no-op or a bug.
4. Did it error? Count failures, timeouts, retries and non-success responses, and check that the output is right, not just present. Errors are often fast. Add an error count to the script if it has none.
5. Does it reproduce? At least five runs per side, interleaved as A, B, A, B, so warmup and drift favor neither. Report the median and the range. A gap smaller than the run-to-run spread is no difference. For a close call use a rank test.
6. Does it matter? Put the number next to the whole path a user waits on, with real data and load. A step that is one percent of the total can save at most one percent.
7. Did the work happen? Lazy code, an unawaited call or a timeout can produce a number for work that never ran.

A one-run ballpark is allowed only when asked, and still answers questions 4 and 7. Choosing between two options is never a ballpark. On a busy machine, interleave and say so. Remeasure exactly as you measured the baseline.

## 4. Thresholds

- Timing up more than 50 percent, or more than 500 ms, is a regression. Up more than 20 percent is a warning.
- Size or total transfer up more than 25 percent is a regression. Up more than 10 percent is a warning.
- A delta smaller than either side's spread is fine, whatever threshold it crosses.
- A missing metric is not available, never zero. A failed load is a failure, not a slow page.
- Common web targets. Largest content painted in 2.5 seconds or less. Response to input within 200 ms. Layout shift 0.1 or less. Server first byte under 800 ms. Initial script under about 200 KB compressed. Prefer a ratchet against your own baseline over an absolute number.

## 5. Performance, where to look

1. Measure with real data, find the real bottleneck, fix only that, verify, then guard it with a budget check in CI or monitoring.
2. Slow first load. Bundle size, server wait, render-blocking scripts and styles.
3. Sluggish interaction. Main-thread tasks over 50 ms, needless re-renders, layout thrashing. See `ui-quality`.
4. Slow after navigation. Request waterfalls, one fetch per item.
5. One slow endpoint. Queries and indexes. Read the query plan before and after. A full scan where you expected an index means no usable index. Estimates off by ten times or more mean stale statistics, not a missing index. Every index slows writes, so revert one that does not change the plan.
6. Everything slow at once. Connection pool, memory, CPU. Find what holds connections before raising the limit.
7. Slow now and then. Lock contention, garbage collection, outside services.
8. Caching. Only what is costly and read far more than written. The key holds every input the response varies on, such as user, tenant, locale and permissions. State the staleness window. Guard against many requests refilling the cache at once. Never cache errors, balances, permissions or stock at checkout.

## 6. Designing an eval

1. Before spending, write down the bars, the arms, the scoring, the pilot, the cost cap and the stop rules. Freeze them once paid runs start. Changing one makes it a new eval.
2. Check headroom with a small smoke test. If the baseline already passes almost everything, no gain can show.
3. Include decoys, inputs the grader must reject. Prove the grader passes known-good cases and fails known-bad ones.
4. Lock the grader so the loop cannot edit it, and check it before each score.
5. A model used as judge comes from a different family than the arms, is checked against human labels, sees anonymized outputs and grades what actually happened, not the candidate's account.
6. Keep held-out data unseen. Never read or summarize it during development.
7. Any arm that aims for less code needs a bar for tests, because a shorter diff can come from skipping the test.
8. A count that can come out zero needs a planted case showing the counter finds at least one.
9. Run a free dry run, then a small pilot of about three items per arm, before the full spend.

## Cases to cover

- A noisy metric. More runs, interleaving, median and range.
- A result inside the noise band.
- A gain in one metric with a regression in another, such as memory or correctness.
- A benchmark that is flaky in CI. Compare medians or trends.
- A gain that does not reproduce against a fresh baseline.
- The agent editing the measuring code, or a test changed to make a win.
- A cache or warmup difference between the two sides.
- Fast because it errored, or because the work never ran.
- A micro gain that is nothing end to end.
- No baseline yet. Report absolute numbers against budgets and say the comparison is unavailable.

## Red flags

- This optimization is obvious. Unmeasured means unknown. Profile first.
- It did not help much but it does not hurt. Neutral changes get reverted. Code costs upkeep forever.
- I already wrote it. The measurement does not care.
- It is an obvious win, no need to remeasure. Then remeasuring is cheap.
- It is fast on my machine. Measure on representative hardware and data.
- Just add an index, or just cache it, or raise the pool. Read the plan and find the cause first.
- The judge is failing, so lower the bar. Fix the judge.
- Several changes in one run. Split them, or the row explains nothing.
- One run per side. That is a guess.

## Check

- Before and after were measured the same way, with run count and range.
- The gain is larger than the noise and the limiter is named.
- Neutral and worse changes were reverted, and every attempt is in the log.
- The guardrail is green on the final state, run in this session. See `verify-work`.
- The report leads with the verdict, faster, slower, no measurable difference or inconclusive, then the number with its unit, before and after, runs, range and limiter. It lists what was kept and why it worked, what failed grouped by pattern, and three things to try next.
