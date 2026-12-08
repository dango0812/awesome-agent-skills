# awesome-agent-skills

Agent skills for Claude Code, pulled out of well-known repositories. One install, every skill.

![Skill map](docs/skills-map.svg)

## Install

```bash
git clone https://github.com/dango0812/awesome-agent-skills.git
bash awesome-agent-skills/install.sh
```

Links every skill into `~/.claude/skills`. Pass skill names to link only some.

## Skills

| Skill | From | For |
| --- | --- | --- |
| [`autoresearch`](skills/autoresearch) | [karpathy/autoresearch](https://github.com/karpathy/autoresearch) | The 5 minute keep or discard loop on one NVIDIA GPU |
| [`nanochat`](skills/nanochat) | [karpathy/nanochat](https://github.com/karpathy/nanochat) | Training, evaluating and chatting with a nanochat model |
| [`autoresearch-macos`](skills/autoresearch-macos) | [miolini/autoresearch-macos](https://github.com/miolini/autoresearch-macos) | Apple Silicon or CPU with PyTorch |
| [`autoresearch-mlx`](skills/autoresearch-mlx) | [trevin-creator/autoresearch-mlx](https://github.com/trevin-creator/autoresearch-mlx) | Apple Silicon with MLX and a multi-seed gate |
| [`autoresearch-win-rtx`](skills/autoresearch-win-rtx) | [jsegov/autoresearch-win-rtx](https://github.com/jsegov/autoresearch-win-rtx) | Windows with a desktop RTX card |
| [`autoresearch-amd`](skills/autoresearch-amd) | [andyluo7/autoresearch](https://github.com/andyluo7/autoresearch) | AMD through ROCm |
| [`autoresearch-small-compute`](skills/autoresearch-small-compute) | upstream README | Shrinking the defaults for a laptop or a small GPU |
| [`experiment-loop`](skills/experiment-loop) | `program.md` | The same loop on any project with one number to move |
| [`results-review`](skills/results-review) | `results.tsv` | Turning a night of runs into a short report |

## Use

Ask Claude Code for the task and the matching skill loads on its own. `/autoresearch ...` forces one. Examples are in [docs/usage.md](docs/usage.md).

## More

- [docs/sources.md](docs/sources.md), what each skill took from its source
- [docs/roadmap.md](docs/roadmap.md), skills that should come next
- [CONTRIBUTING.md](CONTRIBUTING.md), branch flow and commit convention

## License

MIT
