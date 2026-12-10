# Wayfinding for large work

How to plan work too big for one agent session as a shared map of decision tickets on the tracker, and resolve them one at a time until the route to the destination is clear.

Keywords: wayfinding, roadmap, large project, multi-session work, decision tickets, map issue, destination, fog of war, frontier, research ticket, prototype ticket, hitl, afk, epic planning, initiative, 대규모 작업, 로드맵, 여러 세션, 의사결정 티켓, 목적지, 미정 사항, 장기 계획

## When to use it

A loose idea arrives that no single session can hold, and the way from here to the goal is not visible yet. Charging at the goal would mean guessing. Wayfinding finds the route first.

If one round of breadth-first questions shows that the way is already clear and the whole journey fits in one session, you do not need a map. Stop and ask the person how they want to proceed, usually a spec and a plan. See `spec-writing.md`.

## Plan, do not do

By default every ticket on the map resolves a decision. The map is finished when nothing is left to decide before someone goes and does the work. The pull to just start building is usually the sign that you reached the edge of the map and it is time to hand off. An effort may say in its notes that execution happens inside the map. Without that, produce decisions, not deliverables.

## Name the destination first

The destination is what reaching the end looks like. A spec to hand off, a decision to lock before planning, or a change made in place such as a data migration. It fixes the scope, so it is settled before anything else, and every session orients to it before picking a ticket. The map works for any domain, code, course content or anything with the same shape.

## The map

The map is one issue on the repo's tracker, labeled as a map, for example `wayfinder:map`. Its tickets are child issues of it. Where children, blocking links and frontier queries live depends on the tracker. If no tracker is set up, use a local Markdown folder with one file per ticket.

The map is an index, not a store. It lists the decisions made and points at the tickets that hold the detail. A decision lives in exactly one place, its ticket. The map gives a one-line gist and a link.

```markdown
## Destination
<one or two lines: the spec, decision or change this effort is heading to>

## Notes
<the domain, skills or cards every session should consult, standing preferences>

## Decisions so far
- [<closed ticket title>](https://tracker.example/issues/12): <one-line gist of the answer>

## Not yet specified
<in-scope questions you can see coming but cannot phrase sharply yet>

## Out of scope
- [<closed ticket title>](https://tracker.example/issues/12): <gist and why it is beyond the destination>
```

Open tickets are not listed in the map. They are the open child issues, found by query. The map is the low-resolution view loaded once per session.

## Refer to things by name

Every map and ticket has a title. In everything a person reads, narration and the decisions list, refer to a ticket by its title with the link inside it, never by a bare number. A row of numbers is unreadable. Names read at a glance.

## Tickets

Each ticket is a child issue whose body is a question sized to one agent session, about a 100,000 token context.

```markdown
## Question
<the decision or investigation this ticket resolves>
```

The answer is not written in the body. It is recorded when the ticket is resolved. Assets made while resolving it, such as a prototype or notes, are linked from the issue, not pasted in. Map tickets carry only their type label, never an implementation label such as ready for an agent, because they are decisions, not build work.

### Ticket types

Each ticket is either worked with a person who speaks for themselves (human in the loop), or driven by the agent alone. A human-in-the-loop ticket resolves only through that live exchange. The agent never plays the person's side of it. A questioning agent that answers its own questions has broken the ticket.

| Type | Who | Use it when | How it resolves |
| --- | --- | --- | --- |
| Research | agent alone | a fact outside this repo blocks a decision, from docs, a third-party API or a knowledge base | a subagent researches against primary sources and saves notes. See `research-before-planning.md`. |
| Prototype | with a person | the key question is how it should look or behave | a prototype is built and linked as an asset |
| Questioning | with a person | the default, a decision to talk through | a one-question-at-a-time interview that also pins the domain words. See `brainstorm`. |
| Task | either | manual work must happen before a decision can be made, such as signing up for a service to judge its API, getting access, or moving data to see its shape | the work is done, and the answer records what was done and any facts later tickets need, such as where credentials live, new URLs or row counts |

Task is the one type that does instead of decides. It earns its place by unblocking a decision, not by delivering the destination. The agent drives it alone where it can, otherwise it hands the person a precise checklist.

### Claiming and blocking

- A session claims a ticket by assigning it to the person driving the map, first, before any work. Concurrent sessions skip assigned tickets. An open, unassigned ticket is unclaimed.
- Blocking uses the tracker's native dependency link, because it shows the frontier in the tracker's own view. Only a tracker without one falls back to a blocked-by line in the body.
- A ticket is unblocked when every ticket blocking it is closed. The frontier is the open, unblocked, unclaimed children.

