# Roadmap updates, release notes and feature announcements

How to build or update a roadmap view, prioritize and fit it to capacity, communicate roadmap changes without whiplash, and write release notes, changelogs and feature announcements for each audience.

Keywords: roadmap, roadmap update, now next later, quarterly roadmap, okr roadmap, reprioritize, prioritization, rice, ice, moscow, value effort matrix, dependencies, capacity planning, release notes, changelog, feature announcement, 로드맵, 로드맵 업데이트, 우선순위, 릴리스 노트, 변경 이력, 기능 출시 공지, 업데이트 내역

A roadmap is a communication tool, not a project plan. Keep it at the level of themes and outcomes, not tasks. Detailed task plans are `write-plan`.

## Step 1. Understand the current state

Pull current items with status, owner and dates from the tracker, and flag items that are overdue, at risk, recently finished, or missing an owner or date. Without a tracker, accept the roadmap in any form (list, table, spreadsheet, screenshot, prose).

## Step 2. Name the operation

- Add an item. Collect name, description, priority, rough effort, target timeframe, owner and dependencies, then suggest where it fits. Always ask what comes off or moves; roadmaps are zero-sum against capacity.
- Update status. Not started, in progress, at risk, blocked, done, cut. For at risk or blocked, record the blocker and the mitigation.
- Reprioritize. Ask what changed (new information, strategy, people, customer feedback). Apply a framework below if it helps, and show before and after.
- Move a timeline. Ask why (scope, a slipped dependency, people). Trace downstream effects on dependent items and flag anything pushed past a hard deadline.
- Create a roadmap. Ask the horizon (quarter, half, year) and the format.

## Step 3. Produce the view

- Status overview in one line, such as "6 in progress, 3 done this period, 2 at risk".
- Each item with a one-line description, status, timeframe, owner and key dependencies, grouped by timeframe, quarter or theme.
- Risks and dependencies. Blocked and at-risk items, cross-team dependencies with their status, items near hard deadlines.
- Changes since last time. Items added, removed or reprioritized, dates moved, status changes.

Use plain text status labels (done, on track, at risk, blocked, not started). Tables work well for items.

## Formats

| Format | Shape | Use when |
|---|---|---|
| Now, next, later | Now (current sprint or month to a quarter): committed, high confidence. Next (one to three months, or one to two quarters): planned and scoped, less sure of timing. Later (beyond): directional bets, marked as not committed. | Most teams most of the time, especially for leaders and customers, because it avoids false precision |
| Quarterly themes | Two or three themes per quarter mapped to goals, initiatives under each | Showing why you build what you build |
| Goal-aligned | Each key result with the initiatives expected to move it and their expected impact | Organizations that run on objectives and key results. Items with no goal link are candidates to cut |
| Timeline | Start, end, duration and dependencies on a calendar | Execution planning with engineering and finding conflicts. Not for outside audiences, because dates read as promises |

Templates:

```
Now (0 to 1 quarter)
- [initiative], owner, success metric, dependencies and risks

Next (1 to 2 quarters)
- [bet], confidence level, discovery needed before committing, resource assumptions

Later (2+ quarters)
- [theme], directional, not a commitment
```

```
| Quarter | Theme | Key initiatives | Success metric | Risks |
```

```
| Theme | Problem | Initiatives | Metric link | Owner |
```

```
| Objective | Key result | Initiative | Milestone | Team |
```

## Prioritization frameworks

| Framework | How | Good for | Weak for |
|---|---|---|---|
| RICE | Score = Reach x Impact x Confidence / Effort. Reach in people per period (for example 500 users a quarter). Impact 3 massive, 2 high, 1 medium, 0.5 low, 0.25 minimal. Confidence 100 percent (data), 80 percent (some evidence), 50 percent (gut). Effort in person-months across all functions. | A defensible ranking of a large backlog | Strategic bets with unknowable impact |
| ICE | Impact, Confidence and Ease each scored 1 to 10, multiplied | Quick ranking when data is thin | Fine distinctions |
| MoSCoW | Must (failure without it), Should (expected but survivable), Could (if capacity allows), Won't (explicitly out this period) | Scoping a release or quarter, negotiating fit | Ordering within a category |
| Value and effort | Two by two. Quick wins (high value, low effort) first. Big bets (high, high) planned carefully. Fill-ins (low, low) when spare. Money pits (low value, high effort) removed. | Shared understanding in a planning session | Precise ranking |

A worked RICE example. 2,000 users a quarter, impact 1, confidence 80 percent, effort 4 person-months gives 2000 x 1 x 0.8 / 4 = 400.

