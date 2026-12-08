# awesome-agent-skills

English | [한국어](./README-ko_kr.md)

Many well-known AI skill sets, searched and merged into one. Use AI well and efficiently without visiting each of them, with the latest trends already applied.

![Skill map](docs/skills-map.svg)

## Install

```bash
npx skills add dango0812/awesome-agent-skills
```

Works with Claude Code, Codex, Cursor, OpenCode and other agents that read skills.

| With | Command |
| --- | --- |
| pnpm | `pnpm dlx github:dango0812/awesome-agent-skills` |
| Python | `uvx --from git+https://github.com/dango0812/awesome-agent-skills awesome-agent-skills` |
| Claude Code plugin | `claude plugin marketplace add dango0812/awesome-agent-skills` then `claude plugin install awesome-agent-skills@dango0812` |

## Skills

| Skill | Description |
| --- | --- |
| [`dispatch`](skills/dispatch) | Splits one request into parallel tasks and merges the results |
| [`brainstorm`](skills/brainstorm) | Settles what to build and why before any code |
| [`write-plan`](skills/write-plan) | Breaks work into small tasks that each end with a check |
| [`lean-code`](skills/lean-code) | Solves the task with the least new code |
| [`test-first`](skills/test-first) | A failing test first, then just enough code |
| [`root-cause`](skills/root-cause) | Finds the cause of a bug before fixing it |
| [`code-review`](skills/code-review) | Finds real problems in a diff and handles feedback |
| [`verify-work`](skills/verify-work) | Proves it works before saying it is done |
| [`ui-quality`](skills/ui-quality) | Interfaces that look intentional and work for everyone |
| [`ship-it`](skills/ship-it) | Clean commits, pull requests and releases |
| [`plain-writing`](skills/plain-writing) | Words that read like a person wrote them |
| [`experiment-loop`](skills/experiment-loop) | Improves one number through experiments that are kept or reverted |
| [`retro`](skills/retro) | Turns mistakes into lasting improvements |
| [`handoff`](skills/handoff) | Saves the state so the next session can continue |

Where each one came from is in [docs/sources.md](docs/sources.md).

## License

MIT
