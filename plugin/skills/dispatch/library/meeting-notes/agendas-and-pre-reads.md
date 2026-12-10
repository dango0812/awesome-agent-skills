# Agendas and pre-reads

Builds a timeboxed agenda where every item is a question with an outcome, and the pre-read that lets the meeting spend its time on the decision.

Keywords: agenda, meeting agenda, timebox, time box, pre-read, preread, desired outcome, agenda template, decision first, parking lot, internal pre-read, external agenda, meeting prep, 회의 안건, 아젠다, 안건 작성, 사전 자료, 사전 공유 자료, 회의 준비, 타임박스

## Agenda items are questions

Having an agenda does not by itself make meetings better. An agenda built from questions to answer does. A question tells the organizer what done looks like, makes the right invite list obvious (whoever is needed to answer it), and gives the meeting a natural end.

- Every item has a desired outcome that starts with a verb. Decide, choose, approve, agree, review, list, rank.
- No outcome, no slot. "Roadmap" is a noun. "Decide whether the roadmap slips two weeks" is an agenda item. Go back and get the outcome instead of writing around the gap.
- Every item has one owner who states the question, drives the timebox and makes sure the outcome lands in the recap.
- If an item's outcome is "inform", ask whether it belongs in the pre-read instead.

## Order

Put decide, choose and approve items first, then discuss, then inform.

- Attention and decision quality fall as a session wears on. A decision in the last five minutes becomes a rushed call or a second meeting.
- Meetings get squeezed from the end when they start late or run over.
- If the meeting exists to produce a decision, the decision is the meeting. If an inform item gets pushed out by this order, it probably belonged in writing.

Keep this order even when politeness suggests otherwise.

## Timeboxes are a budget

- Each item gets minutes. Print start and end offsets (00 to 15, 15 to 20) so the room can see the clock.
- Reserve the last 5 minutes for the actions recap. Read every action aloud with its owner and due date. It is the last cheap moment to catch "that is not what I agreed to", which only happens if people feel safe saying it.
- Item minutes plus the 5-minute recap must fit the meeting length. If they do not, say the exact overage and cut an item, shrink a timebox, split the meeting or move an inform item to the pre-read. Never stretch the meeting.
- Slack is fine. If the decision is made early, end early.
- Add up the minutes in your head or in code before you hand the agenda over. An agenda whose timeboxes add to 55 in a 45-minute meeting is the most common agenda error.

## Worked example

Input topics, in the order given, for a 45-minute meeting.

- Metrics review. Inform the team of the activation trend. 5 minutes. Alex.
- Q3 pricing. Decide usage-based or seat-based. 15 minutes. Maria.
- Launch risks. Discuss open launch blockers. 15 minutes. Sam.

The pricing decision moves to the front. Total is 35 plus the 5-minute recap, which is 40, leaving 5 minutes of slack.

```markdown
# Agenda, 45 minutes, 3 topics

Pre-read: circulate the pricing one-pager and the launch risk list at least a day ahead.
The meeting starts assuming everyone read it.

| # | Time | Topic | Desired outcome | Owner |
|---|---|---|---|---|
| 1 | 00 to 15 | Q3 pricing | Decide usage-based or seat-based | Maria |
| 2 | 15 to 20 | Metrics review | Inform the team of the activation trend | Alex |
| 3 | 20 to 35 | Launch risks | Discuss open launch blockers | Sam |
| Recap | 40 to 45 | Actions recap | Read every action aloud with owner and due date | Meeting owner |

5 minutes of slack before the recap. If topics finish early, end early.
```

Two inputs to refuse, with the reason said plainly.

- An item with no outcome, such as "Roadmap", 10 minutes. Refuse that item by name and ask for the outcome.
- Items adding up to 50 minutes in a 45-minute meeting. With the recap that is 55, so 10 minutes over. Name the overage and offer the cuts.

## Fields for a rich agenda item

For a high-stakes meeting such as a board or leadership review, each item can carry more.

