# awesome-agent-skills

Agent skills distilled from well-known repositories. Each skill takes the core of one project — the files that matter, the commands, the rules an agent must not break, the platform traps — and packs it into a `SKILL.md` that Claude Code (or any agent that reads the [Agent Skills](https://agentskills.io) format) can load on demand.

The first set covers the autoresearch family: Karpathy's autonomous LLM-research loop, its parent project nanochat, and the community forks for macOS, MLX, Windows RTX and AMD. On top of those, three extension skills generalize the pattern so the same loop runs on a laptop, on a non-ML codebase, and produces a readable report in the morning.

## How the skills connect

![Skill map: source repositories on the left, distilled skills in the middle, extension skills on the right](docs/skills-map.svg)

- Blue arrows: the skill's content was distilled from that repository's README, `program.md` and code layout.
- Dashed arrows: platform skills do not repeat the loop; they load the `autoresearch` skill for it and add only their own layer.
- Green arrows: the keep/discard pattern generalized into skills that no longer need a GPU.

## Skills

### Distilled from a repository

| Skill | Source | Use it when |
| --- | --- | --- |
| [`autoresearch`](skills/autoresearch) | [karpathy/autoresearch](https://github.com/karpathy/autoresearch) | Running the fixed-budget keep/discard research loop on a single NVIDIA GPU |
| [`nanochat`](skills/nanochat) | [karpathy/nanochat](https://github.com/karpathy/nanochat) | Training, finetuning, evaluating or chatting with a full nanochat model |
| [`autoresearch-macos`](skills/autoresearch-macos) | [miolini/autoresearch-macos](https://github.com/miolini/autoresearch-macos) | Running autoresearch on Apple Silicon (MPS) or CPU with PyTorch |
| [`autoresearch-mlx`](skills/autoresearch-mlx) | [trevin-creator/autoresearch-mlx](https://github.com/trevin-creator/autoresearch-mlx) | Running autoresearch on Apple Silicon with MLX and seed-gated keeps |
| [`autoresearch-win-rtx`](skills/autoresearch-win-rtx) | [jsegov/autoresearch-win-rtx](https://github.com/jsegov/autoresearch-win-rtx) | Running autoresearch natively on Windows with a consumer RTX GPU |
| [`autoresearch-amd`](skills/autoresearch-amd) | [andyluo7/autoresearch](https://github.com/andyluo7/autoresearch) | Running autoresearch on an AMD GPU with ROCm |

### Extensions

| Skill | Use it when |
| --- | --- |
| [`autoresearch-small-compute`](skills/autoresearch-small-compute) | Shrinking the defaults so the loop produces sane results on a laptop or a small GPU |
| [`experiment-loop`](skills/experiment-loop) | Applying the same keep/discard loop to any project with one measurable metric (bundle size, Lighthouse score, test time, model accuracy) |
| [`results-review`](skills/results-review) | Reading a `results.tsv` after an overnight run and turning it into a short report |

## What was taken from each source

Every skill was written from the public material of its source. This table says which parts went in, so a reader can check the skill against the original.

| Skill | Pulled from | What went into the skill |
| --- | --- | --- |
| `autoresearch` | README, `program.md`, file list | Three-file layout and who edits what; setup commands; the run-tag and branch protocol; the LOOP FOREVER steps; `results.tsv` columns and example rows; the 5-minute budget, 10-minute kill, VRAM-as-soft-constraint and simplicity criterion; `val_bpb` definition; the "never stop" rule. Added: an ordered idea list and a reusable `program.md` template. |
| `nanochat` | README | The `--depth` single dial; `uv sync` extras; speedrun, chat, research-run and CPU commands; `NANOCHAT_DTYPE` and the per-platform precision table; module and script layout; `val_bpb`, CORE and MFU metrics; the AI-disclosure contribution policy. Added: which nanochat pieces to borrow when porting autoresearch. |
| `autoresearch-macos` | README | MPS/CPU support claim; FlashAttention-3 removal and SDPA fallback; `torch.compile`, batch-size and optimizer-dtype changes; TinyStories recommendation; the stale "NVIDIA required" sentence as a warning. Added: a troubleshooting table. |
| `autoresearch-mlx` | README | MLX backend; AdamW-only default; smaller eval budget; 6 to 7 minute experiments; `rigor.py` commands, seeds and confidence; `rigor_ledger.jsonl`; the 0.03 noise band; the 2.667 → 1.808 public walk and the M4 Max / Mac Mini results. Added: a keep policy that uses the gate and MLX coding notes. |
| `autoresearch-win-rtx` | README | TinyStories default dataset; SDPA + eager execution; VRAM floors per GPU generation and the supported SKU list; PowerShell install; `--smoke-test`; the autotune cache and its two env vars; stated non-goals. Added: PowerShell loop commands and Windows-specific slowdowns. |
| `autoresearch-amd` | README (upstream text), "Notable forks" listing | The fact that the README does not document the ROCm changes, so the skill starts with a diff against upstream and a device check. Added: ROCm replacements for CUDA-only paths and useful HIP env vars. |
| `autoresearch-small-compute` | Upstream README section on small machines | The ordered list: TinyStories, lower `vocab_size`, lower `MAX_SEQ_LEN` and raise `DEVICE_BATCH_SIZE`, lower `EVAL_TOKENS`, lower `DEPTH`, `WINDOW_PATTERN = "L"`, lower `TOTAL_BATCH_SIZE`. Added: starting points per machine class and a checklist for whether the shrink worked. |
| `experiment-loop` | `program.md` structure | The Setup / Rules / Logging / Loop skeleton and the keep-or-revert discipline, with the GPU parts replaced by a metric command, an editable surface and a guardrail command. |
| `results-review` | `results.tsv` format | The five columns and status values, read by a bundled script that reports baseline, best, delta and per-keep steps. |

## Install

### Claude Code

```bash
git clone https://github.com/dango0812/awesome-agent-skills.git
cd awesome-agent-skills
bash install.sh                                # links every skill into ~/.claude/skills
bash install.sh autoresearch results-review    # links only these two
```

To make a skill available in one project only, copy or link `skills/<name>` into `<project>/.claude/skills/<name>`.

### Other agents

Any agent that follows the Agent Skills format can load a skill by pointing it at the skill folder. Each `SKILL.md` is self-contained, and bundled `references/` and `scripts/` files are referenced by relative path.

## How to use a skill

Claude Code reads every skill's `description` at startup and loads the body only when a request matches it. There is nothing to type to "turn on" a skill; a request that matches the description is enough. To force one, name it with a slash.

| You want | Type something like |
| --- | --- |
| Start an autoresearch run | `Look at program.md and let's kick off a new experiment. Setup first.` (inside the autoresearch checkout, permissions disabled) |
| Force a specific skill | `/autoresearch set up a run tagged dec8 and establish the baseline` |
| Run on a Mac with PyTorch | `This is the macos fork. Check the device in use, then start the loop.` |
| Decide whether a small gain is real | `val_bpb moved by 0.01. Gate it with rigor.py before keeping.` |
| Windows RTX card | `Run the smoke test, refresh the autotune cache, then start the loop.` |
| AMD card | `Verify torch sees the ROCm device and diff train.py against upstream before the first run.` |
| Laptop or small GPU | `Shrink the defaults for an M2 MacBook with 16 GB before the baseline run.` |
| Non-ML project | `Set up an experiment loop: metric is the gzipped JS bundle size from npm run build, lower is better, only touch src/ and vite.config.ts, tests must pass.` |
| Morning report | `Summarize results.tsv from last night's run and tell me what to try next.` |

The skills assume the agent is already inside the target repository with the tools the loop needs (`uv`, `git`, a shell). They do not install anything on their own.

## Wanted skills

Skills this collection should grow next. Each one is a gap that showed up while writing the current set.

| Skill | What it should contain | Why |
| --- | --- | --- |
| `autoresearch-multi-gpu` | One branch per GPU (`autoresearch/<tag>-gpu0`, `-gpu1`), `CUDA_VISIBLE_DEVICES` pinning, merging the best of several TSVs | Upstream hints at the naming but gives no procedure |
| `autoresearch-ideas` | A second, read-only agent that proposes ranked ideas into `ideas.md` from the literature and from the TSV history | The runner's ideas dry up after the easy wins |
| `autoresearch-watchdog` | A supervisor that kills runs over the time limit, restarts the loop after a crash, and pings a channel on a keep | The "never stop" rule needs a process that keeps the agent alive |
| `nanochat-finetune` | SFT, RL and eval commands, dataset layout in `tasks/`, what changes between depth classes | The current `nanochat` skill covers pretraining; the chat half is thin |
| `tinystories-swap` | Exact `prepare.py` edits for switching the dataset and tokenizer, with a check that `evaluate_bpb` still runs | Three forks recommend the swap; none spells out the edits |
| `skill-lint` | Frontmatter checks (name matches folder, description under 1024 chars, relative links resolve) and a CI workflow | Keeps this repository honest as it grows |

Open an issue or a pull request for any of these, or for a repository that deserves the same treatment.

## Layout

```
skills/
  <skill-name>/
    SKILL.md          # frontmatter (name, description) + instructions
    references/       # optional long-form material loaded on demand
    scripts/          # optional helper scripts
docs/
  skills-map.svg      # the diagram above
install.sh
```

## Contributing

Open a pull request with a new `skills/<name>/SKILL.md`. Keep the `description` under 1024 characters and make it say both what the skill does and when to use it, since that line is what the agent uses to decide whether to load the skill. Say in the PR which source material the skill was distilled from.

## License

MIT
