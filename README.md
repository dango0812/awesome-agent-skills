# awesome-agent-skills

English | [한국어](./README-ko_kr.md)

Use AI efficiently with one skill set, without having to find and download many of them.

![Skill map](docs/skills-map.svg)

- One request covers planning, building, checking and document work.
- Handles code work from writing and testing to debugging, review and release.
- Handles slides, Excel, Word, PDF, SEO, marketing copy, research, meeting notes and data analysis.
- Applies only the skills that match the role and keywords of the request.
- Rules shared across 17 skill sets, merged into one.

## Install

```bash
npx skills add dango0812/awesome-agent-skills
```

## Skills

Only `dispatch` shows up at install. The skills below are applied as each request needs them.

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
| [`marketing-copy`](plugin/skills/dispatch/library/marketing-copy.md) | Landing pages, ads and social posts that say one clear thing to one reader |
| [`seo`](plugin/skills/dispatch/library/seo.md) | Pages that search engines and AI answers can find, read and cite |
| [`research`](plugin/skills/dispatch/library/research.md) | Finds sources, checks them and writes up what they say with citations |
| [`meeting-notes`](plugin/skills/dispatch/library/meeting-notes.md) | Agendas before a meeting and notes after it, with decisions and owners |
| [`data-analysis`](plugin/skills/dispatch/library/data-analysis.md) | Answers a question from data and checks the answer before sharing it |

Where each one came from is in [docs/sources.md](docs/sources.md).

## License

MIT