## Fog of war

The map is deliberately incomplete. Do not chart what you cannot see yet. Beyond the live tickets lie questions you can tell are coming but cannot pin down, because they hang on answers still open. Write them under not yet specified, as loosely or as fully as you can see them. It is also a signpost for anyone reading where the effort is going.

Fog or ticket? The test is whether you can state the question precisely now, not whether you can answer it now.

- Ticket, when the question is already sharp, even if it is blocked.
- Not yet specified, when you cannot phrase it that sharply. Do not pre-slice fog into ticket-sized pieces. One patch may become several tickets, or none, once the frontier reaches it.

Not yet specified excludes what is decided, what is already a ticket, and what is out of scope.

## Out of scope

Fog only gathers toward the destination. Work beyond the destination is out of scope, not fog. It gets its own section and never graduates. It returns only if the destination is redrawn, and then as a new effort.

When an existing ticket turns out to sit beyond the destination, close it and add one line to out of scope with the gist and the reason, linking the closed ticket. It does not go into decisions so far, which records the route actually walked.

## Two ways to run it

Either way, resolve at most one ticket per session. Research tickets are the exception, since they run in parallel subagents.

### Chart the map

The person brings a loose idea.

1. Name the destination. Question the person, one question at a time, and pin the domain words, until the destination is settled.
2. Map the frontier. Question again, breadth first this time, across the whole space rather than deep on one thread. Surface the open decisions and the first steps that can be taken now. If there is no fog, stop, since no map is needed.
3. Create the map with the destination and notes filled in, decisions empty, and the fog sketched under not yet specified.
4. Create the tickets you can specify now as children of the map. Then wire the blocking links and cross-references in a second pass, with real ids, since a placeholder number would link to an unrelated issue.
5. Start the research. For each research ticket, start a subagent with a fresh context that researches it and saves its notes on a throwaway branch such as `research/<name>`, with a pointer from the ticket. Push the branch but open no pull request. It is never merged.
6. Stop. Charting is one session's work and resolves nothing by hand.

### Work through the map

The person brings the map. A ticket is optional. Without one, you pick the next decision.

1. Load the map, the low-resolution view, not every ticket body.
2. Choose the ticket. Use the one the person named, otherwise the first frontier ticket in order. Claim it before any work.
3. Resolve it as its type label says. Read the label, since the body never states the type. Fetch the full body of related or closed tickets as needed, and use whatever cards the notes name. When unsure, question the person.
4. Record the answer as a resolution comment, close the ticket, and add a one-line gist with a link to decisions so far.
5. Create any tickets the answer surfaced, again create first and wire second. Graduate fog that is now specifiable into tickets and remove it from not yet specified, so it lives only as its ticket. If the answer shows a ticket sits beyond the destination, rule it out of scope. If the decision makes other tickets wrong, update or delete them.

Other sessions may be working unblocked tickets at the same time, so expect the tracker to change under you. Reload before writing.

## When the way is clear

No open tickets remain and nothing is left in not yet specified. Hand off to the destination. Usually that means writing the spec from decisions so far, then tickets or a plan. See `spec-writing.md` and `tickets-and-vertical-slices.md`.

## Cases to cover

- Two sessions claim the same ticket. The first assignment wins. The second picks another.
- A research subagent comes back with nothing official. Record that as the answer, with what was searched.
- A decision reverses an earlier one. Update the earlier ticket's gist and any tickets built on it.
- The person is not available for a human-in-the-loop ticket. Leave it on the frontier and take another. Never answer it yourself.
- The destination changes. Start a new map rather than stretching the old one.

## Related

- [research-before-planning.md](research-before-planning.md), research tickets, how a research subagent works and saves notes.
- [tickets-and-vertical-slices.md](tickets-and-vertical-slices.md), frontier, the build tickets that follow a cleared map.
- [spec-writing.md](spec-writing.md), destination, the spec a map often leads to.
- [../brainstorm.md](../brainstorm.md), questioning, the interview style for decision tickets.
- [../handoff.md](../handoff.md), multi-session work, carrying state between sessions.
- [../split-work.md](../split-work.md), parallel research, running research subagents at once.
- [../brainstorm/decision-tree-grilling.md](../brainstorm/decision-tree-grilling.md), decision tickets, mapping decisions as a tree and asking them in rounds.
- [../handoff/save-note.md](../handoff/save-note.md), multi-session work, a checkpoint note between sessions.
