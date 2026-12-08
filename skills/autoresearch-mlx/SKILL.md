---
name: autoresearch-mlx
description: Run the trevin-creator/autoresearch-mlx fork, an MLX port of autoresearch for Apple Silicon with a multi-seed rigor gate. Use when autoresearch must run on a Mac with MLX instead of PyTorch, when deciding whether a small val_bpb change is real noise, or when using rigor.py and rigor_ledger.jsonl.
---

# autoresearch-mlx

Apple Silicon port of karpathy/autoresearch built on MLX. Training runs natively on unified memory. The `program.md` protocol, the `results.tsv` format and the "only edit train.py" rule all carry over from upstream, so load the `autoresearch` skill for the loop and use this one for the MLX specifics and the rigor gate.

## What differs from upstream

- **Backend**: MLX, no PyTorch and no CUDA.
- **Optimizer**: the public `train.py` ships AdamW only. A Muon variant was explored in a long Mac Mini run but is not a default.
- **Eval**: smaller eval token budget for faster iteration; the `evaluate_bpb` interface in `prepare.py` is unchanged.
- **Timing**: 6 to 7 minutes per experiment (5 minutes of training plus compile and eval).
- **MFU**: reported as a placeholder, since there is no Apple Silicon FLOPs reference.
- **Extra files**: `rigor.py`, `rigor_ledger.jsonl`, `results.tsv` tracked in the repo as history.

## Requirements

Apple Silicon Mac, Python 3.10+, `uv`.

## Setup and run

```bash
curl -LsSf https://astral.sh/uv/install.sh | sh
uv sync
uv run prepare.py
uv run train.py
```

Point Claude Code or another coding agent at `program.md` to start the loop.

## Noise and the rigor gate

Re-running the same `train.py` on this hardware moves val_bpb by about 0.03. A single-run keep/discard decision cannot separate a 0.01 gain from noise. Use `rigor.py` before keeping a small delta:

```bash
uv run rigor.py run "<description of the change>"    # 3 seeds by default
uv run rigor.py run "<change>" --seeds 5 --confidence 0.9
uv run rigor.py best      # best gated result so far
uv run rigor.py log       # the ledger
```

Each gated run writes to `rigor_ledger.jsonl` with bootstrap confidence. Suggested policy for the loop:

1. Any change that improves val_bpb by more than 0.03 in one run: keep as usual.
2. A change inside the noise band: run `rigor.py run` and keep only if the gate passes.
3. Log the gate outcome in the `description` column (e.g. `keep via rigor 3 seeds`).

## Reference results from the fork

- The public walk went from val_bpb 2.667 to 1.8079 with three changes: halve `TOTAL_BATCH_SIZE` to 2^16, raise the matrix LR to 0.04, reduce `DEPTH` from 8 to 4.
- Overnight runs on M4 Max and Mac Mini reached best val_bpb in the 1.29 to 1.35 range.
- The Mac Mini's winning stack (Muon, smaller MLP, lower scalar LR) differed from the M4 Max winners, and some Mini findings did not transfer. Treat hyperparameters as machine-specific and always rebuild the baseline on the current machine.

## Writing MLX code in train.py

- Arrays are lazy; call `mx.eval()` on the loss and optimizer state each step or timings will be wrong.
- Use `mx.compile` on the loss-and-grad function for speed, and disable it first when debugging a crash.
- Unified memory means CPU-side logging does not copy tensors, but keep eval batches modest to leave headroom.

## Related skills

- `autoresearch` — loop, logging and program.md
- `autoresearch-macos` — PyTorch/MPS alternative on the same hardware
- `results-review` — summarizing results.tsv and the rigor ledger together
