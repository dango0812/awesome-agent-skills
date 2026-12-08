---
name: autoresearch
description: Run Karpathy's autoresearch loop in a karpathy/autoresearch checkout on a single NVIDIA GPU. Use when asked to set up, kick off or continue an autoresearch run, to edit train.py for an experiment, to read run.log or results.tsv, or to write or tune a program.md for an autonomous research agent.
---

# autoresearch

Autonomous LLM research on one GPU. The agent edits one file (`train.py`), trains for a fixed 5 minutes, checks `val_bpb`, keeps or discards the change, and repeats. The human steers by editing `program.md`, not the Python.

## Repository map

| File | Role | Who edits it |
| --- | --- | --- |
| `prepare.py` | Constants, one-time data prep (downloads shards, trains a BPE tokenizer), dataloader, `evaluate_bpb` | Nobody. Read-only ground truth. |
| `train.py` | Full GPT model, Muon + AdamW optimizer, training loop | The agent. The only file that changes. |
| `program.md` | Instructions for the agent: setup, loop, logging rules | The human. |
| `pyproject.toml` | Dependencies, managed by `uv` | Nobody during a run. No new packages. |
| `results.tsv` | Experiment log, untracked by git | The agent appends one row per run. |
| `analysis.ipynb` | Notebook for plotting `results.tsv` | Optional. |

Requirements: one NVIDIA GPU (tested on H100), Python 3.10+, `uv`.

## Setup (once)

```bash
curl -LsSf https://astral.sh/uv/install.sh | sh   # if uv is missing
uv sync
uv run prepare.py        # ~2 min: downloads data, trains tokenizer into ~/.cache/autoresearch/
uv run train.py          # ~5 min: one manual experiment to confirm the setup works
```

If `~/.cache/autoresearch/` has no shards or tokenizer, stop and tell the human to run `uv run prepare.py`. Do not run it on their behalf inside an autonomous loop.

## Starting a run

Follow `program.md` in the repository. The upstream protocol is:

1. Agree on a run tag with the human (date-based, e.g. `dec8`). The branch `autoresearch/<tag>` must not exist yet.
2. `git checkout -b autoresearch/<tag>` from the current master.
3. Read `README.md`, `prepare.py` and `train.py` in full. The repo is small enough to hold in context.
4. Verify the cached data exists.
5. Create `results.tsv` with only the header row. Leave it untracked.
6. Confirm the setup with the human, then start the loop and do not ask again.

The first experiment is always the unmodified baseline so every later row has a reference.

## The experiment loop

```
LOOP FOREVER:
  1. note the current branch and commit
  2. change train.py with one idea
  3. git commit
  4. uv run train.py > run.log 2>&1        # never tee, never let output flood context
  5. grep "^val_bpb:\|^peak_vram_mb:" run.log
  6. empty grep means a crash, so tail -n 50 run.log, fix if trivial, otherwise log crash and move on
  7. append a row to results.tsv (do not commit it)
  8. val_bpb lower than the best so far: keep the commit and advance
  9. equal or worse: git reset --hard to the previous commit
```

Rules that the loop must respect:

- Only `train.py` changes. `prepare.py`, `pyproject.toml` and `evaluate_bpb` are off limits.
- The time budget is fixed at 5 minutes of training wall clock. Model size, batch size and architecture are free; the budget is not.
- A run that passes 10 minutes is killed and treated as a discard.
- VRAM is a soft constraint. A moderate rise for a real gain is acceptable; a blow-up is not.
- Simplicity wins ties. A 0.001 gain that adds 20 hacky lines is a discard. A 0.001 gain from deleting code is a keep. Equal result with simpler code is a keep.
- Rewinding further back than the last commit is allowed but should almost never happen.
- Once the loop has started, never pause to ask whether to continue. The human reads the log in the morning.

## Logging format

`results.tsv` is tab-separated with a header and five columns:

```
commit	val_bpb	memory_gb	status	description
a1b2c3d	0.997900	44.0	keep	baseline
b2c3d4e	0.993200	44.2	keep	increase LR to 0.04
c3d4e5f	1.005000	44.0	discard	switch to GeLU activation
d4e5f6g	0.000000	0.0	crash	double model width (OOM)
```

- commit: 7-character short hash
- val_bpb: six decimals, `0.000000` on crash
- memory_gb: `peak_vram_mb / 1024`, one decimal, `0.0` on crash
- status: `keep`, `discard` or `crash`
- description: short, no commas (commas break downstream tools)

## Metric

`val_bpb` is validation bits per byte: lower is better and independent of vocabulary size, so a tokenizer or embedding change is compared fairly against the baseline. Extract it with `grep "^val_bpb:" run.log`.

## Choosing experiments

Work through ideas in rough order of expected payoff and low risk:

1. Learning rates and schedule (matrix LR, scalar LR, warmup, cooldown fraction)
2. Batch size (`TOTAL_BATCH_SIZE`, keep powers of two) and `DEVICE_BATCH_SIZE`
3. Depth and width via `DEPTH` (most sizes are derived from it)
4. Attention pattern (`WINDOW_PATTERN`, e.g. `"SSSL"` vs `"L"`)
5. Optimizer details (Muon momentum, weight decay, AdamW betas)
6. Architecture tweaks (activation, normalization placement, embeddings tying)

Change one thing per run so the TSV stays interpretable. Prefer ideas that remove code.

## Writing or tuning program.md

`program.md` is the human's lever. When asked to improve it, keep the structure of the upstream file (Setup, Experimentation, Logging results, The experiment loop) and add only what changes agent behaviour: a prioritized idea list, hard stops, platform notes, or a second agent's role. See [references/program-md-template.md](references/program-md-template.md) for a reusable skeleton.

## Related skills

- `autoresearch-small-compute` for laptops and small GPUs
- `autoresearch-macos`, `autoresearch-mlx`, `autoresearch-win-rtx`, `autoresearch-amd` for the platform forks
- `results-review` for summarizing a finished run
- `nanochat` for the parent project with multi-GPU and wider platform support
