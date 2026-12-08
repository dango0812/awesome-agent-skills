# How to use a skill

Claude Code reads every skill's `description` when it starts and loads the body when a request matches. You do not turn a skill on. You ask for the thing and the skill comes along. If you want a specific one, name it with a slash.

| You want | Say something like |
| --- | --- |
| Start an autoresearch run | `Look at program.md and let's kick off a new experiment. Setup first.` (inside the autoresearch checkout, permissions off) |
| Force one skill | `/autoresearch set up a run tagged dec8 and get the baseline` |
| Mac with PyTorch | `This is the macos fork. Check which device is in use, then start the loop.` |
| Is a small gain real | `val_bpb moved by 0.01. Gate it with rigor.py before keeping.` |
| Windows RTX | `Run the smoke test, refresh the autotune cache, then start the loop.` |
| AMD | `Check that torch sees the ROCm device and diff train.py against upstream before the first run.` |
| Laptop or small GPU | `Shrink the defaults for an M2 MacBook with 16 GB before the baseline run.` |
| Not an ML project | `Set up an experiment loop. The metric is the gzipped JS bundle size from npm run build, lower is better. Only touch src/ and vite.config.ts. Tests have to pass.` |
| Morning report | `Summarize results.tsv from last night and tell me what to try next.` |

The skills assume the agent is already inside the target repository with `uv`, `git` and a shell. They install nothing by themselves.
