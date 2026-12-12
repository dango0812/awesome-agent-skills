# Examples

The same 2 tasks, run with and without the skill set. 2 tasks, 15 checks, 2 runs per setup. claude-haiku-5-5, claude-opus-5-5, Claude Code 2.1.296.

![Benchmark](benchmark.svg)

`index.html` has the same numbers with a preview of every file. `files/` holds what each run wrote.

| Task | Area | Without skills | Entry skill, as shipped | obra/superpowers | Skills applied |
| --- | --- | --- | --- | --- | --- |
| [Review a diff with eight planted defects](files/review8) | Code | 9 / 9 | 9 / 9 | 9 / 9 | code-review |
| [Fix a cache bug with a second cause](files/cachebug) | Code | 6 / 6 | 6 / 6 | 6 / 6 | root-cause |

The checks overlap with what the skills teach, which favors the runs with skills. The files are from the first run of each setup.
