# Vetting a number

Seven questions that test a performance or benchmark claim before anyone acts on it, and how to report the verdict.

Keywords: vet the number, benchmark checklist, speedup claim, regression claim, limiter, bottleneck, amdahl's law, tuned comparison, apples to apples, did it error, reproduce, end to end, did the work happen, inconclusive, verdict, benchmark report, 수치 검증, 벤치마크 검증, 성능 주장, 병목, 암달의 법칙, 재현성, 결론 보류, 성능 보고

## When to use it

Before you report any comparison, speedup, regression or measured delta. A number is a claim. Answer each question from a run, never from reading code.

## Before running anything

1. Write the sentence you expect to ship, with a unit, a statistic and a place. For example "LCP 1.6 s to 1.1 s at the median on the dashboard page".
2. Read what the measurement script times, what it counts and what it ignores.
3. Check the machine load (see `noise-and-baselines.md`). On a busy machine, interleave the two sides and say so.

## The seven questions

1. **What is the limiter?** Name the one resource or stage the time goes to. One core pinned at 100 percent, a 3 MB script parse, a chain of serial requests, link bandwidth, disk. Profile in a separate run that you do not report, because profilers slow the work. If a change did not move the number, the limiter is the reason. Find it before calling the change useless.
2. **Were both sides tuned alike?** Both run the way production runs. Production build and flags, the same data, the same versions, caches as warm or as cold as users see them. A debug build, a cold cache or a missing index on one side compares setups, not code. Tune that side and measure again, or name no winner.
3. **Is it even possible?** Do the arithmetic. Bytes per second against the link speed. Operations per second times cost per operation against the cores. Time saved against the time the removed piece took. By Amdahl's law, removing a piece that took 10 percent of the run makes it at most about 11 percent faster (1 divided by 0.9). A result past the limit measured something else, such as a cache, a no-op or a bug.
4. **Did it error?** Count failures, timeouts, retries and non-success responses. Check that the output is right, not only present. Rejections are fast and retries are slow, so errors bend timings both ways. If the script does not count errors, add a count before trusting the time.
5. **Does it reproduce?** At least five runs per side, alternating A, B, A, B, so warmup, lazy setup, caches and drift favor neither. Report the median and the range. A gap smaller than the run to run spread is no difference. For a close call use the harness's own statistics or a rank sum test.
6. **Does it matter?** Put the micro number next to the end to end path a user waits on, with realistic data and concurrency, and give it as a share of the whole. A step that is 1 percent of the page can make the page at most 1 percent faster.
7. **Did the work happen?** Confirm the work ran inside the timed region. The request reached the server, the bytes arrived, the frame painted, the result was used. Lazy code (a promise nobody awaits, a generator nobody drains, a query builder never executed) and timeouts produce numbers for work that never ran.

## Ballpark runs

A one run ballpark is allowed only when someone asked for one. Say it is one run, still answer questions 4 and 7, and skip the rest unless the run looks wrong. A choice between two options is never a ballpark.

## Remeasure the same way

The after run uses the same command, the same conditions and the same fixed budget (wall time, sample count or request count) as the baseline. A baseline on a cold cache against a result on a warm one measures the cache.

## The report

Lead with one verdict.

- **Faster**, **slower**, **no measurable difference** or **inconclusive**.

Then the number with its unit, the run count, the range and the limiter. For example.

```
Faster. LCP 1.6 s to 1.1 s, median of 7 alternating runs per side,
range 1.0 to 1.2 s after, bound by the hero image decode.
```

The verdict is inconclusive when you claim a difference but cannot name the limiter, when one side ran untuned, or when questions 4 or 7 went unanswered. Say which one.

A pull request body carries one primary number. Put the runs, ranges and limiter evidence in a report file and link it.

## Common ways a number lies

| Symptom | Likely cause |
|---|---|
| Speedup larger than the removed work could allow | Cache hit, skipped work, a bug |
| Much faster after a change that adds validation | The new code rejects inputs early with errors |
| Great micro benchmark, no change for users | The step was a tiny share of the path |
| Win only on the first run | Warmup or cache differences |
| Win disappears against a fresh baseline | The old baseline was stale or noisy |
| Win only on your machine | Hardware, data size or network unlike production |

## Related

- [noise-and-baselines.md](noise-and-baselines.md), shared keyword reproduce, how to measure the spread for question 5.
- [web-page-benchmark.md](web-page-benchmark.md), shared keyword regression claim, page benchmarks call this check before any verdict.
- [profiling-tools.md](profiling-tools.md), shared keyword bottleneck, the tools for naming the limiter.
- [running-the-loop.md](running-the-loop.md), shared keyword verdict, the keep or revert decision.
- [../code-review/correctness-and-edge-cases.md](../code-review/correctness-and-edge-cases.md), shared keyword wrong result, output that is present but wrong makes a run look fast.
- [../verify-work.md](../verify-work.md), shared keyword verdict, proving the final state in this session before reporting.
