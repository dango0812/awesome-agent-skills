# Benchmark evidence

## Everyday tasks

Share of checks passed, then cost and time per task.

| Run | Tasks | Runs | Claude Code alone | awesome-agent-skills v2.0.0 | awesome-agent-skills v2.1.0 | v2.1.0 draft, hook fix only | v2.1.0 draft, short SKILL.md |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [2026-12-12T18-24-26](2026-12-12T18-24-26/benchmark.png) | 13 tasks | 2 |  |  | 98.9%, $0.44, 72 s |  |  |
| [2026-12-12T17-52-41](2026-12-12T17-52-41/benchmark.png) r | 13 tasks | 2 |  |  |  |  | 96.1%, $0.38, 58 s |
| [2026-12-12T17-52-37](2026-12-12T17-52-37/benchmark.png) r | 13 tasks | 2 |  | 97.8%, $0.60, 98 s |  |  |  |
| [2026-12-12T17-52-34](2026-12-12T17-52-34/benchmark.png) r | 13 tasks | 2 | 89.4%, $0.20, 33 s |  |  | 98.9%, $0.46, 73 s |  |

## Screens checked in a browser

Checks passed, then cost and time for all screens together.

| Run | Tasks | Runs | Claude Code alone | awesome-agent-skills v2.0.0 | awesome-agent-skills v2.1.0 | v2.1.0 draft, hook fix only | v2.1.0 draft, short SKILL.md |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [visual-2026-12-12T17-52-44](visual-2026-12-12T17-52-44/README.md) r | orders, settings, undo | 1 | 34/36, $2.50, 13 min | 35/36, $5.15, 22 min | 35/36, $5.23, 33 min | 36/36, $4.77, 22 min | 35/36, $4.29, 17 min |

r graded again after a check was fixed, first grading in results-first-grading.json. Runs before 2026-12-13 are in the git history. They ran inside the home folder, so the user's own CLAUDE.md reached every setup.
