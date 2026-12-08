---
name: nanochat
description: Work inside a karpathy/nanochat checkout, the full LLM training harness that autoresearch is derived from. Use when asked to train, finetune, evaluate or chat with a nanochat model, run speedrun.sh, choose a depth or device batch size, set the compute dtype, or port a nanochat feature (device support, attention fallback) into another project.
---

# nanochat

A minimal, hackable, end-to-end LLM harness: tokenizer training, pretraining, SFT, RL, evaluation and a CLI chat. Designed for one 8×H100 node, but it runs on a single GPU, CPU and Apple MPS with reduced speed.

## One dial: `--depth`

Depth (number of transformer layers) is the only complexity knob. Width, heads, learning rates, horizon and weight decay are derived from it to be compute-optimal. GPT-2 level capability is around depth 26. Any change to the codebase must keep working across all depths.

## Setup

```bash
uv sync --extra gpu          # CUDA
uv sync --extra cpu          # CPU or MPS
source .venv/bin/activate
uv sync --extra gpu --group dev   # adds pytest, matplotlib, transformers
```

## Key commands

| Task | Command |
| --- | --- |
| Full GPT-2 pipeline (~1.5 h on 8×H100) | `bash runs/speedrun.sh` (run inside `screen`) |
| Chat with the trained model | `python -m scripts.chat_cli` |
| Quick research run (d12, ~5 min pretraining) | `torchrun --standalone --nproc_per_node=8 -m scripts.base_train -- --depth=12` plus run name, model tag and reduced eval/sample/save frequency |
| Single GPU | Drop `torchrun`; gradient accumulation takes over, about 8× slower |
| Tiny CPU/MPS example | `runs/runcpu.sh` (weak results, for plumbing checks) |
| Tests | `pytest` (optimizer test needs a GPU) |

VRAM below 80 GB: lower `--device-batch-size` (default 32) until the run fits. The total batch stays the same through gradient accumulation.

## Precision

There is no `torch.amp.autocast`. One global `COMPUTE_DTYPE` in `nanochat/common.py` controls precision; override it with the `NANOCHAT_DTYPE` env var (`float32`, `bfloat16`, `float16`).

- CUDA SM 80+ (A100, H100): bfloat16
- CUDA SM < 80 (V100, T4): float32 by default; float16 available and uses a GradScaler
- CPU and MPS: float32; recent macOS can run bfloat16 on MPS with ~25% less memory

Weights live in fp32 for the optimizer and a custom `Linear` casts them in the forward pass. Embeddings are stored in the compute dtype. float16 enables the GradScaler in `base_train.py`; SFT supports it, RL does not yet.

## Project structure

- `nanochat/` — `gpt.py` (transformer), `engine.py` (KV-cache inference), `optim.py` (AdamW + Muon), `tokenizer.py` (GPT-4-style BPE), `dataloader.py`, `dataset.py`, `core_eval.py`, `loss_eval.py`, `checkpoint_manager.py`, `execution.py` (sandboxed Python tool use), `common.py`
- `scripts/` — `base_train`, `base_eval`, `chat_cli`, `chat_sft`, `chat_rl`, `chat_eval`, `tok_train`, `tok_eval`, `infer_bench`
- `runs/` — `speedrun.sh`, `miniseries.sh`, `scaling_laws.sh`, `runcpu.sh`
- `tasks/` — ARC, GSM8K, MMLU, HumanEval, SmolTalk and other eval/training sets
- `tests/` — attention fallback, engine, sandbox, optimizer, tasks, tokenizer

## Metrics to watch

- `val_bpb` — validation bits per byte, vocab-size invariant; the metric autoresearch borrows
- `core_metric` — DCLM CORE score; GPT-2 (1.6B) scores 0.256525 and beating it is the leaderboard target
- VRAM, `train/mfu`, `train/tok_per_sec`

Optional wandb logging exists for research runs.

## When porting into autoresearch

autoresearch is a single-file simplification of this repo. When an autoresearch fork needs something nanochat already solved, look here first:

- Flash Attention 3 fallback and generic device detection (used by the macOS and Windows forks)
- `COMPUTE_DTYPE` handling for GPUs without bfloat16
- The Muon optimizer implementation in `optim.py`

## Contribution policy

Contributions are judged on improving small-model results under a $1,000 budget, with pretraining speed to GPT-2 capability as the main focus. PRs must disclose substantial LLM-written code the author does not fully understand.

## Related skills

- `autoresearch` for the single-GPU, single-file research loop
- `autoresearch-small-compute` for shrinking either project onto a laptop
