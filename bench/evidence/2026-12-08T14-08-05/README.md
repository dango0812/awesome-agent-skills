# Examples

The same 4 tasks, run with and without the skill set. 4 tasks, 25 checks, 1 run per setup. claude-haiku-5-5, claude-opus-5-5, Claude Code 2.1.296.

![Benchmark](benchmark.svg)

`index.html` has the same numbers with a preview of every file. `files/` holds what each run wrote.

| Task | Area | Without skills | With skills | Skills applied |
| --- | --- | --- | --- | --- |
| [Review a diff before merge](files/review) | Code | 4 / 5 | 4 / 5 |  |
| [Write a status email](files/email) | Writing | 5 / 6 | 5 / 6 |  |
| [Answer a question from a CSV](files/analysis) | Data | 4 / 4 | 4 / 4 |  |
| [Audit a page for SEO](files/seo) | Marketing | 6 / 6 | 6 / 6 | seo |

The checks overlap with what the skills teach, which favors the runs with skills. The files are from the first run of each setup.
