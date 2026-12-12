# awesome-agent-skills

English | [한국어](./README-ko_kr.md)

Get AI to do the work right the first time with one skill set, without having to find and download many of them.

![Skill map](docs/skills-map.svg)

- Every request runs one work process first. The goal and what done means, every case, a review from four seats, a test plan, then the work and its proof.
- One request covers planning, building, checking and document work.
- Handles code work from writing and testing to debugging, review and release.
- Handles slides, Excel, Word, PDF, SEO, marketing copy, research, meeting notes and data analysis.
- Applies only the skills that match the role and keywords of the request.
- 24 skills at 13.3 MB in total, with 809 topic files linked by English and Korean keywords.

## Measured

The same 13 everyday tasks, run twice each by Claude Code alone, with v2.0.0 and with v2.1.0. A script scores every result.

| Area | Claude Code alone | v2.0.0 | v2.1.0 |
| --- | --- | --- | --- |
| Code (bug fix, feature, spec, review) | 93%, $0.14 | 95%, $0.38 | 96%, $0.29 |
| Documents (Excel, pivot table, slides, Word) | 81%, $0.24 | 98%, $0.81 | 100%, $0.61 |
| Writing (status email) | 86%, $0.11 | 100%, $0.30 | 100%, $0.16 |
| Data (CSV question with a trap) | 100%, $0.11 | 100%, $0.26 | 100%, $0.18 |
| Marketing (SEO audit) | 100%, $0.11 | 100%, $0.32 | 100%, $0.30 |
| Larger work (board pack of three files, four bugs) | 91%, $0.38 | 100%, $1.08 | 100%, $0.72 |
| All 13 tasks | 89%, $0.20, 33 s | 98%, $0.60, 98 s | 99%, $0.44, 72 s |

Checks passed, then cost and time per task.

Three screens built from the same request and the same starting app, then clicked through in a browser: search, filters, sorting, form errors, keyboard focus, a phone-width screen and an accessibility scan.

![Benchmark](docs/benchmark.svg)

| Screens | Claude Code alone | v2.0.0 | v2.1.0 |
| --- | --- | --- | --- |
| Checks passed | 34/36 | 35/36 | 35/36 |
| Cost for all three | $2.50 | $5.15 | $5.23 |

- v2.1.0 passes 99% of the checks against 89% without the skills, at about 2.2 times the cost.
- Against v2.0.0 it costs 27% less and finishes 27% faster for the same score.
- One run per screen is too few to tell v2.0.0 and v2.1.0 apart there.
- Every run's files, screenshots and checks are in [bench/evidence](bench/evidence/README.md). `node bench/run.mjs` and `node bench/visual.mjs` run them again.

## Install

### macOS, Windows, Linux

```bash
npx skills add dango0812/awesome-agent-skills -g
```

### Claude Code

```
/plugin marketplace add dango0812/awesome-agent-skills
/plugin install awesome-agent-skills@dango0812
```

The plugin also turns on hooks that make Claude use the skills. An install with `npx skills` needs them added by hand, as [docs/hooks.md](docs/hooks.md) shows.

## Skills

The skill list and where each one came from are in [docs/sources.md](docs/sources.md).

## License

MIT
