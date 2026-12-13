<p align="center"><img src="docs/banner.svg" alt="awesome-agent-skills" width="100%"></p>

<p align="center">English | <a href="./README-ko_kr.md">한국어</a></p>

## Install

### npx

```bash
npx skills add dango0812/awesome-agent-skills -g
```

### Claude Code

```
/plugin marketplace add dango0812/awesome-agent-skills
/plugin install awesome-agent-skills@dango0812
```

## How it works

![How it works](docs/how-it-works.svg)

![Skill map](docs/skills-map.svg)

## Measured

![Checks passed against tokens spent](docs/tradeoff.svg)

![Where the results differ](docs/differences.svg)

| Setup | Checks passed | Checks missed | Cost per task | Time per task | Tokens per task |
| --- | --- | --- | --- | --- | --- |
| Claude Code alone | 93.1% | 14 | $0.19 | 31 s | 181k |
| obra/superpowers | 93.6% | 13 | $0.23 | 34 s | 229k |
| awesome-agent-skills v2.1.0 | 99.0% | 2 | $0.41 | 66 s | 429k |

![Checks passed by area](docs/benchmark.svg)

![Cost and time](docs/cost.svg)

## Skills

The skill list and where each one came from are in [docs/sources.md](docs/sources.md).

## License

MIT
