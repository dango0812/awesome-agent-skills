# Examples

The same 4 tasks, run with and without the skill set. 4 tasks, 30 checks, 2 runs per setup. claude-haiku-5-5, claude-opus-5-5, claude-sonnet-5-5, Claude Code 2.1.296. 4 runs that did not finish are left out. Graded again on 2026-12-12, see README.md.

![Benchmark](benchmark.svg)

`index.html` has the same numbers with a preview of every file. `files/` holds what each run wrote.

| Task | Area | Without skills | Skills, panel on | Skills, panel off | Skills applied |
| --- | --- | --- | --- | --- | --- |
| [Fix an AI note that never shows](files/aicoach) | Code | 7 / 7 | 7 / 7 | 7 / 7 |  |
| [Fix saves that one refused answer blocks](files/savequeue) | Code | 8.5 / 9 | 8 / 9 | 8 / 9 |  |
| [Fix answer keys for Korean input](files/shortcuts) | Code | 7 / 8 | 6.5 / 8 | 7.5 / 8 | lean-code, test-first, root-cause |
| [Fix cards whose theme tokens are missing](files/tokens) | Code | 6 / 6 | 6 / 6 | 6 / 6 |  |

The checks overlap with what the skills teach, which favors the runs with skills. The files are from the first run of each setup.
