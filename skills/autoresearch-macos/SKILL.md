---
name: autoresearch-macos
description: Run the miolini/autoresearch-macos fork, a PyTorch port of autoresearch for Apple Silicon (MPS) and CPU that keeps NVIDIA support. Use when autoresearch must run on a Mac with PyTorch rather than MLX, when FlashAttention-3 is unavailable, or when a run hits MPS-specific errors around torch.compile, batch size or optimizer dtype.
---

# autoresearch-macos

Fork of karpathy/autoresearch that adds macOS Apple Silicon (MPS) and CPU support while keeping the single-NVIDIA-GPU path. The loop, files and logging format are unchanged from upstream; only the runtime differs. Load the `autoresearch` skill for the loop itself and use this skill for the platform layer.

## What differs from upstream

- No hard dependency on FlashAttention-3. Attention falls back to PyTorch SDPA with a manual sliding-window causal mask.
- `torch.compile` paths that MPS does not support are disabled.
- Batch sizes are lowered to stay within Metal limits.
- Optimizer state is cast explicitly so Muon and AdamW behave on MPS.
- The author recommends the TinyStories dataset as a drop-in replacement at this scale.

## Requirements

Apple Silicon Mac (M1 to M4) or one NVIDIA GPU, Python 3.10+, `uv`.

## Setup and run

```bash
curl -LsSf https://astral.sh/uv/install.sh | sh
uv sync
uv run prepare.py     # one-time data + tokenizer
uv run train.py       # one 5-minute experiment
```

Then point the agent at `program.md` with permissions disabled, exactly as upstream.

## Things to check before trusting a Mac run

- The README's "Platform support" section still carries the upstream sentence that an NVIDIA GPU is required. Read `train.py` and `prepare.py` to confirm the device selection code before assuming MPS works on the current commit.
- Confirm the device actually in use from the first lines of `run.log`. A silent fall back to CPU makes every val_bpb incomparable.
- Expect each experiment to take longer than 5 minutes of wall clock: compile and eval overhead on MPS is larger than on an H100.
- Results are only comparable with other runs on the same machine.

## Troubleshooting

| Symptom | Likely cause | What to try |
| --- | --- | --- |
| `NotImplementedError` for an op on MPS | Unsupported kernel | Set `PYTORCH_ENABLE_MPS_FALLBACK=1` for a CPU fallback of that op, then consider removing the op in `train.py` |
| Out of memory on Metal | Batch too large for unified memory | Lower `DEVICE_BATCH_SIZE`, then `MAX_SEQ_LEN` |
| Very low tokens/sec | Banded attention pattern | Set `WINDOW_PATTERN = "L"` |
| Loss is NaN early | bfloat16 instability on MPS | Try float32 for the compute dtype |

For smaller models that still produce something readable, apply the `autoresearch-small-compute` skill.

## Related skills

- `autoresearch` — the loop, logging rules and program.md
- `autoresearch-mlx` — the MLX-based alternative on the same hardware
- `autoresearch-small-compute` — hyperparameter ladder for small machines
