# Spec templates

Ready-to-fill formats for a project spec, a user-story spec, a backlog issue, an epic, an audit and a delta spec, with the rules for versioning a spec.

Keywords: spec template, prd template, issue template, ticket template, user stories, epic, audit issue, delta spec, spec versioning, v1 scope, deferred, backlog item, github issue, 스펙 템플릿, 명세서 양식, 기획서 템플릿, 이슈 템플릿, 사용자 스토리, 에픽, 변경 명세, 백로그

## Pick the format

| Situation | Format |
| --- | --- |
| New project or large feature, built in this repo soon | Project spec |
| The product view matters most, many user-facing behaviors | User-story spec |
| Work goes into a tracker for someone else to pick up | Backlog issue |
| Several issues that ship in an order | Epic, on top of the backlog issue |
| A sweep across many instances, a cleanup or a migration | Audit issue, on top of the backlog issue |
| A change to something that already shipped | Delta spec |

Match the template to the content. A bug fix needs no architecture diagram. A new subsystem has no current behavior to compare against. Drop sections that do not apply, and say so in one line when a reader might wonder.

## Project spec

```markdown
# Spec: <name> V1

## Objective
What we build and why, who uses it, what success looks like.

## Assumptions
Numbered. Each one the owner can correct.

## Tech stack
Framework, language and key dependencies, with exact versions from the manifest.

## Commands
Build, test, lint and dev, as full commands with flags.

## Project structure
Where source, tests, end-to-end tests and docs live.

## Code style
One real snippet from the codebase and the conventions it shows.

## Testing strategy
Framework, test locations, coverage expectations, which level tests what.
Test seams, as few as possible, at the highest level that works.

## Boundaries
- Always: ...
- Ask first: ...
- Never: ...

## Success criteria
Numbered with stable ids, such as SC-001, each one pass or fail.

## Out of scope (deferred)
One line each: the idea and why it waits.

## Open questions
Anything that needs the owner's answer.
```

## User-story spec

Use it when the main risk is missing a behavior the user expects. Write it from what the conversation already settled, in the project's own domain words, and respect any recorded architecture decisions in the area.

```markdown
## Problem
The problem, as the user experiences it.

## Solution
The solution, as the user will experience it.

## User stories
1. As a <role>, I want <capability>, so that <benefit>.
2. ...
(A long list. Cover every path a user can take, including the unhappy ones.)

## Implementation decisions
- Modules that will be built or changed, and their interfaces.
- Architectural decisions, schema changes, API contracts, specific interactions.
- Clarifications the developer gave.
(No file paths or code, they go stale. A prototype snippet that pins a decision,
such as a state machine or a type shape, may be kept, trimmed and labeled.)

## Testing decisions
- What a good test is here: external behavior only.
- Which modules get tests.
- Prior art: similar tests already in the codebase.

## Out of scope
## Further notes
```

Example story. As a bank customer on my phone, I want to see the balance of each account, so that I can decide what I can afford to spend.

When the stories will be planned and built soon, number them and give each a priority, an independent test and given, when, then scenarios, and number the requirements and success criteria too. See `traceability-ids.md` for the scheme and a story block you can copy.

## Backlog issue

For work that someone unfamiliar with the codebase, human or agent, will pick up from a tracker and finish without a follow-up question.

```markdown
## Context
Two or three sentences. What exists, why it falls short, why now, who is affected and why they care.

## Current state
The behavior you verified, with repo-relative paths and the symbol or section.
Link exact lines at a fixed commit when the code is evidence, since bare line numbers drift.
Add the date you checked when the state could change.
An audit table if this touches one member of a family.

## Proposed change
What changes. A diagram only if it helps.

### Implementation details
Files, schemas, API shapes and patterns to follow, so the implementer decides nothing.

## Acceptance criteria
1. Specific, pass or fail, no judgment words.
2. Each test in the testing plan carries a short card:
   protects (what it guards), fails when (the wrong result it rejects),
   does not prove (what green leaves open, and which fixtures or mocks stand in for what).
3. Existing behavior does not degrade.

## Testing plan
| Layer | What | Count |
| --- | --- | --- |
| Unit | the specific functions | +N |
| Integration | the specific flows | +N |
| End to end | the specific user journeys | +N |

## Rules for the implementing agent
1. The acceptance criteria are the test cards. The goal is the behavior, never making the tests pass.
2. Real code and real tests land in the same change. A placeholder, a stub assertion or a test left for later is not done.
3. Any change to a test, validator, CI step, timeout, tolerance, threshold, snapshot or suppression comment goes on its own line at the top of your summary, with the reason.
4. Report each command with its observed result, such as the exit status, counts or the failing line. Never report a command you did not run, and never hide its error output.
5. Your report is a claim until someone reruns it. Say what you verified, what you reused and what you could not check.

## Rollback plan
How to undo it. Even revert the pull request is worth writing.

## Effort
Per part: 2h schema, 3h service, 4h tests, 3h frontend. Not one total.

## Files
| File | Change |
| --- | --- |
| `src/services/order.py` (`get_by_id`) | handle a missing order |

## Out of scope
Things that look related but are not part of this issue.

## Related
Linked issues and pull requests.
```

