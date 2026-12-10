# Design note

How to write the design note a builder can plan from without the chat, which template to use for a feature, a startup or a side project, where to save it, and how to get it approved.

Keywords: design note, design doc, design document, spec, written design, decision record, one-pager, template, cold reader, approval, superseded design, startup design doc, builder design doc, success criteria, non-goals, 설계 문서, 디자인 문서, 설계 노트, 스펙 문서, 의사결정 기록, 템플릿, 승인, 비목표, 성공 기준

## What it is

A plain document a capable builder in the domain could plan from without going back to the person. Nothing gets built until it is approved. That means no product code, scaffolding, dependency installs, project creation or calling an implementation step. Reading and exploring are fine.

Two exceptions. If the person opted out of the questions, the brainstorm is over and the gate goes with it. A spike they said yes to may be built, stays labeled throwaway, and keeping it is a new request that comes back through this gate.

## Size

- A small change gets a short note. The same points, a line or two each. It goes straight to the person without the builder check.
- A project gets the full note, the builder check ([design-review-loop.md](design-review-loop.md)) and the review loop.

## Write for the cold reader

Before drafting, picture the next person to open it with zero chat history. A plan reviewer, a teammate, a fresh agent session.

1. Who is it for, and when will they read it?
2. What context ships with the note, and what is trapped in this conversation?
3. What must be added so the note makes sense on its own?

Rules while writing.

- Write the settled design for the system's current state, not the history of the talk. Put the design, the invariants and the concrete decisions first. Do not narrate how the conversation wandered, earlier pivots, or why deleted ideas once existed.
- It is a decision record, not a transcript. One bullet per decision with its why.
- An approach ruled out during the session gets one line, its name and the reason. Never a full section that argues it again.
- Leave out template sections that are empty or that repeat what is already settled. There is no page cap, but extra length must come from real open questions, not from filling the template.
- Mark what the person said as theirs. Mark what you filled in as your call, with the reason. Never write your call as something they agreed to.
- Nothing silently defaulted. Every default is written where it can be rejected.

After drafting, re-read it as that cold reader and cut anything that only makes sense to someone who watched the chat. "As we discussed", "the earlier option", unexplained shorthand or acronyms, and chat leftovers.

## Feature or general template

```markdown
# Design: <title>

Date: <date>. Status: draft. Supersedes: <earlier note, or leave the line out>.

## Problem and why now
<in the person's words>

## Users and their situation

## Goals
<success stated as something you can observe or measure>

## Non-goals and anti-goals

## Constraints
<each with the evidence behind it>

## Premises
<numbered; each with evidence, or marked assumed>

## Approaches considered
<the pick and why; one line per rejected one>

## Decisions
<each marked as the person's, or as your call with the reason>

## Left to the builder

## Risks and open questions

## Assumed, not confirmed
<headless runs: every choice you made without an answer>
```

## Startup template

```markdown
# Design: <title>

Date: <date>. Status: draft. Mode: startup. Supersedes: <or leave out>.

## Problem statement
## Demand evidence
<specific quotes, numbers and behaviors>
## Status quo
<the concrete workflow users live with today>
## Target user and narrowest wedge
<the specific person, and the smallest version worth paying for>
## Constraints
## Premises
## Second opinion
<only if one ran: steelman, key insight, challenged premise, prototype idea>
## Approaches considered
## Recommended approach
<with the reason; Wireframe: <path> or none, with the reason>
## Open questions
## Success criteria
<measurable>
## Distribution plan
<how users get it (download, package manager, container image, web service) and how it is built and published; leave out when an existing deploy pipeline covers it>
## Dependencies
<blockers, prerequisites, related work>
## The assignment
<one real-world action with a date and a number, not "go build it">
## Kill or success line
<kill or continue, with a date and a falsifiable test, if nobody has paid yet; a success line with a date if they have>
## What I noticed about how you think
<2 to 4 bullets that quote their own words>
```

## Builder template

