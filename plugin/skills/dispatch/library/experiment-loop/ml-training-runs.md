# Experiment loops on model training

A worked setup for letting an agent tune a small language model training script overnight, plus the knobs to shrink the run for a small machine.

Keywords: model training, training loop, hyperparameter tuning, neural network, llm training, gpt, val loss, bits per byte, bpb, vram, gpu memory, out of memory, batch size, learning rate, depth, sequence length, vocab size, tokenizer, small gpu, laptop training, 모델 학습, 하이퍼파라미터 튜닝, 학습률, 배치 크기, 검증 손실, GPU 메모리, 메모리 부족

## The shape of the setup

| Piece | Role | Who edits it |
|---|---|---|
| Preparation module | Fixed constants (time budget, sequence length, evaluation size), data download, tokenizer training, data loader, the evaluation function | Nobody during the loop |
| Training script | Model, optimizer, training loop, all hyperparameters | The agent |
| Instruction file | What the agent may do, how to measure, how to log | The human, between loops |

Everything in the training script is fair game, including architecture, optimizer, learning rates, batch size and model size. The only limits are that it runs without crashing, finishes inside the time budget, and uses only the dependencies already declared. The evaluation function is the ground truth and never changes.

## A fair metric

Use validation bits per byte, lower is better. Loss per token changes when the tokenizer or vocabulary size changes, so a change that shrinks the vocabulary could look better while the model got worse. Bits per byte measures prediction quality per byte of raw text, so it compares fairly across vocabulary and architecture changes.

The general lesson for any loop. Normalize the metric by a unit the agent cannot change.

## A fixed wall clock budget

Training runs for a fixed five minutes of wall time, not counting startup and compilation. That makes every run directly comparable whatever the agent does to model size or batch size, and the loop finds the best model for this hardware within that time. The cost is that the results do not transfer to other machines.

Expect about twelve runs an hour and about a hundred over a night. Kill any run past about ten minutes and log it as a failure.

## Reading the result

The training script should end by printing a block of `key: value` lines, for example.

```
---
val_bpb:          0.997900
training_seconds: 300.1
total_seconds:    325.9
peak_vram_mb:     45060.2
mfu_percent:      39.80
total_tokens_M:   499.6
num_steps:        953
num_params_M:     50.3
depth:            8
```

Read only the lines you need.

```bash
grep "^val_bpb:\|^peak_vram_mb:" run.log
```

Log memory in gigabytes, peak megabytes divided by 1024 rounded to one decimal. Memory is a soft limit. Some growth is fine for a real gain, but it must not blow up. Throughput figures such as the utilization percentage and tokens seen help explain why a change helped. A change that raises tokens per second often wins in a fixed time budget simply by seeing more data.

## Typical ideas to try

- Learning rate and schedule, warmup and decay.
- Optimizer settings, or a different optimizer for matrix weights and embeddings.
- Depth against width at the same time budget.
- Batch size, total and per device.
- Attention pattern, such as full attention against alternating local windows.
- Activation function, normalization placement, initialization.
- Removing parts that cost time and give nothing.

Common crash. Doubling width or batch size runs out of GPU memory. Log it as a crash and try a smaller step.

## Shrinking the run for a small machine

On a laptop or a small GPU the defaults sized for a large data center GPU give poor results. Adjust the fixed constants once, before the loop, and record the changes in the setup.

1. **Use lower entropy data.** A narrow dataset such as short, simple generated stories gives reasonable results with far smaller models.
2. **Shrink the vocabulary.** From 8192 down to 4096, 2048 or 1024, or a plain byte level tokenizer with 256 symbols.
3. **Shorten the maximum sequence length,** down to about 256 on a small machine. Raise the per device batch size a little to compensate. Tokens per forward and backward pass is the product of the two.
4. **Evaluate on fewer tokens,** so validation does not eat the budget.
5. **Lower the depth.** Depth is usually the single knob most other sizes derive from. Going from 8 to 4 is a reasonable start.
6. **Use plain full attention** if an alternating banded pattern is slow on your hardware. Measure both.
7. **Lower the total batch size** a lot, keeping it a power of two, for example down to 2 to the 14th, about 16 thousand tokens.

These are starting points, not tested values for your machine. Treat each as an experiment and log it.

## Related

- [loop-setup.md](loop-setup.md), shared keyword time budget, the general setup this example follows.
- [running-the-loop.md](running-the-loop.md), shared keyword out of memory, crash handling in the cycle.
- [experiment-log.md](experiment-log.md), shared keyword val loss, the log columns used here.
- [vet-the-number.md](vet-the-number.md), shared keyword hyperparameter tuning, check that a win is not noise or a broken run.
