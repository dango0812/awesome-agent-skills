# The experiment log

The record of every attempt, kept and reverted alike, in a format a later person or agent can read before proposing the next idea.

Keywords: experiment log, results log, results.tsv, tab separated, attempt ledger, perf log, PERF.md, keep discard crash, commit hash, dead idea, failed experiments, reverted work, before and after, 실험 기록, 실험 로그, 결과 기록, 시도 기록, 되돌린 작업, 실패한 실험, 성능 기록

## Why log the failures

Reverted work leaves no trace in git history. That is exactly why the same dead idea gets tried again a month later by someone else. A short log of every attempt keeps a discarded idea discarded, and it is the main output of an overnight loop. The owner wakes up to the log first and the best commit second.

## The machine log for a loop

Use tab separated text, not commas. Descriptions often contain commas and break comma separated files.

Header and five columns.

```
commit	metric	memory_gb	status	description
```

1. **commit.** The short hash, seven characters.
2. **metric.** The number, with enough digits to see the differences you care about, such as `0.997900`. A crash logs `0.000000`.
3. **memory_gb.** The second resource you guard, here peak memory in gigabytes with one decimal. Convert from the harness unit if needed, for example megabytes divided by 1024. A crash logs `0.0`.
4. **status.** One of `keep`, `discard` or `crash`.
5. **description.** One short line on what the run tried. Add the reason for a crash, such as "out of memory".

Example.

```
commit	metric	memory_gb	status	description
a1b2c3d	0.997900	44.0	keep	baseline
b2c3d4e	0.993200	44.2	keep	raise learning rate to 0.04
c3d4e5f	1.005000	44.0	discard	switch activation to GELU
d4e5f6a	0.000000	0.0	crash	double model width (out of memory)
```

Rules.

- Rename the metric and resource columns to fit the task, such as `build_s` and `peak_rss_mb`. Keep the commit, status and description columns.
- When the noise band matters, add a runs column and a range column, or log the median and keep the raw runs in a side file.
- Do not commit the log. Keep it untracked, for example listed in `.git/info/exclude`, so resetting a discarded commit never rewinds the log.
- Write the four fixed things of the setup (metric, editable files, guardrail, budget) and any default you chose as comment lines in a header file beside it, or in the report.

## The human ledger for performance work

For work outside an automated loop, such as one optimization in a pull request, keep a smaller table in the pull request description or in a `PERF.md` file in the repo.

| Idea | Baseline and result | Verdict | Why |
|---|---|---|---|
| Memoize the row component | INP 240 ms to 235 ms | reverted | Inside the noise of 15 ms. Rows were not the bottleneck |
| Virtualize the list | INP 240 ms to 90 ms | kept | Long tasks gone from the trace |
| Preconnect to the API origin | LCP 2.8 s to 2.8 s | reverted | The API is already same origin |

What matters is that the next person reads it before proposing an experiment.

## Reading the log

- Before each new idea, scan the discards and crashes for the same idea or a close cousin.
- Group failures by pattern when you report (out of memory, no gain, guardrail red, crash in the idea).
- Near misses, small gains just inside the noise, are candidates to combine later.
- Count kept against tried. A loop that keeps almost everything is probably keeping noise. A loop that keeps nothing may have a broken metric or a limiter it cannot move.

## Related

- [running-the-loop.md](running-the-loop.md), shared keyword keep discard crash, the cycle that writes each row.
- [loop-setup.md](loop-setup.md), shared keyword results log, where the log is created.
- [performance-workflow.md](performance-workflow.md), shared keyword before and after, the keep or revert step that feeds the ledger.
- [../split-work/flaky-test-ledger.md](../split-work/flaky-test-ledger.md), shared keyword ledger, a similar log for flaky tests so the same failure is not chased twice.
- [../retro/git-retro-data.md](../retro/git-retro-data.md), shared keyword commit hash, reading history after the fact.
