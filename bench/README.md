# Benchmark

Runs the same nine tasks twice, once with no skills and once with this skill set, and scores what comes back.

```bash
node bench/run.mjs
```

It needs the `claude` CLI, signed in. Options are `--runs 3`, `--jobs 2` and `--only <task>`. Results land in `bench/results` as JSON, with a summary printed at the end.

## What is measured

| Area | Tasks | Checks |
| --- | --- | --- |
| Code | bug fix, small feature, review of a diff | 16 |
| Documents | Excel, slides, Word | 17 |
| Writing | status email | 6 |
| Data | a question about a CSV with a trap in it | 4 |
| Marketing | SEO audit of a page | 6 |

Each check is a yes or no that a script decides, such as whether the reported order now totals 2250, whether totals are formulas, or whether the ask comes in the first 80 words. The score is the share of checks passed. Tokens, cost, time and turns come from the CLI.

## How a run is set up

- Every run gets a fresh temporary folder with only the task files.
- The run with skills gets `plugin/skills/dispatch` copied into `.claude/skills`. The run without them starts with skills switched off.
- User settings are left out with `--setting-sources project`, so both runs start the same way.
- The agent may edit files and run shell commands in that folder without asking.

## Read the numbers with care

- The checks are habits a careful person would agree with, but they overlap with what the cards teach. That favors the run with skills.
- Nine tasks and a few runs each is a small sample. Look at the size of the gap, not the decimals.
- One model and one CLI version per result file. Both are recorded in it.
