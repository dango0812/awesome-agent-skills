---
name: autoresearch-small-compute
description: Shrink autoresearch (or any of its forks) so a 5-minute run on a laptop, Mac or 8 to 16 GB GPU produces a model worth sampling from. Use when val_bpb barely moves, runs OOM, tokens/sec is tiny, or the user asks how to tune DEPTH, vocab_size, MAX_SEQ_LEN, EVAL_TOKENS, DEVICE_BATCH_SIZE, TOTAL_BATCH_SIZE or WINDOW_PATTERN for a small machine.
---

# autoresearch-small-compute

Upstream autoresearch defaults target an H100. On a small machine the same 5 minutes buys a few hundred steps of a model that never gets past noise. This skill is the ordered ladder of changes, taken from the upstream README's guidance for small forks, that makes the loop meaningful again.

Apply it once, before the baseline run, as a one-time setup commit. After that the agent is back inside the normal loop and the `autoresearch` skill rules apply (only `train.py` changes during the loop). Changes to `prepare.py` listed below are setup changes made with the human, not loop experiments.

## The ladder (apply top to bottom until a run fits and moves)

| Step | Where | Change | Why |
| --- | --- | --- | --- |
| 1 | `prepare.py` | Switch the dataset to TinyStories (`karpathy/tinystories_gpt4_clean` or similar) | Narrow, low-entropy text; small models reach readable samples |
| 2 | `prepare.py` | Lower `vocab_size` from 8192 to 4096, 2048, 1024, or byte-level 256 | Smaller embedding and output layers, faster steps |
| 3 | `prepare.py` | Lower `MAX_SEQ_LEN`, down to 256 if needed | Attention cost drops quadratically |
| 4 | `train.py` | Raise `DEVICE_BATCH_SIZE` slightly to compensate for step 3 | Tokens per forward/backward = `MAX_SEQ_LEN` times `DEVICE_BATCH_SIZE` |
| 5 | `prepare.py` | Lower `EVAL_TOKENS` | Eval stops eating the budget |
| 6 | `train.py` | Lower `DEPTH` from 8 to 4 (or 3) | Most sizes derive from depth; this is the main complexity knob |
| 7 | `train.py` | Set `WINDOW_PATTERN = "L"` | `"SSSL"` banded attention is slow without fast kernels |
| 8 | `train.py` | Lower `TOTAL_BATCH_SIZE`, keep powers of two, down to around 2^14 | Fewer tokens per optimizer step so the model takes more steps in 5 minutes |

Keep the time budget at 5 minutes. Shrinking the budget instead of the model makes every result incomparable with the rest of the literature around these forks.

## Starting points by machine

These are starting points, not tuned results. Re-establish the baseline after applying them.

| Machine | DEPTH | vocab | MAX_SEQ_LEN | TOTAL_BATCH_SIZE | WINDOW_PATTERN |
| --- | --- | --- | --- | --- | --- |
| M1/M2 MacBook, 8 to 16 GB | 3 to 4 | 1024 to 2048 | 256 | 2^14 | `L` |
| M3/M4 Pro or Max | 4 to 6 | 2048 to 4096 | 512 | 2^15 to 2^16 | `L` |
| RTX 3060 12 GB / 4060 Ti 16 GB | 4 to 6 | 4096 | 512 | 2^15 to 2^16 | `L` |
| RTX 3090 / 4090 24 GB | 6 to 8 | 4096 to 8192 | 1024 | 2^16 to 2^17 | try `SSSL` |
| CPU only | 2 to 3 | 256 to 512 | 128 to 256 | 2^12 to 2^13 | `L` |

The MLX fork's public walk is a worked example: halving `TOTAL_BATCH_SIZE` to 2^16, raising the matrix LR to 0.04 and dropping `DEPTH` to 4 took val_bpb from 2.667 to 1.808.

## How to know the shrink worked

- The baseline run finishes inside the budget with a non-zero number of optimizer steps printed in `run.log`.
- val_bpb drops clearly between the first and last eval of a single run (the model is learning, not idling).
- Sampling from the model after training produces TinyStories-like English, even if it is incoherent.
- Two consecutive baseline runs land within a small band of each other. If the band is wide, lower `EVAL_TOKENS` less aggressively or use the rigor gate from `autoresearch-mlx`.

## After the shrink

Commit the setup as `setup: shrink defaults for <machine>` on the run branch before the baseline so the TSV's first row is the shrunk baseline. From then on follow the `autoresearch` loop unchanged.

## Related skills

- `autoresearch`: loop, logging and program.md
- `autoresearch-macos`, `autoresearch-mlx`, `autoresearch-win-rtx`, `autoresearch-amd`: platform layers
