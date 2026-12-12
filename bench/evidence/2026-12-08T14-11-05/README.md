# Examples

The same 2 tasks, run with and without the skill set. 2 tasks, 14 checks, 1 run per setup. claude-opus-5-5, claude-haiku-5-5, Claude Code 2.1.296.

![Benchmark](benchmark.svg)

`index.html` has the same numbers with a preview of every file. `files/` holds what each run wrote.

| Task | Area | Without skills | With skills | Skills applied |
| --- | --- | --- | --- | --- |
| [Fix a bug from a customer report](files/bugfix) | Code | 5 / 5 | 5 / 5 |  |
| [Build a small feature from a spec](files/feature) | Code | 5 / 6 | 5 / 6 |  |

The checks overlap with what the skills teach, which favors the runs with skills. The files are from the first run of each setup.
