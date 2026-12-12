# Running the experiment loop

The step by step cycle of change, measure, log and keep or revert, with the decision rules, crash handling and what to do when ideas run out.

Keywords: experiment loop, keep or revert, keep or discard, commit and measure, git reset, crash handling, timeout, never stop, unattended run, autonomous agent, simplicity criterion, out of ideas, near miss, rewind, overnight, one change at a time, 실험 루프, 유지 또는 되돌리기, 되돌리기, 크래시 처리, 타임아웃, 무인 실행, 단순성 기준, 아이디어 고갈

## The cycle

Run this after `loop-setup.md` is done and the baseline is logged.

1. Read the log and the current git state (branch and commit). Never try an idea the log already marks as failed unless you have a new reason, and write that reason down.
2. Pick one idea. Cheapest and most promising first.
3. Change the editable file. One idea per run.
4. Commit, so every row in the log maps to a commit.
5. Run the measurement with all output sent to a file, never streamed into your context.

   ```bash
   <run command> > run.log 2>&1
   grep "^metric:\|^peak_memory_mb:" run.log
   ```

6. If the grep prints nothing, the run crashed. Read the end of the log, about fifty lines, with `tail -n 50 run.log`.
7. Run the guardrail.
8. Append one row to the log, crashes included.
9. Decide, using the table below.
10. If the guardrail fired, take a fresh baseline before the next idea.
11. Go back to step 1.

## Keep or revert

| Result against the best so far | Action |
|---|---|
| Better by more than the noise band, guardrail green | Keep. The branch advances. Put the before and after numbers in the commit message |
| Inside the noise band | Revert with `git reset --hard` to the last kept commit. Log "no measurable difference" |
| Worse | Revert |
| Better, but a guardrail went red | Revert. It is a regression that looks like a win |
| Equal, but the code is clearly simpler | Keep. Deleting code for the same result is a win |

The branch only ever moves forward through kept commits, so the tip is always the best known state.

A note on the bar. One source keeps any improvement and treats equal as a discard. This card keeps only gains larger than the noise band, because a loop that keeps noise will ratchet on luck. The exception for simpler code at an equal result is kept from that source.

## The simplicity rule

All else equal, simpler is better. Weigh the size of the gain against the complexity it adds.

- A tiny gain bought with about twenty lines of hacky code is not worth it. Discard.
- A tiny gain from deleting code. Keep.
- About zero gain but much simpler code. Keep.
- A large gain with some added complexity. Usually keep, and say in the commit what the complexity buys.

Sunk cost is never a reason. The time spent writing a change does not count in its favor.

## Crashes

Crashes are part of the record. Log them with zero for the metric and memory columns and status crash.

- **Shallow crash.** A typo, a missing import, a wrong variable name. Fix it and run again. That rerun is the same experiment, not a new idea.
- **Deep crash.** The idea itself fails, such as running out of memory because the model doubled. Log it as a crash with the reason in the description, revert, and move on.
- **Repeated failure.** After a few fix attempts that still fail, give up on the idea and log it.

## Timeouts

Each run should take about the budget plus a little startup and evaluation time. If a run takes about twice the budget, kill it, log it as a failure, and revert. A run that never ends tells you nothing and blocks the next idea.

## Running unattended

When the owner asked for an unattended run, the loop does not pause to ask whether to continue. Questions such as "should I keep going" or "is this a good place to stop" wait for nobody and waste the night. Keep looping until one of these happens.

- The stated stop condition is met (a target number, a run count, a wall clock time).
- The budget or spending cap is reached. Unattended runs never approve their own spending. Stop at the cap and report. Never split work to slip under a cap.
- The owner interrupts.
- Something outside the loop breaks, such as the data disappearing or the disk filling. Report that and stop rather than repairing the harness.

If the owner gave no stop condition, the default for a headless run is to stop at the budget the owner stated, or at a reasonable fixed count such as one night of runs, and say which in the report.

## When ideas run out

Think harder before stopping.

1. Re-read the in-scope files for angles you missed.
2. Read the papers, docs or references the code cites.
3. Combine two near misses from the log. Two changes that each helped a little may help together. Measure each alone first if they must ship together.
4. Try a more radical change, such as a different architecture, algorithm or data layout.
5. Remove things. Many good results come from deleting code that does nothing.
6. Rewind to an earlier kept commit only rarely, and log why.

## Two changes at once

Several changes in one run produce one number you cannot attribute. Split them. If two changes must ship together, measure each alone first, then together.

## Ending the run

Write the report the hub card asks for. Lead with the verdict, then the best number against the baseline with run count, range and the named limiter. List what was kept and why it worked, what failed grouped by pattern (out of memory, no gain, guardrail red), and three ideas to try next. Point to the log file. See `vet-the-number.md` before claiming any gain.

## Related

- [loop-setup.md](loop-setup.md), shared keyword experiment loop, the setup this cycle assumes.
- [experiment-log.md](experiment-log.md), shared keyword crash handling, the row format for every outcome.
- [vet-the-number.md](vet-the-number.md), shared keyword keep or revert, the checks before trusting a gain.
- [noise-and-baselines.md](noise-and-baselines.md), shared keyword noise band, the bar for a keep.
- [../split-work/task-loop-and-reports.md](../split-work/task-loop-and-reports.md), shared keyword unattended run, running many agent tasks in a loop and handling their reports.
- [../handoff/save-note.md](../handoff/save-note.md), shared keyword overnight, leave a resume note when a long run stops.
- [../retro/skill-eval-loop.md](../retro/skill-eval-loop.md), shared keyword iteration, the same keep or revert idea applied to improving a skill.
