# awesome-agent-skills

English | [한국어](./README-ko_kr.md)

Use AI efficiently with one skill set, without having to find and download many of them.

![Skill map](docs/skills-map.svg)

## Install

```bash
npx skills add dango0812/awesome-agent-skills
```

## Skills

One skill, `dispatch`, gets installed. It picks from the cards below by the role you are in and the keywords in your request, and reads only those.

| Skill | Description |
| --- | --- |
| [`brainstorm`](plugin/skills/dispatch/library/brainstorm.md) | Settles what to build and why before any code |
| [`write-plan`](plugin/skills/dispatch/library/write-plan.md) | Breaks work into small tasks that each end with a check |
| [`split-work`](plugin/skills/dispatch/library/split-work.md) | Splits one request into parallel tasks and merges the results |
| [`lean-code`](plugin/skills/dispatch/library/lean-code.md) | Solves the task with the least new code |
| [`test-first`](plugin/skills/dispatch/library/test-first.md) | A failing test first, then just enough code |
| [`root-cause`](plugin/skills/dispatch/library/root-cause.md) | Finds the cause of a bug before fixing it |
| [`code-review`](plugin/skills/dispatch/library/code-review.md) | Finds real problems in a diff and handles feedback |
| [`verify-work`](plugin/skills/dispatch/library/verify-work.md) | Proves it works before saying it is done |
| [`ui-quality`](plugin/skills/dispatch/library/ui-quality.md) | Interfaces that look intentional and work for everyone |
| [`ship-it`](plugin/skills/dispatch/library/ship-it.md) | Clean commits, pull requests and releases |
| [`experiment-loop`](plugin/skills/dispatch/library/experiment-loop.md) | Improves one number through experiments that are kept or reverted |
| [`retro`](plugin/skills/dispatch/library/retro.md) | Turns mistakes into lasting improvements |
| [`handoff`](plugin/skills/dispatch/library/handoff.md) | Saves the state so the next session can continue |
| [`slides`](plugin/skills/dispatch/library/slides.md) | Decks with one message per slide that look designed |
| [`spreadsheet`](plugin/skills/dispatch/library/spreadsheet.md) | Workbooks that recalculate, read clearly and have no errors |
| [`document`](plugin/skills/dispatch/library/document.md) | Word documents and reports with real structure that hold up when opened |
| [`pdf`](plugin/skills/dispatch/library/pdf.md) | Reads, makes, fills and merges PDF files and checks the result by eye |
| [`work-writing`](plugin/skills/dispatch/library/work-writing.md) | Emails, reports, updates and proposals a busy reader can act on |
| [`plain-writing`](plugin/skills/dispatch/library/plain-writing.md) | Words that read like a person wrote them |

Where each one came from is in [docs/sources.md](docs/sources.md).

## License

MIT
