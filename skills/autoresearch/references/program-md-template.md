# program.md template

Copy this into a repository and fill in the bracketed parts. Keep the four sections in this order: agents that have seen the upstream file expect them.

```markdown
# autoresearch

This is an experiment to have the LLM do its own research.

## Setup

To set up a new experiment, work with the user to:

1. Agree on a run tag based on today's date (e.g. `[dec8]`). The branch `autoresearch/<tag>` must not already exist.
2. Create the branch: `git checkout -b autoresearch/<tag>` from current master.
3. Read `README.md`, `prepare.py` (read-only) and `train.py` (the file you modify).
4. Verify `~/.cache/autoresearch/` contains data shards and a tokenizer. If not, tell the human to run `uv run prepare.py`.
5. Create `results.tsv` with only the header row. Do not commit it.
6. Confirm the setup looks good, then start.

## Experimentation

Training runs for a fixed [5-minute] time budget. Launch with `uv run train.py`.

You CAN modify `train.py` only.
You CANNOT modify `prepare.py`, add dependencies, or touch `evaluate_bpb`.

The goal is the lowest `val_bpb` within the budget.

[Platform notes: e.g. "this machine has 10 GB VRAM, keep DEVICE_BATCH_SIZE at or below 8".]

[Priorities for this run, most promising first:
1. ...
2. ...]

Simplicity criterion: equal results with less code is a keep; tiny gains with hacky code are a discard.

The first run is always the untouched baseline.

## Logging results

Append one row per run to `results.tsv` (tab-separated):

commit	val_bpb	memory_gb	status	description

status is keep, discard or crash. Use 0.000000 and 0.0 for crashes. No commas in descriptions.

## The experiment loop

LOOP FOREVER:
1. Note the current branch and commit.
2. Change `train.py` with one idea.
3. git commit.
4. `uv run train.py > run.log 2>&1`
5. `grep "^val_bpb:\|^peak_vram_mb:" run.log`
6. Empty output means a crash: `tail -n 50 run.log`, fix if trivial, otherwise log crash.
7. Record the row in results.tsv.
8. Improved: keep the commit and advance.
9. Equal or worse: `git reset --hard` to the previous commit.

Timeout: kill any run over [10] minutes and treat it as a discard.
Crashes: fix typos and missing imports; skip fundamentally broken ideas.
NEVER STOP: once the loop has begun, do not ask the human whether to continue.
```

## Variations worth trying

- **Two agents**: one proposes ideas into `ideas.md`, the other runs them. Keep the runner on the branch and the proposer read-only.
- **Rigor gate**: on noisy hardware, require two seeds before a keep (see the `autoresearch-mlx` skill's `rigor.py`).
- **Budget ladder**: run 2-minute screens first and promote winners to the 5-minute budget.
