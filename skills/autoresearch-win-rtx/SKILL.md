---
name: autoresearch-win-rtx
description: Run the jsegov/autoresearch-win-rtx fork, a native Windows port of autoresearch for desktop consumer NVIDIA RTX GPUs (Turing through Blackwell). Use when autoresearch must run on Windows without WSL, when checking whether a GPU and its VRAM are supported, when using the smoke test, or when the eager-mode autotune cache needs refreshing.
---

# autoresearch-win-rtx

Windows-native fork of karpathy/autoresearch for desktop RTX cards. It removes the Linux/H100 path and limits changes to compatibility and stability on the consumer target. The loop and logging are the upstream ones, so load the `autoresearch` skill for the protocol and use this skill for the Windows layer.

## What differs from upstream

- Default dataset is `karpathy/tinystories_gpt4_clean` (lower entropy, suits small models).
- Attention is PyTorch SDPA, execution is eager: no FlashAttention-3 and no `torch.compile` fast path.
- Supported profiles run a short eager-mode autotune pass at startup and cache the chosen batch size and checkpointing strategy per GPU and runtime fingerprint.
- Added `--smoke-test` flag on `train.py` for a quick post-setup check.

Explicit non-goals: FA3/H100 paths, Triton-for-Windows stacks, AMD/ROCm, Apple Metal, multi-GPU.

## Requirements

- One desktop NVIDIA GPU (laptop GPUs are not officially supported)
- Minimum VRAM: Turing 8 GB or more; Ampere, Ada, Blackwell 10 GB or more. RTX 2060 6 GB is out of support.
- Python 3.10+, `uv`, official PyTorch CUDA wheels
- Tested hardware: RTX 3080 10 GB. Other SKUs in the matrix (2060 12GB, 2080 Ti, 3060 12GB, 3090, 4060 Ti 16GB, 4090, 5060 Ti 16GB, 5090) are supported but less field-tested.

## Setup and run (PowerShell)

```powershell
powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"
uv sync
uv run prepare.py
uv run train.py --smoke-test     # quick check that the stack works
uv run train.py                  # one 5-minute experiment
```

Then point the agent at `program.md` with permissions disabled.

## Autotune cache

| Env var | Effect |
| --- | --- |
| `AUTORESEARCH_DISABLE_AUTOTUNE=1` | Skip the autotune pass and use the values in `train.py` as written |
| `AUTORESEARCH_AUTOTUNE_REFRESH=1` | Discard the cached decision and re-run autotune once |

Refresh the cache after a driver or PyTorch upgrade, or after changing the model shape enough that the cached batch size no longer fits. When the agent edits `DEPTH` or `MAX_SEQ_LEN` in the loop, a cached batch size from a smaller model can cause an OOM that looks like a bad idea; refresh before logging it as a crash.

## Windows-specific notes for the loop

- Use PowerShell redirection in the loop step: `uv run train.py *> run.log`, then `Select-String "^val_bpb:|^peak_vram_mb:" run.log`.
- Short git hashes, tab-separated `results.tsv` and the keep/discard rules are identical to upstream.
- Windows Defender real-time scanning on the data cache folder slows the dataloader; exclude the cache directory if tokens/sec is far below expectation.
- Close other GPU-heavy apps (browsers with hardware acceleration, games) so the 10 GB floor is real.

## Related skills

- `autoresearch` — loop, logging and program.md
- `autoresearch-small-compute` — further shrinking for 8 to 12 GB cards
- `results-review` — summarizing the night's results.tsv
