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

Six real requests on a Next.js app repository, with one run per setup and the same checks for all. The requests were a bug fix, link previews, a README update, a PR description, login copy and a 404 animation.

| Setup | Checks passed | Requests fully done | Cost |
|---|---|---|---|
| awesome-agent-skills v2.1.2 | 81 of 88 | 4 of 6 | $3.30 |
| superpowers v7.1.0 | 79 of 88 | 2 of 6 | $4.15 |
| Claude Code, no skill set | 78 of 88 | 1 of 6 | $2.45 |

An earlier run of Claude Code with no skill set on the same requests passed 82. No setup finished the bug fix within 12 minutes.

## Skills

The skill list and where each one came from are in [docs/sources.md](docs/sources.md).

## License

MIT
