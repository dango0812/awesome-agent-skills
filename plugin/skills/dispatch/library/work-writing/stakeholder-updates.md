# Stakeholder updates by audience and risk wording

How to turn one set of facts into the right update for executives, engineers, partner teams, customers or a board, and how to word risks, escalations and asks so they get acted on.

Keywords: stakeholder update, leadership update, executive update, exec summary, board update, launch announcement, engineering update, customer update, risk communication, roam, escalation, decision needed, ask, tl;dr, 이해관계자 보고, 경영진 보고, 임원 보고, 리스크 보고, 출시 공지, 의사결정 요청

## Step 1. Name the type and the audience

Update types:

- Weekly. Progress, blockers and next steps on a regular cadence.
- Monthly. A higher-level summary with trends, milestones and fit with strategy.
- Launch. What shipped, why it matters, scope, availability and limits.
- Ad hoc. One situation such as an escalation, a pivot or a major decision.

Audiences and what each wants:

| Audience | Wants | Length |
|---|---|---|
| Executives, leadership | Outcomes against goals, risks they must help with, decisions they must make | Under about 200 to 300 words |
| Board | Metrics, strategy, risk, very concise | Shorter than the exec version |
| Engineering | What shipped with links, owners, blockers, decisions with options, why priorities changed | As long as needed, structured for skimming |
| Partner teams (design, marketing, sales, support) | What is coming that affects them, what you need from them by when, decisions that touch them, where they can give input | Short |
| Customers, external | What is new framed as benefits, what is coming, known issues with workarounds, how to give feedback | Short, no internal terms |

If nobody says which audience, ask in a live session. Headless, default to the executive version and note the choice. When several audiences need the same news, write separate versions rather than one that half fits all.

## Step 2. Gather

Pull roadmap and milestone status, items completed since the last update, at-risk and blocked items, decisions made in chat or meetings, and meeting notes. With no tools, ask for what was done since last time, current blockers and risks, decisions made or needed, and what comes next.

## Step 3. Write the version

### Executive

```
State: green | yellow | red

In one line: [the most important thing to know]

Progress
- [outcome reached, tied to a goal or OKR]
- [milestone reached, with its impact]
- [metric movement]

Risks
- [risk]. [mitigation]. [ask, if any].

Decisions needed
- [decision]. [options, with your recommendation]. Needed by [date].

Next milestones
- [milestone], [date]
```

- Lead with the conclusion, not the journey.
- Include only risks you want help with or that they must know. Risks you are already handling quietly can stay out.
- Asks are specific. "Decision on X by Friday", never "support needed".
- Frame everything as outcomes and goals, not activities and tasks.

### Engineering

```
Shipped
- [feature or fix], [link to PR or ticket]. [impact if notable]

In progress
- [item], [owner]. [expected completion]. [blocker if any]

Decisions
- Made: [decision]. [reason]. [link to the decision record if one exists]
- Needed: [context]. [options]. [recommendation]

Priority changes
- [what changed and why]

Coming up
- [next items and why they are next]
```

- Link every ticket, pull request and doc. Engineers click through.
- When priorities change, explain why. People commit more when they know the reason.
- Say what is blocking them and what you are doing about it.
- Leave out anything that does not affect their work.

### Partner team

```
What is coming
- [feature or launch], [date]. [what it means for your team]

What we need from you
- [specific ask]. [context]. By [date].

Decisions made
- [decision]. [how it affects your team]

Open for input
- [topic]. [how to give feedback]
```

### Customer or external

```
What is new
- [feature]. [benefit in their words]. [how to use it or link]

Coming soon
- [feature]. [timing window]. [why it matters to them]

Known issues
- [issue]. [status]. [workaround if any]

Feedback
- [how to send feedback or requests]
```

- No internal terms, no ticket numbers, no implementation detail.
- Say what the customer can now do, not what you built.
- Be honest about timing without overcommitting. "Later this quarter" beats a date you may miss.
- Mention a known issue only if it affects customers and you have a plan for it.

