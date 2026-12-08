# awesome-agent-skills

A curated set of [Agent Skills](https://agentskills.io) that teach Claude Code (and any other agent that reads `SKILL.md`) how to work with the autoresearch family of repositories: Karpathy's autonomous LLM-research loop, its parent project nanochat, and the platform forks for macOS, MLX, Windows RTX and AMD.

Every skill is a folder with a `SKILL.md` file. The agent reads the frontmatter to decide when the skill applies and loads the body only when it is needed.

## Skills

### Repository skills

| Skill | Repository | Use it when |
| --- | --- | --- |
| [`autoresearch`](skills/autoresearch) | [karpathy/autoresearch](https://github.com/karpathy/autoresearch) | Running the fixed-budget keep/discard research loop on a single NVIDIA GPU |
| [`nanochat`](skills/nanochat) | [karpathy/nanochat](https://github.com/karpathy/nanochat) | Training, finetuning, evaluating or chatting with a full nanochat model |
| [`autoresearch-macos`](skills/autoresearch-macos) | [miolini/autoresearch-macos](https://github.com/miolini/autoresearch-macos) | Running autoresearch on Apple Silicon (MPS) or CPU with PyTorch |
| [`autoresearch-mlx`](skills/autoresearch-mlx) | [trevin-creator/autoresearch-mlx](https://github.com/trevin-creator/autoresearch-mlx) | Running autoresearch on Apple Silicon with MLX and seed-gated keeps |
| [`autoresearch-win-rtx`](skills/autoresearch-win-rtx) | [jsegov/autoresearch-win-rtx](https://github.com/jsegov/autoresearch-win-rtx) | Running autoresearch natively on Windows with a consumer RTX GPU |
| [`autoresearch-amd`](skills/autoresearch-amd) | [andyluo7/autoresearch](https://github.com/andyluo7/autoresearch) | Running autoresearch on an AMD GPU with ROCm |

### Extension skills

| Skill | Use it when |
| --- | --- |
| [`autoresearch-small-compute`](skills/autoresearch-small-compute) | Shrinking the defaults so the loop produces sane results on a laptop or a small GPU |
| [`experiment-loop`](skills/experiment-loop) | Applying the same keep/discard loop to any project with one measurable metric (bundle size, Lighthouse score, test time, model accuracy) |
| [`results-review`](skills/results-review) | Reading a `results.tsv` after an overnight run and turning it into a short report |

## Install

### Claude Code

Clone the repository and link the skills you want into `~/.claude/skills`:

```bash
git clone https://github.com/dango0812/awesome-agent-skills.git
cd awesome-agent-skills
bash install.sh            # links every skill
bash install.sh autoresearch results-review   # links only these two
```

To make a skill available in a single project instead, copy or link the folder into `<project>/.claude/skills/`.

### Other agents

Any agent that follows the Agent Skills format can load a skill by pointing it at the skill folder. Each `SKILL.md` keeps its instructions self-contained, and bundled `references/` and `scripts/` files are referenced by relative path.

## Layout

```
skills/
  <skill-name>/
    SKILL.md          # frontmatter (name, description) + instructions
    references/       # optional long-form material loaded on demand
    scripts/          # optional helper scripts
install.sh
```

## Contributing

Open a pull request with a new `skills/<name>/SKILL.md`. Keep the `description` under 1024 characters and make it say both what the skill does and when to use it, since that line is what the agent uses to decide whether to load the skill.

## License

MIT
