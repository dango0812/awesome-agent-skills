# Capturing knowledge as FAQs, decision records, how-tos and wiki pages

How to turn a conversation, a thread or a finished piece of research into a page someone can find and reuse later.

Keywords: knowledge capture, knowledge base, wiki, FAQ, decision record, ADR, architecture decision record, how-to guide, runbook, post-mortem, lessons learned, documentation, team wiki, 지식 정리, 위키, 자주 묻는 질문, 의사결정 기록, 가이드 문서, 회고 기록, 문서화

## Step 1. Define the capture

- What it is for and who will read it (the team, new hires, customers).
- Is it new, or an update to an existing page? Search first and update rather than duplicate.
- How long it will stay true. Set a review date for anything that ages.
- Which type it is.

| Content | Type |
| --- | --- |
| A choice and why it was made | Decision record |
| Steps to do a task | How-to guide |
| Questions people ask, with answers | FAQ |
| What happened in an incident or project and what we learned | Learning or post-mortem |
| A concept, a process, a team reference | Wiki or documentation page |

When content fits two types, split it. A thread that settles a decision and also explains the setup steps becomes a decision record and a how-to that link to each other.

## Step 2. Find the destination

Look for the place the team already keeps this kind of page (a docs folder, a wiki space, a decision log, an FAQ list). Read its existing fields and naming before writing. If there are several candidates, ask which in a live session; otherwise use the main documentation location and say where. In a code repository, decision records often live in `docs/adr/` or `docs/decisions/` with numbered files; follow what is there.

## Step 3. Extract and structure

Pull out facts, decisions, actions and reasons. Keep specifics exactly: commands, config values, version numbers, error messages, names and dates. Never replace a real detail with a generic placeholder.

### Decision record

Fields. Decision (title), date, status (proposed, accepted, superseded, deprecated), domain (architecture, product, business, design, operations), impact (high, medium, low), deciders, people affected, related decisions.

```markdown
# [Decision as a short statement]
Date: [YYYY-MM-DD]. Status: [accepted]. Deciders: [names]. Impact: [high].

## Context
[Why a decision was needed. The problem, the forces, the constraints.]

## Decision
[What was decided, in one or two sentences.]

## Options considered
### [Option A, the current state or do nothing]
Pros. [...] Cons. [...] Outcome. Rejected because [...].
### [Option B]
...

## Rationale
[Why the chosen option won.]

## Consequences
Positive. [...]
Negative. [costs, risks, new work]

## Implementation
[Steps, owner, timeline.]

## Success measures
[How we will know it worked.]
```

Rules. Record it while the context is fresh. Always include the options rejected and why. When a later decision replaces it, mark it superseded and link the new one; never delete it. Link related decisions. Review old ones now and then to check they still hold.

### How-to guide

Fields. Title starting with "How to", difficulty (beginner, intermediate, advanced), time required in minutes, prerequisites (linked), category, date last tested, tags.

```markdown
# How to [task]
Time: [N minutes]. Difficulty: [level]. Last tested: [date].

## Before you start
- [ ] [Prerequisite]

## Steps
1. [Step, with the exact command or click path]
   ```bash
   [command]
   ```
2. ...

## Check it worked
- [ ] [Observable result]

## Troubleshooting
[Symptom]. [Cause]. [Fix].

## Related
- [Linked guides]
```

Rules. Test the steps before publishing, and retest when tools change. Give a time estimate. Link the prerequisites.

### FAQ entry

Fields. Question (as users would ask it), category, tags, answer type (quick answer, detailed guide, link to docs), audience (internal, external, all), date last reviewed, related questions.

```markdown
# [Question, phrased the way people ask it]

## Short answer
[One or two sentences.]

## Details
[Full explanation with context.]

## Steps
1. [If there is a procedure]

## Related questions
- [Links]

Last reviewed: [date]
```

Rules. Lead with the direct answer, then explain. When turning a conversation into an FAQ, split it into one entry per distinct question. Review external FAQs at least every six months, and sooner when the product changes.

### Learning or post-mortem

Fields. Title, date, type (incident, project, experiment, retrospective), severity for incidents (critical, major, minor), people involved, linked action items.

Sections. What happened, what went well, what did not, root causes, learnings, action items with owners.

Rules. Blameless. Focus on systems and processes, not people. Write it while memory is fresh. Go past the surface cause. Turn each learning into an action and track it to done. Share it widely. For the root cause method, see `root-cause`; for running the review, see `retro`.

### Wiki or documentation page

Fields. Title, type (how-to, concept, reference, FAQ, decision, post-mortem), category, tags, status (draft, in review, final, deprecated), owner, created, last updated, last reviewed, visibility (public, team only, confidential).

Rules. Every page has an owner. Set visibility deliberately. Link related pages generously. Flag pages for review when the last review is older than about 90 days. Start with one general documentation space and add specialized ones (FAQ, decisions) only when the need shows.

## Step 4. Make it findable

- A clear title in the words people search with.
- Tags for topic, product area and audience.
- Links from the hub or index page of that section, and links to related records.
- A short summary or changelog line at the top for future readers.
- Follow-up tasks created where the team tracks work, and linked.

## Step 5. Tell the requester

Say what was created or updated, where, and what follow-ups remain. Keep it short.

## Keeping a knowledge base healthy

- Date every entry.
- Flag entries tied to a product version or feature.
- Review on a schedule (quarterly is a good default) and archive what no longer applies.
- Remove unused fields and empty categories now and then.
- Write down the conventions (fields, naming, statuses) at the top of the space so others follow them.

## Related

- [internal-knowledge-search.md](internal-knowledge-search.md) shares FAQ and knowledge base. Captured answers come from research done there.
- [teaching-a-topic.md](teaching-a-topic.md) shares records and glossary. Learning records follow the decision record idea.
- [../document/structure.md](../document/structure.md) shares documentation structure. It covers building a longer document.
- [../plain-writing/docs-site-structure.md](../plain-writing/docs-site-structure.md) shares how-to and reference docs. It covers organizing a documentation site.