### Launch announcement

What launched, why it matters, scope and availability, limits, success metrics, rollout plan and where feedback goes. For a customer-facing launch page or email, hand the persuasion to `marketing-copy`.

## Step 4. Review and deliver

- Offer to adjust tone, detail or emphasis, and to format for the channel (email, chat post, doc, slides).
- Keep it scannable. Bold only the few key items, bullets for lists.
- Draft chat posts and emails for the requester to send. Do not send unless asked.

## Wording a risk

A risk line answers five questions in order.

1. The risk. "There is a risk that [thing] happens because [reason]."
2. The impact. "If it happens, [consequence, with a number or date]."
3. The likelihood. "This is likely, possible or unlikely because [evidence]."
4. The mitigation. "We are managing it by [actions]."
5. The ask. "We need [specific help] to reduce it further."

Track each risk with one of four labels (often called ROAM).

| Label | Meaning | What to write |
|---|---|---|
| Resolved | No longer a concern | How it was resolved |
| Owned | Someone is actively managing it | Owner and mitigation plan |
| Accepted | Known, proceeding without mitigation | Why it is acceptable |
| Mitigated | Actions reduced it to an acceptable level | What was done |

Common mistakes in risk wording:

- Burying a risk under good news. When it matters, it goes first.
- Vagueness such as "there might be some delays". Say what, how long and why.
- A risk with no mitigation. Every risk comes with a plan, even if the plan is to ask.
- Waiting. A risk raised early is a planning input. Raised late, it is a fire drill.

## Bad news and escalation in an update

- Lead with the bad news, its impact and the response. Never hide it after the good news.
- State who decided and what happens next. Passive phrasing such as "it was decided" hides accountability.
- Give the new date or the decision needed, not only the problem.
- For a customer escalation package see `incident-and-escalations.md`.

## Meetings that go with updates

The full meeting templates live in `meeting-notes`. A few facilitation rules belong with the update itself.

- Standup. Keep it to 15 minutes and spend the time on blockers. Take discussions offline, follow each blocker to resolution, and cancel the standup when there is nothing to sync.
- Sprint planning. Review what shipped, carried over or was cut. Come with a proposed priority order instead of asking the team to rank from scratch. Fit commitments to capacity after leave, on-call and meetings. Push back on overcommitment. Every item gets one owner and clear acceptance criteria. Flag items that look underscoped and cross-team dependencies.
- Retrospective. Remind the team of the goal and make it safe to be honest. Gather what went well, what did not and what confused people. Look for patterns and causes in systems, not people. Pick one to three changes to try, and open the next retro by checking the last one's actions. Vary the format now and then.
- Stakeholder review or demo. Remind people of the goal and what they saw last time. Demo the real product, not slides. Share early data. Ask a framed question ("What feedback do you have on the import flow?") instead of "Any thoughts?". Capture feedback where everyone can see it and say what you will do with each item. Close with what comes next and the date of the next review.

## Common mistakes

- Burying the lead. Start with the most important thing.
- Optimistic colors. The state reflects reality.
- "We need help." Name the decision, the person and the date.
- The same text for every audience. Match length and detail to the reader's attention.

## Related

- [status-updates.md](status-updates.md) (status report): the recurring formats and the color rules in full.
- [decision-docs-and-coauthoring.md](decision-docs-and-coauthoring.md) (decision record): when a decision needs its own document.
- [roadmap-communication.md](roadmap-communication.md) (roadmap update): when the update is about a changed plan.
- [incident-and-escalations.md](incident-and-escalations.md) (escalation): packaging a problem for engineering or leadership.
- [../write-plan/spec-templates.md](../write-plan/spec-templates.md) (launch scope): when a launch still needs its spec.
- [../meeting-notes/meeting-templates.md](../meeting-notes/meeting-templates.md) (standup, retro, sprint planning): the full meeting templates.