Acceptance criteria that pass review look like this.

- Orders older than 30 days return HTTP 410 for all four user roles.
- The query on a 10,000 row table runs in under 100 ms, measured with the database's query plan analyzer.

Criteria that fail review look like this.

- The feature works correctly.
- Edge cases are handled.

## Epic

Add these sections to the backlog issue when the work is several issues.

```markdown
## Child issues
| # | Title | Priority | Effort | Status | Depends on |
| --- | --- | --- | --- | --- | --- |

## Dependency graph
#1 Foundation, then #2 Feature A and #3 Feature B in parallel, then #4 Advanced feature after #3.
#5 Independent, can start any time.

## Sequencing rationale
Why this order, and what breaks if it is changed.

## Definition of done
Numbered checkpoints you can verify, not "it works".
```

Each child issue should take one to three days. Propose an epic with children whenever the scope has natural seams.

## Audit issue

Add these sections when the work is a sweep, a cleanup or a migration across many places.

```markdown
## Full inventory
Every instance, with path and symbol, as a table. An exact count, never "about N".

## What is working well (do not touch)
Things that look like targets but must not change, so nobody "fixes" them into a regression.

## Execution plan
Phases ordered by risk and dependency, with the reason for the order.
```

Tier the findings as critical, high, medium and low, with one sentence per tier saying why things land there. Twenty or more items without tiers and an order is an anti-pattern.

## Delta spec

A spec describes one version of the system. Once it ships, a new requirement gets its own small spec instead of an edit to the shipped one. Swapping the storage engine, replacing a manual step, or promoting a deferred item are all deltas.

```markdown
# Spec delta: <change>

Status: proposed

## Objective
The change and why. Which deferred item or new requirement it implements.

## Current behavior
What exists today, linking the section of the original spec.

## New behavior
What will be true after the change.

## Success criteria
Specific and testable, including what must not change.

## Boundaries
Only the differences from the original spec's boundaries. Everything else is inherited.
```

- Save it next to the original, for example `SPEC-postgres-migration.md` beside `SPEC.md`.
- Run it through the same gates. Review, then plan, tasks and build.
- One change per delta, so each cycle stays small.
- After it ships, fold the outcome into the original spec, so the original always describes the current system, and set the delta's status to implemented.
- A delta covers at least the objective, the success criteria and the boundary differences, and inherits the rest.

## Versions and the deferred list

- Put the version in the title, such as `Spec: Invoice pipeline V1`. Bump it when a shipped delta is folded in. Then whether an idea belongs to V2 is a fact, not an argument mid-build.
- Ideas that will not make this version go under Out of scope (deferred), one line each with the reason. They are captured, not lost, and they are out even though they sit in the same file.
- An idea that arrives during the build goes to the deferred list, and work continues.

## Related

- [spec-writing.md](spec-writing.md), spec, the questions that fill these templates.
- [spec-quality-gate.md](spec-quality-gate.md), issue quality, the standards a filled template is checked against.
- [tickets-and-vertical-slices.md](tickets-and-vertical-slices.md), ticket template, the per-slice format after the spec.
- [traceability-ids.md](traceability-ids.md), user stories, stable ids, priorities and independent tests for stories and requirements.
- [plan-templates.md](plan-templates.md), plan template, the format for the plan that argues from the spec.
- [definition-of-done.md](definition-of-done.md), definition of done, the standing bar on top of each issue's criteria.
- [../work-writing.md](../work-writing.md), issue writing, writing for a reader who was not in the room.
- [../brainstorm/intent-confirmation.md](../brainstorm/intent-confirmation.md), user stories, playing back the intent before it becomes a spec.
