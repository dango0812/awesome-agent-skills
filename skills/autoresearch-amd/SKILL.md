---
name: autoresearch-amd
description: Run the andyluo7/autoresearch fork, listed upstream as the AMD GPU variant of autoresearch. Use when autoresearch must run on an AMD GPU through ROCm, when a CUDA-only path (FlashAttention-3, torch.compile) has to be replaced, or when verifying that PyTorch actually sees the AMD device before starting a run.
---

# autoresearch-amd

Fork of karpathy/autoresearch that upstream lists under "Notable forks" as the AMD option. Its README text largely matches upstream and does not spell out the ROCm changes, so treat this skill as the procedure for making the loop work on AMD and verify against the fork's actual code before relying on any assumption. The loop, files and logging format are the upstream ones; load the `autoresearch` skill for them.

## Before the first run

1. Read `train.py` and `prepare.py` in the fork and diff them against upstream: `git diff upstream/master -- train.py prepare.py`. That diff is the real list of AMD changes.
2. Confirm PyTorch is the ROCm build and the GPU is visible:

```bash
uv run python -c "import torch; print(torch.__version__, torch.version.hip, torch.cuda.is_available(), torch.cuda.get_device_name(0))"
```

`torch.version.hip` must be a version string, not `None`. `torch.cuda.*` is the correct API on ROCm; there is no separate `torch.rocm`.

3. If `uv sync` pulled CUDA wheels, point `pyproject.toml` or `uv` at the ROCm index for the installed ROCm version, then re-sync. This is the one allowed change to dependencies and it happens before the loop starts, never inside it.

## Setup and run

```bash
curl -LsSf https://astral.sh/uv/install.sh | sh
uv sync
uv run prepare.py
uv run train.py
```

Then point the agent at `program.md` with permissions disabled.

## Replacing CUDA-only paths

| Upstream feature | On ROCm | Replacement |
| --- | --- | --- |
| FlashAttention-3 kernels | Unavailable | PyTorch SDPA with an explicit causal / sliding-window mask (same approach as the macOS fork and nanochat's fallback) |
| `torch.compile` with Inductor | Works on recent ROCm but can fail on some ops | Keep it, and fall back to eager if the first run crashes in compile |
| bfloat16 | Supported on CDNA and RDNA3+ | Keep; use float32 if loss goes NaN on older cards |
| Peak VRAM via `torch.cuda.max_memory_allocated` | Works | No change; `peak_vram_mb` logging stays valid |

## Useful environment variables

- `HSA_OVERRIDE_GFX_VERSION=<x.y.z>` — makes an unofficially supported consumer card report a supported architecture (commonly needed on RDNA cards).
- `HIP_VISIBLE_DEVICES=0` — pin the loop to one GPU on multi-GPU boxes.
- `PYTORCH_HIP_ALLOC_CONF=expandable_segments:True` — reduces fragmentation OOMs on long loops.

## Notes for the loop

- Establish the baseline on this machine first; numbers are not comparable with H100 runs.
- Treat the first crash of any new op as a platform question, not an idea failure: check `tail -n 50 run.log` for `HIP` or `hipErrorNoBinaryForGpu` before logging `crash`.
- Keep `WINDOW_PATTERN = "L"` if banded attention is slow without FA3.

## Related skills

- `autoresearch` — loop, logging and program.md
- `nanochat` — reference implementation of the attention fallback and device detection
- `autoresearch-small-compute` — for smaller AMD cards
