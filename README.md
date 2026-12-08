# awesome-agent-skills

Agent skills pulled out of well-known repositories.

Each skill takes one project and keeps only the part an agent needs on the job. Which files matter, what to run, what not to touch, where the platform bites. That goes into a `SKILL.md` that Claude Code loads when a request matches it. Any agent that reads the [Agent Skills](https://agentskills.io) format can use them the same way.

The first batch is the autoresearch family. Karpathy's overnight research loop, the nanochat project it came from, and the forks people made for macOS, MLX, Windows RTX and AMD. Three more skills reuse the same loop on a laptop, on a non-ML codebase, and for writing up the results in the morning.

## How the skills connect

![Skill map](docs/skills-map.svg)

Blue lines mean the skill was written from that repository. Dashed lines mean a platform skill loads the `autoresearch` skill for the loop and only adds its own layer on top. Green lines are the loop reused somewhere that has no GPU.

## Skills

### From a repository

| Skill | Source | Use it for |
| --- | --- | --- |
| [`autoresearch`](skills/autoresearch) | [karpathy/autoresearch](https://github.com/karpathy/autoresearch) | The 5 minute keep or discard loop on one NVIDIA GPU |
| [`nanochat`](skills/nanochat) | [karpathy/nanochat](https://github.com/karpathy/nanochat) | Training, finetuning, evaluating and chatting with a full nanochat model |
| [`autoresearch-macos`](skills/autoresearch-macos) | [miolini/autoresearch-macos](https://github.com/miolini/autoresearch-macos) | autoresearch on Apple Silicon or CPU with PyTorch |
| [`autoresearch-mlx`](skills/autoresearch-mlx) | [trevin-creator/autoresearch-mlx](https://github.com/trevin-creator/autoresearch-mlx) | autoresearch on Apple Silicon with MLX and a multi-seed gate for keeps |
| [`autoresearch-win-rtx`](skills/autoresearch-win-rtx) | [jsegov/autoresearch-win-rtx](https://github.com/jsegov/autoresearch-win-rtx) | autoresearch on Windows with a desktop RTX card |
| [`autoresearch-amd`](skills/autoresearch-amd) | [andyluo7/autoresearch](https://github.com/andyluo7/autoresearch) | autoresearch on an AMD card through ROCm |

### Built on top

| Skill | Use it for |
| --- | --- |
| [`autoresearch-small-compute`](skills/autoresearch-small-compute) | Shrinking the defaults until a laptop or a small GPU gets a model worth looking at |
| [`experiment-loop`](skills/experiment-loop) | The same loop on any project with one number to move. Bundle size, Lighthouse score, test time, accuracy |
| [`results-review`](skills/results-review) | Reading `results.tsv` after a night of runs and writing the short version |

## What came from where

Every skill was written from the public material of its source. This is the list, so anyone can check a skill against the original.

| Skill | Read | Kept |
| --- | --- | --- |
| `autoresearch` | README, `program.md`, file list | The three files and who edits them. Setup commands. Run tag and branch naming. The loop steps. `results.tsv` columns with the example rows. The 5 minute budget, the 10 minute kill, VRAM as a soft limit, the simplicity rule, what `val_bpb` is, the rule to never stop and ask. Added an ordered idea list and a `program.md` template. |
| `nanochat` | README | The single `--depth` dial. `uv sync` extras. The speedrun, chat, research run and CPU commands. `NANOCHAT_DTYPE` and the precision table per platform. Module and script layout. `val_bpb`, CORE and MFU. The rule about disclosing LLM-written code in PRs. Added a note on which pieces to borrow when porting autoresearch. |
| `autoresearch-macos` | README | MPS and CPU support. FlashAttention-3 dropped for SDPA. The `torch.compile`, batch size and optimizer dtype changes. The TinyStories tip. The leftover "NVIDIA required" sentence, kept as a warning. Added a troubleshooting table. |
| `autoresearch-mlx` | README | MLX backend. AdamW only. Smaller eval budget. 6 to 7 minutes per run. `rigor.py` commands, seeds and confidence. `rigor_ledger.jsonl`. The 0.03 noise band. The public walk from 2.667 to 1.808 and the M4 Max and Mac Mini numbers. Added a keep policy that uses the gate, and MLX coding notes. |
| `autoresearch-win-rtx` | README | TinyStories as the default dataset. SDPA and eager mode. VRAM floors per GPU generation and the supported card list. PowerShell install. `--smoke-test`. The autotune cache and its two env vars. The stated non-goals. Added PowerShell loop commands and the usual Windows slowdowns. |
| `autoresearch-amd` | README, the "Notable forks" list upstream | The README does not say what changed for ROCm, so the skill starts with a diff against upstream and a device check. Added ROCm replacements for the CUDA-only parts and the HIP env vars that come up. |
| `autoresearch-small-compute` | The upstream README section on small machines | The order of changes. TinyStories, smaller `vocab_size`, shorter `MAX_SEQ_LEN` with a bigger `DEVICE_BATCH_SIZE`, fewer `EVAL_TOKENS`, lower `DEPTH`, `WINDOW_PATTERN = "L"`, smaller `TOTAL_BATCH_SIZE`. Added starting values per machine and a checklist for whether the shrink worked. |
| `experiment-loop` | The shape of `program.md` | Setup, rules, logging, loop, and the keep or revert habit. The GPU parts are replaced by a metric command, a list of editable files and a guardrail command. |
| `results-review` | The `results.tsv` format | The five columns and the status values, read by a small script that prints baseline, best, delta and each keep. |

## Install

```bash
git clone https://github.com/dango0812/awesome-agent-skills.git
cd awesome-agent-skills
bash install.sh                                # links every skill into ~/.claude/skills
bash install.sh autoresearch results-review    # links only these two
```

For one project only, copy or link `skills/<name>` into `<project>/.claude/skills/<name>`.

Other agents can point at a skill folder directly. Each `SKILL.md` stands on its own and links its `references/` and `scripts/` by relative path.

## How to use one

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

## Skills that should exist next

Gaps that showed up while writing this set.

| Skill | What goes in it | Why |
| --- | --- | --- |
| `autoresearch-multi-gpu` | One branch per GPU (`autoresearch/<tag>-gpu0`, `-gpu1`), `CUDA_VISIBLE_DEVICES` pinning, merging the best rows of several TSVs | Upstream hints at the branch naming and stops there |
| `autoresearch-ideas` | A second, read-only agent that ranks ideas into `ideas.md` from papers and from the TSV history | The runner runs dry after the easy wins |
| `autoresearch-watchdog` | A supervisor that kills runs over the limit, restarts the loop after a crash, and pings a channel on a keep | "Never stop" needs something that keeps the agent alive |
| `nanochat-finetune` | SFT, RL and eval commands, the `tasks/` layout, what changes between depth classes | The `nanochat` skill covers pretraining and not much after it |
| `tinystories-swap` | The exact `prepare.py` edits for the dataset and tokenizer swap, with a check that `evaluate_bpb` still runs | Three forks recommend the swap and none spells out the edits |
| `skill-lint` | Frontmatter checks (name matches the folder, description under 1024 characters, relative links resolve) and a CI workflow | Keeps this repository honest as it grows |

Issues and pull requests for any of these are welcome. Same for a repository that deserves the same treatment.

## Layout

```
skills/
  <skill-name>/
    SKILL.md          # frontmatter (name, description) and the instructions
    references/       # longer material, loaded when needed
    scripts/          # helper scripts
docs/
  skills-map.svg      # the diagram above
install.sh
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for the branch flow, the commit convention and what a skill PR should say.

## License

MIT
