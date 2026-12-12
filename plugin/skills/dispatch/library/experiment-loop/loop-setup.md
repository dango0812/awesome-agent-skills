# Setting up an experiment loop

How to prepare a measured improvement loop before the first run, so every later result compares fairly and nobody can fool the metric.

Keywords: experiment loop, autoresearch, autonomous research, optimization loop, hill climbing, metric, objective, editable surface, guardrail, time budget, fixed budget, run tag, experiment branch, baseline run, setup checklist, overnight run, success criteria, stop condition, optimize, 실험 루프, 자동 연구, 최적화 루프, 지표, 가드레일, 시간 예산, 기준선, 실험 브랜치, 실험 설정

## What the setup is for

A loop that changes code, measures, and keeps or drops each change can run for hours without a person watching. Everything that makes its results trustworthy has to be fixed before it starts. A bad metric, an editable grader or a budget that varies from run to run turns a hundred runs into a hundred numbers that mean nothing.

The setup has two parts. The human side writes the instructions for the loop (which file may change, how to measure, when to stop). The agent side changes the code inside those limits. If the results are poor, the fix is often in the instructions, not in more runs. Treat the instruction file as something you improve over time too.

## Step 0. Size the question

1. Name the decision the result feeds. Write one line per way the result could come out and what you would then do. If every outcome leads to the same action, do not run the loop.
2. Write the sentence you expect to ship at the end, with a unit and a place. For example "the test suite drops from 94 s to 60 s at the median on this laptop".
3. Check that there is a problem to solve. If nothing is slow, too big or too costly, there is nothing to tune. See `performance-workflow.md` for the measure first rule.

## Step 1. The four fixed things

| Item | What to write down | Common mistake |
|---|---|---|
| Metric | One command that prints one number, its unit and which direction is better | A metric that some changes can game, such as a loss that depends on vocabulary size when the vocabulary may change |
| Editable surface | The files the loop may change, ideally one or two | Leaving the measuring code or the data inside the surface |
| Guardrail | The tests, checks and output checks that must stay green | No correctness check, so a fast wrong answer wins |
| Budget | A fixed wall time, sample count or request count per run | A budget that grows with the change, so runs stop comparing |

Rules for each.

- **Metric.** It must be fair across every kind of change you may try. A metric normalized per byte, per request or per item usually survives architecture changes better than a raw total. Write soft limits beside it, such as "peak memory may grow a little for a real gain but must not blow up". Name them as secondary columns in the log.
- **Editable surface.** Everything outside it is read only. Above all the measuring code, the data and fixtures, the fixed constants (budget, sequence length, sample size) and the dependency list. No new packages unless the owner allowed them. One editable file keeps diffs small and reviewable.
- **Guardrail.** Include any check that the output is right, not just present. Correctness gates the metric.
- **Budget.** A fixed wall time per run makes every change comparable, whatever it does to model size or batch size, and lets you predict throughput. Five minutes per run gives about twelve runs an hour and about a hundred over a night. The cost is that the results only hold for this machine. Say so in the report. Exclude startup and compile time from the timed part when the harness allows it, and say whether you did.

If one of the four is missing, get it before the first run. Interactive, ask once with a proposed default. Headless, pick the most reasonable reading, write it into the log header and the report, and never guess a metric silently. Never override a limit the owner stated.

## Step 2. Prepare the workspace

1. Pick a run tag from today's date, such as `dec9`, and check that no branch with that name exists. A loop always starts on a fresh branch, for example `experiment/dec9`. A second machine or GPU gets its own suffix, such as `experiment/dec9-gpu1`.
2. Create the branch from the current main line.
3. Read every in-scope file in full. The readme, the read-only harness (so you know what it times, counts and ignores) and the editable file.
4. Check that the data, fixtures and caches the harness needs exist. If they do not, report the exact preparation step the owner must run and stop. Do not build data the harness is supposed to own.
5. Create the results log with only its header row (see `experiment-log.md`) and keep it out of version control, for example by adding it to `.git/info/exclude`.
6. Confirm the setup. Interactive, show the four fixed things and wait for a go. Headless, write them at the top of the report and start.

## Step 3. The baseline run

The very first run is always the untouched code. Run it the same way every later run will run, then record it as the first log row with status keep and the description "baseline". When the metric is noisy, run the baseline several times and record the spread, which is the noise band (see `noise-and-baselines.md`).

Save with the baseline the target, the time, the branch, the run count, the median and range of each metric and the biggest contributors (slowest stages, largest files). Never overwrite a baseline outside an explicit baseline step.

## Setup checklist

- [ ] The decision and the expected sentence are written down.
- [ ] One metric command, unit and direction.
- [ ] Soft limits on secondary resources are written down.
- [ ] Editable files listed. Harness, data, constants and dependencies read only.
- [ ] Guardrail command listed and green on the untouched code.
- [ ] Budget per run fixed, with the kill limit at about twice the budget.
- [ ] Fresh branch created.
- [ ] Data and fixtures present.
- [ ] Results log created with its header and kept out of version control.
- [ ] Baseline measured and logged.
- [ ] For unattended runs, the stop condition and any spending cap are written down.

## Related

- [running-the-loop.md](running-the-loop.md), shared keyword experiment loop, the steps after setup.
- [experiment-log.md](experiment-log.md), shared keyword results log, the log format started here.
- [noise-and-baselines.md](noise-and-baselines.md), shared keyword baseline, how many baseline runs and how to read the spread.
- [ml-training-runs.md](ml-training-runs.md), shared keyword time budget, a worked setup for a model training loop.
- [../brainstorm/measurable-goal.md](../brainstorm/measurable-goal.md), shared keyword stop condition, turning a fuzzy aim into one number with a stop point.
- [../data-analysis/metric-frameworks.md](../data-analysis/metric-frameworks.md), shared keyword guardrail metric, choosing a primary metric and its guardrails.
- [../write-plan/definition-of-done.md](../write-plan/definition-of-done.md), shared keyword success criteria, writing a bar that can fail.