```markdown
# Design: <title>

Date: <date>. Status: draft. Mode: builder. Supersedes: <or leave out>.

## Problem statement
## What makes this cool
<the core delight or novelty>
## Constraints
## Premises
## Second opinion
<only if one ran: coolest version, key insight, existing tools, prototype idea>
## Approaches considered
## Recommended approach
## Open questions
## Success criteria
<what done looks like>
## Distribution plan
<how people get it, or "existing pipeline covers this">
## Next steps
<concrete build tasks, first, second, third>
## What I noticed about how you think
<2 to 4 bullets that quote their words>
```

For a discovery or pivot session, write the decision memo instead ([pivot-discovery.md](pivot-discovery.md)).

## What I noticed

Mentor-like observations that refer to specific things the person said. Quote their words back instead of labeling their behavior.

- Good. "You did not say small businesses. You said the ops manager at a 50-person freight company."
- Weak. "You showed great specificity about your target user."

## Where it goes

- In a software repo, a dated file in the project's docs folder, such as `docs/designs/<topic>.md` or `docs/specs/<date>-<topic>-design.md`, committed when the project commits such notes. Follow any convention the project already has.
- Outside a repo, pick a sensible place and say where.
- The person's preferences override both.
- If an earlier design for the same topic or branch exists, add a `Supersedes:` line naming it. This builds a chain that shows how the design evolved.
- Memos go in a separate memos folder so plan reviews never read them as designs.
- If you keep a private copy as well (for cross-session notes), the repo copy is the one to name in the handoff, since that is what teammates open.

## Privacy in shared copies

A repo copy leaves the private space. Before writing it.

- Name customers by role or initials. Leave out deal amounts unless the person says they can be shared.
- Scan the exact text for secrets (keys, tokens, passwords, internal hostnames). Block the repo copy on a clear secret and say why. Ask about anything uncertain.
- If the repo copy cannot be written (read-only checkout, not a git folder, a failed write), keep the private copy, say in one line why, and go on.

## Approval

1. Run the builder check and the review loop for a project ([design-review-loop.md](design-review-loop.md)).
2. Show the full note in the reply as plain text, after a one-line lead such as "Here is the design note saved to <path>. Please review it before approving." Do not only give the path, and do not rely on a tool output to show it, since tool output is often collapsed and the person would approve something they cannot see.
3. Hand it over with a short list of the calls you made, so they can check those while reading.
4. Offer three choices. Approve, revise (name the sections to change), or start over.
5. On approve, change the status to approved. On revise, change those sections and show the note again. On start over, return to the questions.
6. Only an explicit yes counts ([intent-confirmation.md](intent-confirmation.md)).

After approval, the next step is the plan. Hand the note to `write-plan` and no other step.

## Check

- A cold reader could plan from it without the chat.
- Goal in one sentence, why stated, success observable.
- Non-goals and anti-goals written down.
- Every premise has evidence or is marked assumed.
- Two or three approaches compared, one picked, the reason tied to the goal.
- Every decision traces to the person's answer or is labeled your call.
- No "as we discussed", no chat history, no empty sections.
- Shown in full before approval.

## Related

- [design-review-loop.md](design-review-loop.md) - builder check, spec review; how the note is tested before approval.
- [alternatives.md](alternatives.md) - approaches considered; the section the note records.
- [pivot-discovery.md](pivot-discovery.md) - decision memo; the note's counterpart for discovery sessions.
- [closing-and-handoff.md](closing-and-handoff.md) - assignment, next step; what happens after approval.
- [measurable-goal.md](measurable-goal.md) - success criteria; writing a goal someone can check.
- [../write-plan.md](../write-plan.md) - plan; the step after an approved note.
- [../document.md](../document.md) - document structure; writing a document others will read.
- [../handoff.md](../handoff.md) - cold reader; notes that must stand on their own.
- [../write-plan/spec-templates.md](../write-plan/spec-templates.md) - spec template; the plan-side formats the note feeds.
- [../handoff/save-note.md](../handoff/save-note.md) - note for a later reader; writing without the chat.
