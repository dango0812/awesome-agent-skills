# Status updates, standups and weekly wraps

How to write recurring progress reports that a reader scans in under a minute: the three-part team update, the leadership status report, the daily standup and the end-of-week wrap.

Keywords: status update, status report, weekly update, 3p, progress plans problems, standup, daily standup, weekly wrap, week in review, rag status, green yellow red, on track at risk, project update, kpi table, 주간 보고, 주간 업무 보고, 상태 보고, 진행 상황 보고, 스탠드업, 데일리 스크럼, 업무 보고서

## Pick the shape

| Request | Shape | Length |
|---|---|---|
| "Weekly team update", "3P", "what did we ship" | Three-part team update | Read in 30 to 60 seconds |
| "Status report for leadership", "project health" | Status report with state, metrics, risks, decisions | One screen, exec summary of three or four sentences |
| "Standup", "what did I do yesterday" | Yesterday, today, blockers | Five to ten bullets |
| "Weekly wrap", "Friday summary" | Closed, moved, new, activity, next week | One screen |
| Same progress for several audiences | See `stakeholder-updates.md` | Varies |

When the request does not say which, default to the three-part team update for a team and the status report for leadership, and state the choice in the notes to the requester.

## Gather before you write

1. Confirm the team or project name and the period. If the name is missing and nobody can answer, use the name the sources use most and say so.
2. Set the windows. Progress and problems cover the last period (usually the last seven days up to today). Plans cover the next period (today to seven days out).
3. Pull from where the work happened. Chat posts with many replies or reactions, docs that many people opened, emails with long threads, important one-off meetings such as product reviews, the tracker's completed and overdue items, and merged pull requests. Prefer what is widely seen over private side threads.
4. When no tools are available, ask for raw bullets or work from what was pasted. You are then mostly formatting and sharpening, which is still useful. Name the sources that would improve the next run.
5. Never invent a metric or an accomplishment. Use only numbers the requester gave or a tool returned. A missing number becomes a placeholder such as [missing: signup count].

## Three-part team update (progress, plans, problems)

The reader is a leader or a neighboring team with some context but not much. Keep each part to one to three sentences.

```
[Team name] ([dates covered])
Progress: [one to three sentences]
Plans: [one to three sentences]
Problems: [one to three sentences]
```

- Progress favors things shipped, milestones reached and numbers moved. Present tense or past tense, active voice, credit the team ("We shipped", "The payments team closed").
- Plans name only the top priorities for the next period, in future tense.
- Problems name what slows the team. Too few people, a blocker, a bug, a deal that fell through. Each problem says what would help and from whom.
- The bigger the team, the coarser the items. A small team writes "fixed the export bug"; a whole company writes "hired 20 people" or "closed 10 deals".
- Matter-of-fact tone, numbers where they exist, no prose padding.
- Some house formats put a small emoji before the team name. Follow the house format if it exists; otherwise leave decoration out.

## Status report for leadership

```
Status report: [project or team], [period]
Author: [name]. Date: [date]

Summary
[Three or four sentences. What is on track, what needs attention, the key win.]

Overall state: on track | at risk | off track

Key metrics
| Metric | Target | Actual | Trend | State |
|---|---|---|---|---|

Done this period
- [win]

In progress
| Item | Owner | State | Due | Note |
|---|---|---|---|---|

Risks and issues
| Risk or issue | Impact | Mitigation | Owner |
|---|---|---|---|

Decisions needed
| Decision | Why it matters | Needed by | Recommendation |
|---|---|---|---|

Next period priorities
1. [priority]
```

- Busy leaders read the first three lines. Put the state and the one thing they must know there.
- Every decision needed carries context, a deadline and your recommendation, so the reader can say yes in one reply.
- Raise risks early. A surprise costs more trust than an honest early warning.
- When the tracker is available, pull completed items, upcoming milestones, overdue tasks and at-risk items from it rather than from memory.

## Choosing the state color

