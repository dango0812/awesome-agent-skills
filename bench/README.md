# Benchmark

Results are in [evidence/README.md](evidence/README.md).

```bash
node bench/run.mjs        # everyday tasks, scored by scripts
node bench/visual.mjs     # three screens, checked in a browser
node bench/evidence.mjs   # keeps the results of run.mjs in evidence/
```

Both need the `claude` CLI, signed in. `visual.mjs` also needs `npm` and Edge on Windows, or `BENCH_BROWSER=chromium`.

| Option | Default | What it does |
| --- | --- | --- |
| `--runs` | 3 | runs per task and setup, `run.mjs` only |
| `--jobs` | 2 | runs at the same time |
| `--only` | every task | tasks to run, such as `slides,word` |
| `--modes` | `base,skills` | setups to compare |
| `--model` | your default | the model the CLI uses |
| `--regrade <folder>` | | grades kept screens again after a check changes, `visual.mjs` only |
| `--chart base=A,skills=B` | | draws `docs/benchmark.svg` from kept screens, `visual.mjs` only |

| Environment variable | What it does |
| --- | --- |
| `AAS_SKILL_DIR` | the dispatch skill to test, such as a copy of an older release |
| `AAS_SKILL_LABEL` | the version name kept with the result, such as `v2.0.0` |
| `AAS_WORK_DIR` | where runs happen. The default is outside your home folder, so your own CLAUDE.md does not reach the runs |

## Setups

| Mode | What the agent gets |
| --- | --- |
| `base` | nothing from this repository |
| `skills` | the dispatch skill and the hooks a plugin install adds |
| `superpowers` | the Markdown skills of [obra/superpowers](https://github.com/obra/superpowers) and its start hook. Needs `SUPERPOWERS_DIR` |
| `flat`, `roles`, `nopanel` | other layouts of the same cards, kept to compare |

## What is measured

| Area | Tasks | Checks |
| --- | --- | --- |
| Code | bug fix, small feature, a function from a spec, review of a diff, review with eight planted defects, a cache bug | 43 |
| App defects | a refused forced tool choice, a stuck save queue, answer keys that ignore Korean input, missing theme tokens | 30 |
| Documents | Excel, a pivot table, slides, Word | 27 |
| Writing | status email | 7 |
| Data | a question about a CSV with a trap in it | 4 |
| Marketing | SEO audit of a page | 8 |
| Screens | order list, settings form, delete dialog with undo, each opened in Edge and clicked through | 36 |

Every check is a yes or no that a script decides. Every run starts in a fresh folder with only the task files, and built-in CLI skills stay on in every setup, so this repository is the only difference. The checks overlap with what the cards teach, which favors the skills. A few runs per task is a small sample.
