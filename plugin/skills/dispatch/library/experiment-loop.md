# experiment-loop

Improves one number through experiments that are kept or reverted.

## Core

- Fix four things first. One metric command, the files you may edit, a guardrail that stays green, a budget per run.
- Run the untouched baseline twice. The gap between the runs is the noise band.
- One change per run. Commit, measure, log a row.
- Keep a change only when it beats the best by more than the noise with the guardrail green. Otherwise revert.
- Never edit the metric or the guardrail in the middle of a run.

## Set up once

- Metric. One command that prints one number, and whether lower or higher is better.
- Editable surface. The files you may change. Everything else is read only, the measuring code most of all.
- Guardrail. The tests or checks that have to stay green.
- Budget. A fixed time or size per run, so runs can be compared.

If one of the four is missing, get it before the first run. Do not guess the metric.

Work on a fresh branch. Run the untouched baseline twice. The gap between the two runs is the noise band.

## Loop

1. Pick one idea, the cheapest and most promising first.
2. Make the change and commit it.
3. Run the measurement with its output sent to a log file, and read only the number.
4. Run the guardrail.
5. Append a row to `results.tsv` with the commit, the metric, the status and one line on what you tried.
6. Better than the best so far by more than the noise band, with the guardrail green? Keep it.
7. Otherwise revert to the last kept commit.

## Rules

- One change per run, so every row explains itself.
- A result inside the noise band is not proven. Measure again or discard.
- Simpler wins ties. The same result with less code is a keep. A tiny gain from ugly code is a discard.
- A crash from a typo gets fixed and rerun. A crash from the idea gets logged, then you move on.
- Kill a run that goes past twice the budget.
- Never edit the metric or the guardrail in the middle of a run.
- When told to run unattended, do not stop to ask whether to continue.

## Report

The baseline, the best result and the difference. Which changes were kept and why they worked. What failed, grouped by pattern so nobody repeats it. Three things to try next.
