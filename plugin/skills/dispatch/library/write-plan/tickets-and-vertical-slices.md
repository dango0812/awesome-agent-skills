# Tickets and vertical slices

How to cut a spec into tracer-bullet tickets that each work end to end, carry their blocking edges, and form a frontier that can be worked in parallel.

Keywords: tickets, vertical slice, tracer bullet, horizontal slice, blocking edges, blocked by, frontier, dependency graph, expand contract, wide refactor, prefactor, issue breakdown, sub-issues, task graph, 티켓, 이슈 분해, 수직 슬라이스, 수평 분할, 선행 작업, 의존성 그래프, 작업 쪼개기, 확장 축소 마이그레이션

## Gather the context

- Work from what the conversation already holds. If you were given a spec path, an issue number or a URL, fetch it and read the full body and every comment.
- If you have not explored the code yet, do it now. Ticket titles and descriptions use the project's own domain words and respect its recorded architecture decisions.
- Look for a prefactor. Make the change easy, then make the easy change. A refactor that clears the way is its own first ticket.

## Vertical, not horizontal

A tracer bullet is a narrow path that goes through every layer the feature needs, schema, API, UI and tests, and works on its own. It proves the path before the path gets wide.

Horizontal tickets, which do not work until all of them land.

```text
1. Build the whole database schema
2. Build every API endpoint
3. Build every UI component
4. Wire it all together
```

Vertical tickets, each of which can be demonstrated.

```text
1. A user can create an account (its table, endpoint, form and tests)
2. A user can log in (session storage, endpoint, form and tests)
3. A user can create a task (task table, endpoint, form and tests)
4. A user can see their task list (query, endpoint, list view and tests)
```

Rules for every slice.

- It cuts a thin but complete path through every layer it needs.
- When it is done, it can be demonstrated or verified on its own. Ask what you could show. No answer means it is a horizontal slice.
- It fits in one fresh agent session, with room to read, build and test.
- Prefactoring comes first.

## Blocking edges and the frontier

Each ticket names the tickets that must finish before it can start. A ticket with no blockers can start right away.

- Name an edge only when the earlier ticket truly gates the later one. Do not chain tickets just because you wrote them in order.
- The frontier is every open ticket whose blockers are all done. Work the frontier. In a purely linear chain that means top to bottom. With branches, several tickets on the frontier can run at once. See `split-work`.
- Two tickets that edit the same shared file, such as a registry, a router table or a shared type, need either an edge between them or names fixed in advance in both tickets.

Draw the graph when there are more than a handful of tickets.

```text
01 Prefactor session storage
 |-- 02 Sign up
 |     `-- 04 Invite a teammate
 `-- 03 Log in
05 Audit log page (independent, can start any time)
```

## Wide refactors are the exception

A wide refactor is one mechanical change, such as renaming a column or changing the type of a shared symbol, whose blast radius spreads across the whole codebase. One edit breaks thousands of call sites, so no vertical slice can land green. Do not force it into a tracer bullet. Sequence it as expand, migrate, contract.

1. Expand. Add the new form beside the old one, so nothing breaks. One ticket.
2. Migrate. Move the callers over in batches sized by blast radius, per package or per folder. Each batch is a ticket blocked by the expand. The build stays green after every batch because the old form still exists.
3. Contract. Delete the old form once no caller uses it. One ticket, blocked by every migrate batch.

When even single batches cannot stay green alone, keep the sequence but put the batches on a shared integration branch, all blocking a final integrate-and-verify ticket. Green is promised only at that last ticket, and the plan says so.

## Review the breakdown with the owner

Show the proposed tickets as a numbered list. For each one, the title, what it is blocked by and what it delivers end to end. Then ask three things.

1. Is the granularity right, too coarse or too fine?
2. Are the blocking edges right? Does each ticket depend only on tickets that truly gate it?
3. Should any tickets be merged or split?

Iterate until the owner approves. Headless, apply the sizing rules in `task-breakdown-and-sizing.md`, write the breakdown, and list in the report each merge or split you chose.

## Publish the tickets

The tickets are the same wherever they go. Only the way the edges are stored changes.

- Local files. One file per ticket in a folder for the feature, numbered from 01 in dependency order with blockers first, such as `.scratch/<feature>/issues/03-log-in.md`. Never one combined file. Each file's blocked-by line lists the numbers and titles it waits on.
- A real tracker. One issue per ticket, created in dependency order with blockers first, so each one can reference real ids. Use the tracker's native blocking link when it has one, otherwise write the blocked-by list in the body. If the work came from an existing issue, make each ticket a sub-issue of it. Label them ready for an agent unless told otherwise.
- Never close or edit the parent issue.
- Create first, then wire. Issues need ids before they can point at each other, so add the edges and cross-references in a second pass with the real ids. A placeholder number links to an unrelated issue.

Local ticket file.

```markdown
# 03: Log in

What to build: a returning user can log in with email and password and lands on their dashboard. Described as the behavior the user sees, not a list of layers.

Blocked by: 01 Prefactor session storage

Status: ready for an agent

- [ ] A correct email and password opens the dashboard
- [ ] A wrong password shows the error message from the spec and keeps the email filled in
- [ ] Five wrong attempts in a minute lock the form for one minute
```

Tracker issue.

```markdown
## Parent
<parent title and reference, if any>

## What to build
The end-to-end behavior this ticket makes work, from the user's side.

## Acceptance criteria
- [ ] ...

## Blocked by
- <reference to each blocking ticket>, or none, can start right away.
(Leave this section out when the edges were set as native links.)
```

In both forms, leave out exact file paths and code, which go stale. The exception is a snippet from a prototype that pins a decision better than prose, such as a state machine or a type shape. Trim it to the deciding part and note where it came from.

## When tickets meet a plan

Tickets suit a backlog that several people or agents pull from over days. A plan in one file suits a single builder in one sitting. When both exist, the plan for a ticket is written when that ticket is taken, using `plan-templates.md`, and the ticket's criteria become the plan's acceptance criteria.

## Cases to cover

- A ticket that only makes sense after another lands, but has no edge. Add the edge.
- Two tickets that both edit one shared file. Add an edge or fix the names in advance.
- A ticket too big for one session. Split it along a behavior, not along a layer.
- A blocker that never lands. Say which tickets can still ship without it.
- A rename across the whole repo. Use expand, migrate, contract.
- A ticket that turns out to be outside the spec. Close it with a one-line reason, do not quietly build it.

## Related

- [task-breakdown-and-sizing.md](task-breakdown-and-sizing.md), task sizing, how big each slice should be and when to split it.
- [plan-templates.md](plan-templates.md), plan, turning one ticket into steps with checks.
- [implementing-from-spec.md](implementing-from-spec.md), frontier, building the tickets with subagents on an integration branch.
- [wayfinding-large-work.md](wayfinding-large-work.md), decision tickets, the planning-only cousin for work still in fog.
- [spec-templates.md](spec-templates.md), issue template, the backlog issue and epic formats.
- [../split-work.md](../split-work.md), parallel work, running frontier tickets at the same time.
- [../lean-code.md](../lean-code.md), vertical slices, building each slice with the least code.
- [../split-work/when-to-split.md](../split-work/when-to-split.md), parallel tasks, deciding which frontier tickets can run at once.
