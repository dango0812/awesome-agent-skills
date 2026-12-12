# Examples

The same 2 tasks, run with and without the skill set. 2 tasks, 14 checks, 3 runs per setup. claude-haiku-5-5, claude-opus-5-5, Claude Code 2.1.296.

![Benchmark](benchmark.svg)

`index.html` has the same numbers with a preview of every file. `files/` holds what each run wrote.

| Task | Area | Without skills | With skills | Skills applied |
| --- | --- | --- | --- | --- |
| [Build a budget workbook](files/excel) | Documents | 6 / 6 | 6 / 6 | spreadsheet |
| [Build a pivot table and chart in Excel](files/pivot) | Documents | 4 / 8 | 8 / 8 | spreadsheet |

The checks overlap with what the skills teach, which favors the runs with skills. The files are from the first run of each setup.