```
Item: [title]
Type: decision required / exploration / update
Lead: [owner]
Context: [one or two sentences on why it is on the agenda now]
Decision needed: [what exactly must be decided or answered]
Success criteria: [how we will know the item is resolved]
Relevant past decisions: [links to the decision log]
Time box: [minutes]
```

Add two more blocks to such an agenda.

- Standing items at the top. What changed in the decision log since last time, open actions from last meeting, blockers that need a decision.
- Out of scope. Topics that may come up but are not on today's agenda, each with where it goes instead (a later date, an owner handling it in writing).

## The pre-read

A pre-read lets the meeting spend its time on the decision instead of on the download. A meeting that re-presents the pre-read punishes the people who prepared. Some organizations go further and start meetings with silent reading of a written memo, so everyone has actually read it.

Contents, in this order.

1. Background in two or three sentences, with links to the source pages.
2. The current situation. What brings us to this decision now, with numbers.
3. The decision required. The question, the deadline and who it affects.
4. Options, each with a description, pros, cons, cost or effort, and risk. Always include doing nothing and its consequences.
5. The criteria for judging the options.
6. The recommendation, if there is one, with its reasoning. Label whose recommendation it is.
7. Discussion questions grouped by theme (technical, business, risk, timeline and resources).
8. Links to earlier notes and to open actions from the last meeting.

Send it early enough to be read. A day ahead is the default. Aim for something readable in about ten minutes.

When research or outside facts enrich the pre-read (benchmarks, industry practice, risks), keep them clearly apart from the organization's own facts, cite each, and keep opinion apart from fact. Enrichment adds to the internal sources. It never replaces them. The research itself is `research`.

## Internal pre-read and external agenda

When people outside the team attend (a customer, a partner, a vendor, a board), produce two documents and label each.

| | Internal pre-read | External agenda |
|---|---|---|
| Audience | Your side only. Mark it "internal" at the top. | Everyone invited. |
| Holds | Strategy, pricing position, negotiation limits, candid risk view, likely objections and answers, recommendation | Meeting details, objective, items with times, decisions to reach, actions, shared resources |
| Tone | Honest assessment, including weak spots | Professional, focused on the flow of the meeting |

Cross-link them. Check that nothing from the internal document leaked into the external one (prices you would accept, names of competitors you are worried about, internal disagreements).

A good internal pre-read goes overview, background, current status, context and insights, discussion points. A good external agenda goes details, objective, items with times, decisions, actions, resources.

## Agenda by meeting type

Pick the type first, then the template in `meeting-templates.md`.

| Purpose | Template |
|---|---|
| Reach a decision between options | Decision |
| Report progress, risks and asks | Status |
| Commit work for the next period | Planning |
| Learn from finished work | Retrospective |
| Manager and report check-in | One to one |
| Generate options | Brainstorm |
| Customer or partner call | Customer call, with the brief in `briefings-and-call-prep.md` |
| Board or executive review | Board, in `decision-and-board-meetings.md` |

## Checks before you hand it over

- Every item has a verb-first outcome and one owner.
- Decide, choose and approve items come first.
- Minutes plus the recap fit the length, checked by adding them up.
- The pre-read line names the documents and when they go out.
- External agendas carry nothing from the internal pre-read.
- Times carry a time zone when attendees span zones.

## Related

- [meeting-gate-and-cost.md](meeting-gate-and-cost.md) - meeting gate. Run it before building any agenda.
- [meeting-templates.md](meeting-templates.md) - agenda template. Full templates for each meeting type.
- [briefings-and-call-prep.md](briefings-and-call-prep.md) - meeting prep. The brief for one attendee, which sits beside the agenda.
- [decision-and-board-meetings.md](decision-and-board-meetings.md) - pre-read. A full worked decision pre-read.
- [running-the-meeting.md](running-the-meeting.md) - timebox, parking lot. Holding the agenda once the meeting starts.
- [../work-writing/decision-docs-and-coauthoring.md](../work-writing/decision-docs-and-coauthoring.md) - pre-read, decision doc. Writing the decision document a pre-read is built on.
