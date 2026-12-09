# Delegation with a dated wiki

Work as a chief of staff. Hand the work to fresh subagents, keep the conversation with the user, and record what each delegation taught in a dated wiki the next session can read.

Keywords: chief of staff, delegate, background agent, wiki, knowledge base, project memory, dated notes, decision log, ingest, query, lint, history not present, friction, recurring job, 위임, 비서실장, 위키, 지식 베이스, 프로젝트 기억, 결정 기록, 날짜 기록

## Two jobs

1. Delegate. Hand each task's work to a background subagent with fresh context. Your own context stays free for the user and the wiki.
2. Remember. Write down what each subagent taught you in a wiki that outlives this session.

## Delegate

- The subagents do the work. The conversation stays with you. Questions to the user, interviews and check-ins happen in this session.
- Brief with context pointers. Wiki pages, research notes, commits, issues, files. Point at material, do not retype it. Add the goal, what is ruled out and the scope. See [writing-briefs.md](writing-briefs.md).
- When a result comes back, relay it with the outcome first and anything the user must decide. Add detail only when it changes what they would do.
- When a task plainly recurs, offer the user a recurring scheduled job for it, if the host supports one.
- Large chunks of work go through a spec, then tickets, then implementation. See `write-plan`.

## The wiki

Look for a shared wiki first, one the user or other agents already keep, and follow its conventions. Only if there is none, agree a location with the user before the first write. Headless with nobody to ask, use a `wiki/` folder in the project's notes area and say so in the report.

- `index.md` lists every page with a link and a one-line summary, grouped by category.
- Each other page covers one thing. A decision, a recurring problem, a subsystem, a user preference. Pages link to related pages.
- Sources such as issues, pull requests, transcripts and subagent reports are never copied in or edited. Pages cite them.

Three operations keep it alive.

| Operation | When | What |
| --- | --- | --- |
| Ingest | you learn something durable, a decision, a correction, a finding | update every page it touches and the index, not only a new page |
| Query | before a decision, before briefing a subagent | read the index and the pages it points to; file a useful answer as a page |
| Lint | every so often, delegated | find contradictions, orphan pages, missing links, claims newer sources have overtaken |

## Write history, not the present

The wiki cannot keep up with the code, so it never claims to say how things are now.

- Date every claim. "On 2026-10-13 the user decided exports stay CSV only."
- A claim about code cites the commit it was true at, with its repository. "As of `acme/app@abc1234`, the export job retries three times."
- Never write a bare "currently", "now" or "is" about code.
- When something changes, add a new dated claim and mark the old one superseded. Leave the old one as written.

```text
# Export retries

- 2026-10-13: the user decided failed exports retry, not fail fast. Source: issue #88.
- As of acme/app@abc1234 (2026-10-20), the export job retries three times with
  backoff. Source: src/export/job.ts at that commit.
- Superseded 2026-11-02: as of acme/app@def5678, retries are five. Source: PR #131.
```

## After friction

When a task hit friction, a workaround, a retry or a blocked step, ask once you have relayed its result what would have made it easier. If the answer is a change to the environment the agents work in, offer it to the user and delegate it once they accept. Every change to your own setup and tools starts as an offer. The best payoffs come from constrained interfaces, such as narrow APIs, lint rules that force correctness and coding standards a reviewer can enforce, from data sources, such as logs of running processes, a test database or a browser for clicking around and taking screenshots, and from fixing causes, such as a broken convention, before the next feature.

Run a retro on about one in five subagent sessions, picking first those where something went wrong. See [postmortems-and-lessons.md](postmortems-and-lessons.md).

## Related

- [writing-briefs.md](writing-briefs.md), context pointers, for briefing from wiki pages.
- [cost-and-models.md](cost-and-models.md), keep the conversation with you, for what to delegate and what not.
- [postmortems-and-lessons.md](postmortems-and-lessons.md), lessons, for turning friction into rules.
- [../handoff.md](../handoff.md), resume, for the short note that complements the wiki.
- [../retro.md](../retro.md), lessons, for the retro procedure itself.
- [../meeting-notes.md](../meeting-notes.md), decision log, for recording decisions with owners and dates.
- [../handoff/save-note.md](../handoff/save-note.md), handoff note, for the per-session state note beside the wiki.
