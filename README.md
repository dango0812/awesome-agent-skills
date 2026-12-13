<p align="center"><img src="docs/banner.svg" alt="awesome-agent-skills" width="100%"></p>

<p align="center">English | <a href="./README-ko_kr.md">한국어</a></p>

One skill set for Claude Code that hands the agent the expert rules for each request, from code to Excel, Word, slides, SEO and data, and has it check the result before it says done. 24 skills at 13.3 MB and 809 topic files.

## Install

```bash
npx skills add dango0812/awesome-agent-skills -g
```

In Claude Code, the plugin also turns on the hooks that hand over the rules.

```
/plugin marketplace add dango0812/awesome-agent-skills
/plugin install awesome-agent-skills@dango0812
```

With `npx skills`, copy the `hooks` block of [plugin/hooks/hooks.json](plugin/hooks/hooks.json) into `.claude/settings.json` and replace `${CLAUDE_PLUGIN_ROOT}` with `${CLAUDE_PROJECT_DIR}/.claude`.

## How it works

![How it works](docs/how-it-works.svg)

![Skill map](docs/skills-map.svg)

## Measured

The same 15 everyday tasks, run twice by each setup in a fresh folder. A script scores every result with yes or no checks, 204 per setup.

![Checks passed against tokens spent](docs/tradeoff.svg)

![Where the results differ](docs/differences.svg)

| Setup | Checks passed | Checks missed | Cost per task | Time per task | Tokens per task |
| --- | --- | --- | --- | --- | --- |
| Claude Code alone | 93.1% | 14 | $0.19 | 31 s | 181k |
| obra/superpowers | 93.6% | 13 | $0.23 | 34 s | 229k |
| awesome-agent-skills v2.0.0 | 98.0% | 4 | $0.56 | 91 s | 616k |
| awesome-agent-skills v2.1.0 | 99.0% | 2 | $0.41 | 66 s | 429k |

![Checks passed by area](docs/benchmark.svg)

![Cost and time](docs/cost.svg)

Three screens built from the same request, then clicked through in a browser: search, filters, sorting, form errors, keyboard focus, a phone-width screen and an accessibility scan.

![Screens checked in a browser](docs/screens.svg)

- The gain is in what a reviewer would send back. A real PivotTable instead of a typed table, Word heading styles instead of bold lines, tests for new code.
- The data and marketing tasks were passed by every setup, so there the set costs more without changing the result.
- It spends about twice the tokens of Claude Code alone. It reads the rules and checks its own work, which takes 12 turns where the plain agent takes 6, and every turn reads the conversation again.
- v2.1.0 costs 26% less than v2.0.0 and takes 27% less time, with two fewer misses.
- The screens ran once per setup, so their gap of one check is small.
- Three checks were found to fail correct answers and were fixed. Every result was graded again with the same checks, and each result file says why.

`node bench/run.mjs` and `node bench/visual.mjs` run the same tests again, and `node bench/charts.mjs` draws the charts from the kept results. Every run's files, screenshots and checks are in [bench/evidence](bench/evidence).

## Skills

The skill list and where each one came from are in [docs/sources.md](docs/sources.md).

## License

MIT