| State | Use when |
|---|---|
| Green, on track | Progress matches the plan, no significant risk, commitments will be met. Use it only when that is true, not as the default. |
| Yellow, at risk | Progress is slower than planned or a risk has appeared. Mitigation is under way but the outcome is uncertain. Commitments may slip without help or a scope change. |
| Red, off track | Well behind plan, or a major blocker with no clear mitigation. Commitments will be missed without a scope cut, more people or more time. |

- Move to yellow at the first sign of risk, not when you are certain things are bad. Early yellow gives the reader options.
- Move to red when your own options are used up and you need escalation.
- Move back to green only when the risk is resolved, not merely quiet.
- Every change of state says why, for example "Moved to yellow because the vendor API slipped two weeks."
- The color is your honest judgment, not what the reader hopes to see. Yellow is good risk management, not failure.

## Daily standup

```
Standup, [date]

Yesterday
- [done item, with ticket or PR reference when there is one]

Today
- [planned item, with reference]

Blockers
- [blocker, its context, and who can unblock it]
```

- Build it from recent commits and pull requests (opened, reviewed, merged), ticket moves into in progress or done, and chat decisions, when those are available. Otherwise structure the rough notes the person gives.
- Summarize code work at the level a teammate cares about, not file by file.
- Blockers are the most valuable part. Name who can help.
- Flag chat threads that are waiting on this person's answer.
- Format for where it will be posted (chat, email or the team's standup tool). See `chat-messages.md` for chat syntax.

## Weekly wrap

An end-of-week summary for one person or a team lead, often built from a tracker or CRM.

1. Fix the week boundary. Default Monday to Friday, or the house convention.
2. Closed this week. Won and lost items with amounts and, for losses, the recorded reason. Give the net total.
3. Moved. Stage advances, and slips with their new dates.
4. New. Items created this week with their stage and size.
5. Activity. Counts only, such as external meetings held and customer threads touched. Counts do not need message bodies.
6. Next week. Meetings on the calendar, items due to close, next steps with a date next week.
7. For a team scope, add a per-person breakdown under each section.

Rules that keep a wrap honest:

- When history is not available, infer movement from the current stage against the last-modified date, and say the inference is approximate.
- When working from two exports (this week and last week), an item that disappeared is "closed or removed, outcome not in the data" unless another export says won or lost. Never assume it was won.
- When a source fails (for example the calendar refuses access), say so at the top. Never show a zero count or an empty next-week section as if the calendar were clear.
- When today's date falls outside the data's dates, anchor "this week" on the data and say which date you used.
- Write "blank" when a field was read and empty, and "not queried" when you did not look. They mean different things.
- A chat post of the wrap is a draft until the owner says to post it.

## Recurring update discipline

- Keep last time's structure and order so readers can compare.
- Compare numbers with last period or the plan, never alone.
- Leave out what was already announced unless it changed.
- When an item disappears from the update, say what happened to it (done, cut, moved) once.
- Check every number, name and date against the source before sending. See the fact sheet step in the hub card.

## Common mistakes

- Burying the lead. "We had 14 standups and closed 23 tickets" instead of "We shipped X and it moved Y".
- Walls of text. Leaders scan. Lead with the headline, then three to five bullets.
- Passive voice that hides who did the work ("the feature was shipped").
- Listing every risk instead of the ones the reader must know or help with.
- Vague asks such as "support needed". Write "a decision on X by Friday".
- Sending before confirming the audience. A team update reads differently from a company newsletter.

## Related

- [stakeholder-updates.md](stakeholder-updates.md) (status update, audience): the same progress rewritten for executives, engineers, partners and customers, plus risk wording.
- [briefings-and-digests.md](briefings-and-digests.md) (weekly brief): start-of-day and start-of-week briefs share the same sourcing rules.
- [chat-messages.md](chat-messages.md) (standup post): formatting when the update goes to a chat channel.
- [../meeting-notes/meeting-templates.md](../meeting-notes/meeting-templates.md) (status meeting): when a status meeting replaces the written update.
- [../plain-writing/sentences-and-words.md](../plain-writing/sentences-and-words.md) (concise writing): the sentence pass every update gets before sending.
