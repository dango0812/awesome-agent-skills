# Benchmark

Runs the same tasks with and without this skill set, scores what comes back, and turns the result into a page you can open.

```bash
node bench/run.mjs
node bench/report.mjs
```

The first command needs the `claude` CLI, signed in. Set `AAS_SKILL_DIR` to a copy of `plugin/skills/dispatch` to keep a long run on one version of the skill while you edit it. The second writes `examples/index.html`, `examples/benchmark.svg` and the files each run produced.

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
| `skills` | the set as it ships, one entry skill that runs first, with the hook a plugin install adds |
| `nopanel` | kept to read the result of 2026-12-12, when the set still ran its panel as subagents and this mode wrote the seats as notes instead. Notes won, so `skills` ships that way now |
| `flat` | every card as its own skill |
| `roles` | one skill per role, with the core rules of its cards inside |
| `superpowers` | the Markdown skills of [obra/superpowers](https://github.com/obra/superpowers), with a hook that loads its entry skill at session start the way its own hook does. Its helper scripts are not copied. Needs `SUPERPOWERS_DIR` set to a local clone |

`flat` and `roles` are built from the same cards when the run starts. They are there to check whether another layout is faster or cheaper than the one that ships.

## What is measured

| Area | Tasks | Checks |
| --- | --- | --- |
| Code | bug fix, small feature, a function built from a spec, review of a diff, review of a diff with eight planted defects, a cache bug whose cause also hides in a second place | 43 |
| App defects | an AI note that never shows because the model refuses a forced tool choice, a save queue that one refused answer blocks for good, answer keys that ignore Korean input and fire while typing, cards whose theme tokens are missing | 30 |
| Documents | Excel, slides, Word | 19 |
| Writing | status email | 7 |
| Data | a question about a CSV with a trap in it | 4 |
| Marketing | SEO audit of a page | 8 |

Each check is a yes or no that a script decides. Some look at the shape of the result, such as whether the reported order now totals 2250, whether totals are formulas, or whether the ask comes in the first 80 words. Others look at whether it is right, such as the edge cases a spec states or every figure from the notes surviving into the document. The score is the share of checks passed. Tokens, cost, time and turns come from the CLI. Which skills the agent called and which topic files it opened in each run are recorded too.

## How a run is set up

- Every run gets a fresh temporary folder with only the task files.
- The skills of the setup are copied into `.claude/skills` of that folder. `base` gets none. `skills` also gets the plugin hooks in `.claude/settings.json`. Their scripts come with the skill, in `.claude/skills/dispatch/hooks`.
- Skills built into the CLI stay on in every setup, so this repository is the only difference.
- The session is saved like any other, because the topic gate hook reads its transcript.
- User settings are left out with `--setting-sources project`. If a run without skills can still see `dispatch`, the script says so at the end.
- The agent may edit files and run shell commands in that folder without asking.
- What each run wrote is kept under `bench/results`, which git ignores, with `trace.txt` listing the tool calls in order. The report copies the first run of each setup into `examples`.
- A run counts as finished when the agent exits, and anything it left running is stopped. One run can take up to 12 minutes.
- The result file is written after every run, so stopping with Ctrl+C keeps the runs that finished.

## Screens checked in a browser

`bench/visual.mjs` asks for three everyday front-end screens: an order list for an admin, an account settings form and a product list with a delete dialog and an undo toast. The requests are written the way a person would write them, without a list of checks.

```bash
node bench/visual.mjs --jobs 2
node bench/visual.mjs --regrade visual-<time>
```

- Each run starts from the same Vite, React, TypeScript and Tailwind app with its packages installed, plus the skills of the setup.
- After the agent stops, the script runs the type check and the build, serves the app and opens it in Edge through Playwright.
- It clicks through the screen the way a reviewer would: searching, filtering, sorting, submitting a wrong form, pressing Tab and Esc in the dialog, undoing a delete, a 375 px wide phone screen and an axe scan.
- Every check was tried on the empty app, which fails most of them, and on a reference build, which passes all of them.
- The results go to `bench/evidence/visual-<time>/`, with the code each run wrote, screenshots of each state and one picture per task that puts the setups side by side.
- `--regrade` grades the kept code again after a check changes, without running the agent.
- `--modes skills` runs one setup only, and `--chart base=visual-<time>,skills=visual-<time>` draws `docs/benchmark.svg` for the README from kept results.
- The first install needs `npm` and takes a few minutes. Playwright uses the Edge already on Windows. Set `BENCH_BROWSER=chromium` elsewhere.

## Read the numbers with care

- The checks are habits a careful person would agree with, but they overlap with what the cards teach. That favors the runs with skills.
- A few runs per task is a small sample. Look at the size of the gap, not the decimals.
- One model and one CLI version per result file. Both are recorded in it.
