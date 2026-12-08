---
name: experiment-loop
description: Run an autoresearch-style keep/discard loop on any project that has one measurable metric and one editable surface - bundle size, Lighthouse score, test suite time, p95 latency, model accuracy, benchmark ops/sec. Use when asked to "optimize X overnight", to set up an autonomous tuning loop, or to write a program.md for a non-ML repository.
---

# experiment-loop

The autoresearch pattern with the LLM parts removed: pick a metric, pick the files the agent may touch, fix a time or iteration budget, then loop (change, measure, keep or revert, log). This skill writes the `program.md` for the target repository and runs the loop.

## Prerequisites the human must supply

1. **Metric command**: one shell command that prints a single number, and whether lower or higher is better.
2. **Editable surface**: the files or directories the agent may change. Everything else is read-only.
3. **Guardrail command**: tests or a type check that must stay green for a change to count.
4. **Budget**: wall-clock per experiment (kill above twice the budget) and total duration or run count.

If any of the four is missing, ask for it before writing `program.md`. Do not guess the metric.

## Metric command examples

| Goal | Direction | Command |
| --- | --- | --- |
| JS bundle size | lower | `npm run build >/dev/null && du -b dist/assets/*.js \| awk '{s+=$1} END {print s}'` |
| Lighthouse performance | higher | `npx lighthouse http://localhost:3000 --output=json --quiet --chrome-flags="--headless" \| jq '.categories.performance.score'` |
| Test suite time | lower | `/usr/bin/time -f %e npm test 2>&1 >/dev/null \| tail -1` |
| p95 latency | lower | `k6 run --quiet load.js \| grep p\(95\) \| grep -oE '[0-9.]+ms'` |
| Benchmark | higher | `node bench.js \| grep ops/sec \| grep -oE '[0-9]+'` |
| Python model accuracy | higher | `python eval.py \| grep '^accuracy:' \| cut -d' ' -f2` |

Wrap the command in a `measure.sh` at the repo root so the loop never has to remember it, and run it twice on the untouched baseline to learn the noise band before any experiment.

## program.md skeleton

```markdown
# experiment loop

## Setup
1. Agree on a run tag; create branch `exp/<tag>` from the default branch.
2. Read: [list of files]. Read-only: everything else.
3. Run `./measure.sh` twice. Record both numbers as the baseline and the noise band.
4. Create `results.tsv` with the header. Do not commit it.

## Rules
- Only edit: [editable surface].
- `[guardrail command]` must pass before a result counts. A failing guardrail is a `fail` row and a revert.
- Budget per experiment: [N] minutes. Kill at [2N].
- Simpler wins ties. Deleting code for an equal result is a keep.

## Logging
commit	metric	status	description
(status: keep, discard, fail, crash; no commas in description)

## Loop
LOOP FOREVER:
1. Note branch and commit.
2. Make one change.
3. git commit.
4. `./measure.sh > run.log 2>&1`; read the number with `tail -1 run.log`.
5. Run the guardrail.
6. Log the row.
7. Better than best by more than the noise band: keep and advance.
8. Otherwise: `git reset --hard HEAD~1`.
NEVER STOP to ask whether to continue once the loop has begun.
```

## Loop discipline

- One change per commit. A keep must be explainable in the description column.
- Improvement must exceed the noise band measured in setup; inside the band, re-measure once, and if still inside, discard.
- Never edit `measure.sh` or the guardrail during the loop. Changing the ruler is not an experiment.
- Redirect all output to `run.log`; read it with `grep`/`tail`, not by dumping it.
- Keep a `rejected.md` of ideas that failed with one line each so the next night does not repeat them.

## Idea order for frontend targets

1. Dependencies: replace or drop the heaviest ones (`npx source-map-explorer`, bundle analyzer).
2. Code splitting and dynamic imports on routes and modals.
3. Image and font loading (formats, `preload`, `font-display`).
4. Rendering: memoization only where the profiler shows re-renders, not everywhere.
5. Build config: minifier options, target browserslist, tree-shaking flags.

## Ending the run

When the budget is spent, stop, leave the branch at the best commit, and hand the human `results.tsv`, `rejected.md` and the diff between the base branch and the branch head. The `results-review` skill turns the TSV into a report.

## Related skills

- `autoresearch`: the original loop this generalizes
- `results-review`: reporting on the finished run