## Dependencies

Types. Technical (B needs A's infrastructure), team (needs another team's work), external (vendor, partner), knowledge (needs research first), sequential (A must ship before B starts).

Manage them. List each explicitly with an owner and a need-by date. Build buffer around them; they are the riskiest items on any roadmap. Raise cross-team ones early. Have a fallback if one slips.

Reduce them. Ship a simpler version that avoids the dependency, work in parallel against an agreed interface or a mock, reorder to resolve it earlier, or absorb the work into the team.

## Capacity

- Start from people and the period. Subtract meetings, on-call, interviews, holidays and leave. A common rule of thumb is that engineers spend 60 to 70 percent of their time on planned feature work. Allow ramp time for new people.
- A common healthy split is about 70 percent planned features, 20 percent technical health (debt, reliability, performance, tooling) and 10 percent unplanned buffer. Shift it by context: more features for a new product, more health for a mature one, more reliability after an incident, more scaling during fast growth.
- When commitments exceed capacity, cut scope. Never solve it by assuming people will do more. Commit to fewer things and deliver them.

## Communicating a roadmap change

Typical triggers are a new priority from leadership, customer research, a technical discovery that changes estimates, a slipped dependency, a change in people, or a competitor's move.

1. Say directly what is changing.
2. Explain the new information behind it.
3. Show the tradeoff (what was deprioritized or what slips).
4. Show the new plan.
5. Name who is affected. People expecting a deprioritized item hear it directly, not from the roadmap page.

Avoid whiplash. Set a threshold for change, batch updates at natural cadences (monthly or quarterly) unless urgent, separate strategic changes from normal scope adjustments, and track how often the roadmap changes. Frequent changes may mean unclear strategy rather than agility.

After producing the view, offer versions for an executive summary, engineering detail or customers, and a draft announcement of the changes.

## Audience versions

- Board and executives. Outcomes and risks, progress against strategic goals, tradeoffs and decisions needed.
- Engineering. Scope, dependencies and sequence, status, blockers and staffing implications.
- Customers. The value story and a timing window, what is available now against what is coming, clear expectations. Details in `stakeholder-updates.md`.

A simple stakeholder email:

```
Subject: Product roadmap update, [period]

Hi [audience],

Here is the [weekly | monthly | quarterly] product update.

- Progress:
- Metric movement:
- Risks and blockers:
- Decisions needed:
- Focus next period:

[owner]
```

## Release notes

User-facing:

```
# Release [version or date]

## Highlights
- [the outcome users get]

## New
- [feature and benefit]

## Improved
- [improvement and its effect]

## Fixed
- [issue and the user-visible result]

## Known limitations
- [if any]
```

- Lead with user value, not implementation.
- Group by workflow or user job.
- Call out behavior changes and anything users must migrate, explicitly.

Internal:

```
# Internal release [version or date]

## Scope
- workstreams included, commit range

## Operations
- rollout plan
- monitoring checks
- rollback criteria

## Risks
- known issues and mitigations
```

## Changelog from commit history

When commits follow the conventional commit style (feat, fix, chore, docs and similar prefixes), list the commits in the range, for example with `git log --pretty=format:"%s" v1.0.0..HEAD`, group them by prefix, and rewrite each line for readers. Leave out chore and internal entries in a user-facing changelog, and say what you dropped.

## Feature announcement

```
Title: [outcome-focused headline]

1. The problem:
2. The new capability:
3. Why it matters:
4. Who should use it:
5. How to start:
6. Where to send feedback:
```

## Quality check

- The audience is explicit and the framing fits it.
- Outcomes and tradeoffs are clear.
- Terms are consistent across the roadmap, notes and announcements.
- Risks and dependencies are visible.
- Next actions have owners.

## Related

- [stakeholder-updates.md](stakeholder-updates.md) (roadmap update, audience): the audience templates in full.
- [decision-docs-and-coauthoring.md](decision-docs-and-coauthoring.md) (prioritization decision): recording why priorities changed.
- [../write-plan/task-breakdown-and-sizing.md](../write-plan/task-breakdown-and-sizing.md) (capacity, estimates): turning roadmap items into sized tasks.
- [../brainstorm/idea-evaluation.md](../brainstorm/idea-evaluation.md) (prioritization): scoring ideas before they reach the roadmap.
- [../marketing-copy/positioning-product-marketing.md](../marketing-copy/positioning-product-marketing.md) (launch): external launch messaging.
