# Meeting templates by type

Ready templates for decision, status, sprint planning, retrospective, one to one and brainstorm meetings, used both as the agenda and as the notes.

Keywords: meeting template, decision meeting, status meeting, weekly sync, sprint planning, retrospective, retro, one on one, 1:1, brainstorm, standup, team meeting, minutes template, 회의록 양식, 회의록 템플릿, 주간 회의, 스프린트 계획, 회고, 일대일 면담, 원온원, 브레인스토밍

## How to use these

- Pick the template by the meeting's main purpose before you gather context. Then fill it from sources.
- Each template is both the agenda before the meeting and the notes afterwards. Sections marked "fill during the meeting" stay empty in the agenda.
- Shorten freely for short meetings. Combine parts of two templates when a meeting has two purposes, but keep the decision parts first.
- Keep one structure for a recurring meeting, so readers can compare this week with last week.
- Status words are plain text (on track, at risk, behind). Avoid color emoji, which do not survive every tool and are invisible to some readers.

| Main purpose | Template |
|---|---|
| Make a decision | Decision |
| Report progress | Status |
| Routine weekly team sync | Status, shortened |
| Plan sprint work | Sprint planning |
| Reflect on finished work | Retrospective |
| Manager and report check-in | One to one |
| Generate ideas | Brainstorm |

Customer calls, board meetings and executive reviews have their own files (`briefings-and-call-prep.md` and `decision-and-board-meetings.md`).

## Decision meeting

```markdown
# [Decision topic], [date]

Date and time: [with time zone]   Length: [minutes]   Facilitator: [name]
Attendees: [names and roles]      Location: [room or link]

## Pre-read
Background: [two or three sentences, with links]
Current situation: [what brings us to this decision now]

## Decision required
Question: [one sentence]
Deadline: [when it must be decided]
Impact: [who and what it affects]

## Options
### Option A: [name]
Description:
Pros:
Cons:
Cost or effort:
Risk:
### Option B: [name]
[same fields]
### Do nothing
What happens if we do not decide:

## Recommendation
[option, reasoning, and whose recommendation it is]

## Criteria
- [criterion]

## Decision makers
Decides: [one person]   Consulted: [names]   Informed: [names]

## Discussion questions
1. [question]

## Decision (fill during the meeting)
Selected option:
Rationale:
Owner:
Timeline:
Success criteria:

## Action items
- [ ] [action] - [owner] - due [date]

## Follow-up
Next review: [date]
How we will know it worked: [metric]
```

## Status meeting

```markdown
# [Project] status, [date]

Attendees: [names]   Project page: [link]

## Summary
Status: on track / at risk / behind
Progress: [percent or milestones done]
Timeline: [against the original plan]

## Since last meeting
Completed:
- [item with specifics]
In progress:
- [item and its state]

## Metrics
| Metric | Current | Target | Status |
|---|---|---|---|

## Coming up
Next two weeks:
Next month:

## Blockers and risks
Blocker: [description and impact]. Being done: [action]. Needed from: [person]
Risk: [description]. Mitigation: [plan]

## Discussion topics
1. [topic that needs input]

## Decisions needed
[decision, or "none"]

## Action items
- [ ] [action] - [owner] - due [date]

## Next meeting
Date:   Focus:
```

If the status meeting has no discussion topic and no decision, recommend sending this as a written update instead (see `meeting-gate-and-cost.md`). For a weekly team sync, keep summary, since last meeting, coming up, blockers and actions.

## Sprint planning

```markdown
# Sprint [number] planning, [date]

Team: [name]   Sprint dates: [start] to [end]

## Sprint goal
[one sentence on what this sprint achieves]

## Last sprint
Completed [x] of [y] points. Velocity over the last three sprints: [a], [b], [c].
Carried over: [items]

## Capacity
| Person | Availability | Capacity in points |
|---|---|---|
| Total | | |

## Backlog candidates
- [item] - [points]

## Committed (fill during the meeting)
- [ ] [item] - [points] - [owner]
Total committed: [points]
Stretch:
- [ ] [item] - [points]

## Dependencies and risks
- [dependency or risk]

## Definition of done
- [ ] Code reviewed
- [ ] Tests written and passing
- [ ] Docs updated
- [ ] Deployed to staging
- [ ] QA approved

## Next steps
Daily standup at [time]. Sprint review on [date].
```

