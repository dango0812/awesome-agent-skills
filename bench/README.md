# Benchmark

Runs the same nine tasks with and without this skill set, scores what comes back, and turns the result into a page you can open.

```bash
node bench/run.mjs
node bench/report.mjs
```

The first command needs the `claude` CLI, signed in. The second writes `examples/index.html`, `examples/benchmark.svg` and the files each run produced.

| Option of `run.mjs` | Default | What it does |
| --- | --- | --- |
| `--runs` | 3 | runs per task and setup |
| `--jobs` | 2 | runs at the same time |
| `--only` | every task | one or more tasks, such as `bugfix` or `slides,word` |
| `--model` | your default | the model the CLI uses |
| `--modes` | `base,skills` | the setups to compare |

## Setups

| Mode | What the agent gets |
| --- | --- |
| `base` | nothing from this repository |
| `skills` | the set as it ships, one entry skill that picks cards |
| `flat` | every card as its own skill |
| `roles` | one skill per role, with the core rules of its cards inside |

`flat` and `roles` are built from the same cards when the run starts. They are there to check whether another layout is faster or cheaper than the one that ships.

## What is measured

| Area | Tasks | Checks |
| --- | --- | --- |
| Code | bug fix, small feature, review of a diff | 16 |
| Documents | Excel, slides, Word | 17 |
| Writing | status email | 6 |
| Data | a question about a CSV with a trap in it | 4 |
| Marketing | SEO audit of a page | 6 |

Each check is a yes or no that a script decides, such as whether the reported order now totals 2250, whether totals are formulas, or whether the ask comes in the first 80 words. The score is the share of checks passed. Tokens, cost, time and turns come from the CLI. Which skills the agent applied in each run is recorded too.

## How a run is set up

- Every run gets a fresh temporary folder with only the task files.
- The skills of the setup are copied into `.claude/skills` of that folder. `base` gets none.
- Skills built into the CLI stay on in every setup, so this repository is the only difference.
- User settings are left out with `--setting-sources project`. If a run without skills can still see `dispatch`, the script says so at the end.
- The agent may edit files and run shell commands in that folder without asking.
- What each run wrote is kept under `bench/results`, which git ignores. The report copies the first run of each setup into `examples`.
- A run counts as finished when the agent exits, and anything it left running is stopped. One run can take up to 12 minutes.
- The result file is written after every run, so stopping with Ctrl+C keeps the runs that finished.

## Read the numbers with care

- The checks are habits a careful person would agree with, but they overlap with what the cards teach. That favors the runs with skills.
- Nine tasks and a few runs each is a small sample. Look at the size of the gap, not the decimals.
- One model and one CLI version per result file. Both are recorded in it.
