---
name: results-review
description: Turn an autoresearch results.tsv (or an experiment-loop TSV) into a short morning report - best result, total improvement, keep/discard/crash counts, what worked, what failed, and what to try next. Use after an overnight run, when asked "how did the run go", or when comparing two runs or two machines.
---

# results-review

The run produced a TSV and a git branch. The human wants a few paragraphs, not the table. Read the TSV with the bundled script, read the git log of the run branch for the diffs behind each keep, and write the report.

## Steps

1. Locate the inputs: `results.tsv` (untracked, in the repo root) and the run branch (`autoresearch/<tag>` or `exp/<tag>`). If the MLX fork was used, also read `rigor_ledger.jsonl`.
2. Run the summary script:

```bash
python scripts/summarize_results.py results.tsv
python scripts/summarize_results.py results.tsv --higher-better   # for metrics where higher wins
python scripts/summarize_results.py results.tsv --compare other/results.tsv
```

3. For every `keep` row, read the commit: `git show --stat <commit>` and the diff of `train.py`. The description column says what was tried; the diff says what actually changed.
4. For `crash` rows, group by cause (OOM, compile error, NaN) from the descriptions.
5. Write the report.

## Report shape

Keep it under 300 words unless asked for more.

```
## Run <tag> on <machine>

Baseline <metric> → best <metric> (<delta>, <n> keeps out of <total> runs, <crashes> crashes).

### What worked
- <commit> <description>: <one line on why, from the diff>
- ...

### What did not
- <pattern>: tried <n> times, all discarded (e.g. "wider MLP always OOMs at this VRAM")

### Noise
Two baseline-like rows differ by <x>; treat keeps smaller than that as unconfirmed.

### Next
1. <most promising untried direction>
2. <a keep worth re-running with another seed>
3. <a crash class that one setup change would unblock>
```

## Interpretation rules

- Delta is reported against the first `keep` row (the baseline), not against the worst run.
- Count a keep as confirmed only if its gain exceeds the noise band. Flag the others.
- A long streak of discards after a keep usually means the easy wins in that area are gone; say so and point at a different area.
- When comparing two machines, compare the shape of the curve (which ideas kept) rather than raw values, since val_bpb is not comparable across hardware.
- Memory column: note any keep that raised memory by more than 20 percent; the simplicity criterion treats that as a cost.

## Related skills

- `autoresearch` — produces the TSV this skill reads
- `experiment-loop` — the generalized loop for non-ML metrics
