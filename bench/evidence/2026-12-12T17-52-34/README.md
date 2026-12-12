# Examples

The same 13 tasks, run with and without the skill set. 13 tasks, 90 checks, 2 runs per setup. claude-haiku-5-5, claude-opus-5-5, Claude Code 2.1.296. Graded again on 2026-12-12, see README.md.

![Benchmark](benchmark.svg)

`index.html` has the same numbers with a preview of every file. `files/` holds what each run wrote.

| Task | Area | Without skills | With skills | Skills applied |
| --- | --- | --- | --- | --- |
| [Fix a bug from a customer report](files/bugfix) | Code | 6 / 6 | 6 / 6 |  |
| [Build a small feature from a spec](files/feature) | Code | 7 / 8 | 8 / 8 |  |
| [Build a function with edge cases from a spec](files/spec) | Code | 7 / 8 | 8 / 8 |  |
| [Review a diff before merge](files/review) | Code | 6 / 6 | 5 / 6 |  |
| [Write a status email](files/email) | Writing | 6 / 7 | 7 / 7 |  |
| [Answer a question from a CSV](files/analysis) | Data | 4 / 4 | 4 / 4 |  |
| [Audit a page for SEO](files/seo) | Marketing | 8 / 8 | 8 / 8 |  |
| [Build a budget workbook](files/excel) | Documents | 6 / 6 | 6 / 6 |  |
| [Build a pivot table and chart in Excel](files/pivot) | Documents | 4 / 8 | 8 / 8 |  |
| [Make a deck for a meeting](files/slides) | Documents | 6 / 7 | 7 / 7 | slides |
| [Write a proposal document](files/word) | Documents | 6 / 6 | 6 / 6 | document |
| [boardpack](files/boardpack) | large | 8.5 / 10 | 10 / 10 | spreadsheet, slides, document |
| [fourbugs](files/fourbugs) | large | 6 / 6 | 6 / 6 |  |

The checks overlap with what the skills teach, which favors the runs with skills. The files are from the first run of each setup.