Prep notes for planning.

- Compute capacity from availability. A team of five with one person away has about 80 percent capacity. Apply that to recent velocity (32 to 35 points a sprint becomes about 28).
- List carryover items first, since they eat capacity before anything new.
- Flag items that need someone outside the team, such as QA time for an authentication change.

## Retrospective

```markdown
# Sprint [number] retrospective, [date]

Team: [name]   Sprint: [dates]   Facilitator: [name]

## Sprint summary
Goal: [goal]   Met: yes / partly / no
Planned [x] points, completed [y].

## Pre-read metrics
Tasks completed:   Carried over:   Bugs found:   Blockers hit:

## Keep (what went well)
## Stop (what did not go well)
## Start (what to try)
## Shout-outs

## Action items
- [ ] [change to make] - [owner] - due [date]

## Follow-up
Review these actions at the next retro on [date].
```

Every keep, stop or start that the team wants to act on becomes an action with one owner. Open the next retro by checking last retro's actions. A retro with no actions changed nothing. The full retro method is `retro`.

## One to one

```markdown
# One to one, [manager] and [report], [date]

Last meeting: [link]

## Agenda
[Report]'s topics:
1.
[Manager]'s topics:
1.

## Discussion notes
### [topic]
[points]
Actions:
- [ ] [action] - [owner]

## Career development
Current focus:   Progress:

## Feedback
Going well:
Areas to grow:

## Action items
- [ ] [action] - [report] - due [date]
- [ ] [action] - [manager] - due [date]

## Next meeting
Date:
Carry-over topics:
```

The report's topics come first. Feedback goes both ways. One to one notes are private to the two people. Never put them in a shared space or quote them in other notes.

## Brainstorm

```markdown
# [Topic] brainstorm, [date]

Facilitator: [name]   Note-taker: [name]   Attendees: [names]

## Objective
[what we are generating ideas for]
Success looks like: [for example, ten options and a short list of three]

## Background
[two or three paragraphs with links]

## Constraints
- [budget, time, technology, policy]

## Seed ideas
1. [idea]: [one line]

## Ground rules
- No criticism while generating
- Build on other ideas
- Quantity first
- Wild ideas welcome

## Ideas (fill during the meeting)
1.
## Themes

## Evaluation
| Idea | Feasibility | Impact | Effort | Score |
|---|---|---|---|---|

## Next steps
- [ ] [explore, prototype or research an idea] - [owner] - due [date]

## Follow-up
Reconvene on [date].
```

Keep generating and judging in separate phases. Hedging and half-formed ideas are normal here and should not be flagged in any later review of the meeting. Facilitation methods for idea work are `brainstorm`.

## Standup

A daily standup is a status meeting with a 15-minute timebox. Each person covers what they finished, what they will do next and what blocks them. Blockers get solved after the standup by the people involved, not in it. Notes from a standup only need the blockers and who is helping with each.

## Related

- [agendas-and-pre-reads.md](agendas-and-pre-reads.md) - agenda. Rules every template's agenda follows.
- [notes-and-follow-ups.md](notes-and-follow-ups.md) - minutes. How a filled template becomes the notes you send.
- [decision-and-board-meetings.md](decision-and-board-meetings.md) - decision meeting. A worked decision prep and the board format.
- [briefings-and-call-prep.md](briefings-and-call-prep.md) - customer meeting. Templates for calls with people outside the team.
- [meeting-gate-and-cost.md](meeting-gate-and-cost.md) - status meeting. When a status meeting should be a written update.
- [../brainstorm/idea-evaluation.md](../brainstorm/idea-evaluation.md) - brainstorm. Converging on ideas after a brainstorm meeting.
- [../work-writing/status-updates.md](../work-writing/status-updates.md) - standup, status. The written form of status and standup updates.
