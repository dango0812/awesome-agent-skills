# Decision logs

Keeps an append-only record of approved decisions with owners, review dates and rejected options, so settled questions are not reopened by accident.

Keywords: decision log, decision record, decision register, approved decisions, rejected proposals, do not resurface, supersede, overdue actions, review date, adr, decision history, 의사결정 기록, 결정 로그, 의사결정 대장, 결정 이력, 기각된 안, 재검토일

## Why keep one

Teams forget decisions and debate the same question again, or an argument that was rejected comes back dressed as agreement. A decision log fixes both. It holds only what was decided and approved, and every later meeting on the topic checks it first.

## Two layers

- The full record. Transcripts, every view, the debate including rejected arguments. Kept, archived after about 90 days, and read only when someone asks for it.
- The approved log. Only decisions the decider approved, their actions and any override of a recommendation. This is what future meetings load as context.

Loading raw debate as context is how a rejected idea comes back as if agreed. Load the approved log, and the raw record only on request.

## Entry format

```markdown
## [YYYY-MM-DD] - [topic]

Decision: [one statement]
Owner: [one person or role]
Deadline: [YYYY-MM-DD]
Review: [YYYY-MM-DD]
Rationale: [why this over the alternatives, one or two sentences]

Override: [if the decider overruled the recommendation, what and why, otherwise blank]

Rejected:
- [proposal] - [reason] - do not reopen without new information

Actions:
- [ ] [action] - owner [name] - due [YYYY-MM-DD] - review [YYYY-MM-DD]

Supersedes: [date of the earlier decision on this topic, if any]
Superseded by: [filled in later if overridden]
Full record: [where the transcript or discussion lives]
```

## Field rules

| Field | Rule |
|---|---|
| Decision | One statement. If it needs two sentences, it is two decisions. |
| Owner | One person or role. "Everyone" owns nothing. If two are named, the first is accountable. |
| Deadline | Required. If nobody set one, write "date missing" and flag it. |
| Review | Always set. At least a day after the deadline, usually two to four weeks after. |
| Rationale | Required. "Because we decided" is not a reason. |
| Override | An honest record. Do not soften or leave it out. |
| Rejected | Every proposal rejected in the discussion, each with its reason. |

Some logs set a default deadline of 14 days when none was given. Here a missing date stays flagged instead, because a default typed by the note-taker looks like a commitment nobody made. If the decider wants a default, they set it.

## Before adding an entry, check for conflicts

1. A rejected proposal coming back. The new decision matches something marked do not reopen.
2. Contradiction. Two active decisions on the same topic say different things.
3. Owner conflict. The same action is assigned to different people in different decisions.

When one is found, show both entries with dates and offer the choices. Supersede the old one, merge them, or leave it to the decider. A rejected proposal comes back only when the decider says to reopen it, naming the topic and date.

```
Decision conflict
New: [text]
Conflicts with: [date] - [existing text]
Options: supersede the old, merge, or ask the decider
```

## Updating

- Append only. Never delete a decision. Mark it superseded and link the new one both ways.
- Mark completed actions instead of deleting them.

```
- [x] [action] - owner [name] - completed [YYYY-MM-DD] - result: [one sentence]
```

## Reviewing

Run these on request or before a meeting on the topic.

- The last ten decisions, or all, filtered by owner or topic.
- Actions due in the next 7 days.
- Overdue actions, past their deadline and not done.
- Decisions whose review date has passed.
- A search for the topic of the coming meeting, so the meeting starts from what was already decided. If the question was settled, say when and what was decided, and ask whether they want to reopen it.

Overdue actions are raised with their owner and listed at the next relevant meeting.

## Logging procedure after a decision meeting

1. The decider approves the outcome.
2. Save the full record.
3. Check the new entries for conflicts with the log.
4. Show any conflict and wait for the decider.
5. Add the entries to the log.
6. Report how many decisions were logged, how many actions are tracked, and how many rejected proposals were marked.

Architecture decision records in software work follow the same idea. One short file per decision with context, decision and consequences, never edited after acceptance, only superseded.

## Related

- [decision-and-board-meetings.md](decision-and-board-meetings.md) - decision meeting, override. The meeting that produces the entries.
- [extracting-decisions-and-actions.md](extracting-decisions-and-actions.md) - decisions. Telling a real decision from a leaning.
- [notes-and-follow-ups.md](notes-and-follow-ups.md) - minutes. The notes that carry decisions to attendees.
- [agendas-and-pre-reads.md](agendas-and-pre-reads.md) - past decisions. Linking earlier decisions in the agenda.
- [../work-writing/decision-docs-and-coauthoring.md](../work-writing/decision-docs-and-coauthoring.md) - decision record. Writing the decision document behind an entry.
