# Domain modeling and decision records

How to build a shared domain language while designing, keep it in a glossary, record hard-to-reverse decisions as short decision records, and keep code documentation true as the code moves.

Keywords: domain model, ubiquitous language, glossary, bounded context, domain terms, ADR, architecture decision record, decision log, superseded, design rationale, why comment, inline gotcha, doc drift, stale docs, changelog, API docs, 도메인 모델, 용어집, 유비쿼터스 언어, 의사결정 기록, 아키텍처 결정 기록, 설계 근거, 문서 최신화

## When to open this

Open it when a design conversation uses words loosely ("account", "order", "cancel"), when a choice is about to be made that later readers will question, when naming a new module or concept, or when documentation near the code you changed may now be wrong.

## Building the language while you design

Do this actively, during the conversation or the design, not as a write-up at the end.

1. **Challenge terms against the glossary.** When someone uses a word differently from the glossary, say so at once. "The glossary defines cancellation as the whole order; you seem to mean one line item. Which is it?"
2. **Sharpen fuzzy words.** Propose one precise term for an overloaded one. "By account, do you mean the customer who pays or the user who logs in? Those are different things."
3. **Use concrete scenarios.** Invent cases that probe the edges between concepts. "A customer orders three items, one ships, then they cancel. What is cancelled, and what is invoiced?"
4. **Check the code.** When someone states how something works, look at whether the code agrees, and raise any contradiction. "The code cancels whole orders, but partial cancellation was just described. Which is right?"
5. **Write the term down when it settles,** right then, not in a batch later.

In a headless run, pick the term the code already uses most consistently, record it, and list the competing words under "avoid" with a note in the report.

## The glossary

A glossary holds the project's own terms and nothing else. No implementation details, no decisions, no scratch notes, no general programming concepts (timeouts, error types, retries) even if the project uses them everywhere. Before adding a word, ask whether it is specific to this domain.

```md
# Ordering

Receives customer orders and tracks them until they ship.

## Language

**Order**:
A request from a **Customer** to buy one or more items, with one delivery address.
_Avoid_: purchase, transaction

**Invoice**:
A request for payment for an **Order**, sent to its **Customer** after delivery.
_Avoid_: bill, payment request

**Customer**:
A person or organization that places an **Order**.
_Avoid_: client, buyer, account
```

Rules:

- **Be opinionated.** When several words mean one thing, choose one and list the rest under avoid.
- **One or two sentences per term.** Say what it is, not what it does.
- **Bold other glossary terms** inside definitions and let the sentence say how they relate.
- **Group under subheadings** once natural clusters appear.

### One context or several

Most repos have one bounded context and one `GLOSSARY.md` at the root. When different parts of the system use the same word for different things (an "account" in billing is not an "account" in identity), give each context its own glossary and add a map at the root:

```md
# Glossary map

## Contexts
- Ordering, src/ordering/GLOSSARY.md: receives and tracks orders
- Billing, src/billing/GLOSSARY.md: invoices and payments
- Fulfillment, src/fulfillment/GLOSSARY.md: picking and shipping

## Relationships
- Ordering to Fulfillment: Ordering emits `OrderPlaced`; Fulfillment starts picking
- Fulfillment to Billing: Fulfillment emits `ShipmentDispatched`; Billing invoices
- Ordering and Billing share the `CustomerId` and `Money` types
```

If a map exists, read it to find the right context; if only a root glossary exists, there is one context. Create these files lazily, when the first term is settled, not up front. Use the same names in code, in module names and in reports, so "the order intake module" means the same thing everywhere.

## Decision records

A decision record (often called an ADR) captures that a decision was made and why. The code remains the source of truth for what the system does; the record adds the reasons a reader cannot see in the code.

### When to write one

Write one only when all three hold:

1. **Hard to reverse.** Changing your mind later costs real time.
2. **Surprising without context.** A future reader would ask "why on earth is it like this?"
3. **A real trade-off.** There were genuine alternatives and you chose one for specific reasons.

If a decision is easy to reverse, skip it. If nobody would wonder, skip it. If there was no real alternative, there is nothing to record.

Typical decisions that pass the bar:

- the architectural shape ("monorepo", "event-sourced write model, read model projected into Postgres")
- how contexts integrate ("billing hears about orders through events, not synchronous calls")
- technology choices with lock-in: database, message bus, auth provider, hosting. Not every library, only the ones that would take months to swap.
- ownership and scope boundaries ("customer data lives in the customer context; others hold only the id"); the explicit no's matter as much as the yes's
- deliberate departures from the obvious path ("hand-written SQL instead of an ORM, because..."), which stop the next engineer from "fixing" them
- constraints invisible in the code ("no cloud provider X, for compliance"; "responses under 200 ms because of the partner contract")
- rejected alternatives whose rejection is not obvious, so they are not proposed again in six months

Other useful triggers: the decision affects more than one team, you keep explaining it, or people disagree about it.

### Match the house convention first

Before writing one, look for existing records, project instructions and tooling (an `.adr-dir` file, an `adr-tools` setup, a MADR layout). Match their directory, file extension, numbering scheme (`0004-title.md` or `ADR-004-Title.rst`), and section headings. Continue the existing sequence; never restart at 001 or introduce a second scheme. If the evidence conflicts, raise it instead of picking silently. Only with no convention at all use a default: `docs/adr/0001-short-slug.md`, numbered by taking the highest existing number plus one, with the folder created when the first record is needed.

### Formats, from smallest to fullest

**Minimal.** Often enough.

```md
# Event-sourced orders

Orders change state in many small steps and support needs the full history of
each one. We store order events and project the current state into Postgres,
accepting more complex reads in exchange for a complete audit trail.
```

Add "Considered options" only when the rejected options are worth remembering, and "Consequences" only when the downstream effects are not obvious.

**Standard.**

```md
# ADR-0007: Use PostgreSQL as the primary database

Status: Accepted (Proposed | Accepted | Superseded by ADR-XXXX | Deprecated)
Date: 2025-01-15

## Context
Relational data (users, tasks, teams), transactions on task state changes,
full-text search on task text, a small team with little ops capacity.

## Decision
PostgreSQL with a managed host.

## Alternatives considered
- Document database: data is relational; joins would move into code. Rejected.
- Embedded database: weak concurrent writes for a multi-user web app. Rejected.

## Consequences
Full-text search without a separate search service. The team needs Postgres
skills (common, low risk).
```

**With an options table,** for choices with several dimensions:

```md
### Option A: managed queue service
| Dimension | Assessment |
|---|---|
| Complexity | Low |
| Cost | pay per use, low at our volume |
| Scale | well beyond our peak |
| Team familiarity | medium |
Pros: ... Cons: ...

## Trade-off analysis
## Consequences (easier, harder, to revisit)
## Action items
```

For big choices, also give each option a rough total cost of ownership and include doing nothing or buying as an option (see [choosing-the-approach](choosing-the-approach.md)). Note who must sign off and when to review the decision.

### Writing good records

- Keep them short; a page or two at most.
- Be specific, with a concrete example.
- Focus on why, not what.
- Include the options you rejected, even weak ones, with the reason.
- Be honest about the costs of the chosen option.
- Commit them in the repository next to the code, not in a chat thread or a wiki nobody finds, and link them from the code they explain.

### When a decision changes

Sources disagree here. One keeps old records and marks them "Superseded by ADR-XXXX", so the history of reasoning stays readable in one place. Another writes the new record, lists the old approach in its considered options ("we did this and dropped it because..."), and deletes the old record, relying on version control. Default to keeping the old record and marking it superseded, because a reader browsing the folder sees the history without digging through git. Follow the repo's convention when it has one.

### Decision traps

Choosing by committee until nobody is happy, analysis that never ends, picking technology for a résumé or for novelty, rejecting outside solutions by reflex, lock-in without an exit, solving problems you do not have, and not writing down why.

## Documentation inside the code

### Comment the why

```ts
// Fixed window that opens on the first request after the previous one expires,
// not on a clock. Known gap: a client can spend the full limit just before a
// reset and again just after, so up to twice the limit in a short burst.
if (now - windowStart > WINDOW_MS) { count = 0; windowStart = now; }
```

Do not restate the code (`// increment counter`). Do not leave `TODO: add error handling`; add it or file it. Do not leave commented-out code; version control has it. Comments about why stay true much longer than comments about what.

### Record known gotchas where they bite

```ts
/**
 * Call before the first render. Calling it after hydration causes a flash of
 * unstyled content because the theme is not available during server rendering.
 * See ADR-0003.
 */
export function initializeTheme(theme: Theme): void { /* ... */ }
```

Gotchas written next to the code are what stop the next person or agent from walking into the same trap. Project-wide conventions belong in the repo's agent instruction file or contributing guide, decision reasons in records, and current requirements in the spec.

### Public interfaces

Document parameters, return values, thrown errors and an example on each public function, in the language's doc-comment format, or in an OpenAPI document for HTTP APIs. Commit the docs with the code that changes them. Contract design itself is in [interfaces-and-contracts](interfaces-and-contracts.md).

## Keeping docs true

A doc that was right when written still sounds right after the code moves on. When a doc might be stale, decide from history, not from how confident it sounds. Compare the last commit that touched the code with the last commit that touched the doc:

```bash
# usage: drift.sh <code-path> <doc-path>
code=$(git log -1 --format=%H -- "$1")
doc=$(git log -1 --format=%H -- "$2")
shallow=$(git rev-parse --git-path shallow)
if [ -z "$code" ] || [ -z "$doc" ]; then echo "unknown: no commit touches one of the paths"
elif [ -f "$shallow" ] && grep -qx -e "$code" -e "$doc" "$shallow"; then echo "unknown: shallow clone boundary"
elif [ "$code" = "$doc" ]; then echo "current: changed in the same commit"
elif git merge-base --is-ancestor "$doc" "$code"; then echo "stale: code changed after the doc"
elif git merge-base --is-ancestor "$code" "$doc"; then echo "current: doc changed after the code"
else echo "unknown: unordered history"; fi
```

Run here with Git 2.55 in a scratch repo: it reported stale after a code commit, current after a doc commit, unknown for a path with no commits, and unknown in a depth-1 clone. Divergent branches, rebases and shallow clones can make the order unknowable; say "unknown", never "current". A newer commit on the doc only shows it was touched later, not that it was reviewed against the code, so read it before trusting it.

When you correct a doc that has a change log, append a dated entry saying why. Never rewrite or squash earlier entries; git keeps old text, but the log is the only place the reasons live. Changelog structure and prose editing belong to `document` and `plain-writing`.

## Related

- [module-design](module-design.md) for naming seams, where glossary terms name modules.
- [choosing-the-approach](choosing-the-approach.md) for technology choices that need a decision record.
- [decision-tree-grilling](../brainstorm/decision-tree-grilling.md) for sharpening terms, the questioning that settles them.
- [design-note](../brainstorm/design-note.md) for design notes, the document that comes before a decision record.
- [document](../document.md) for documentation, structure and changelogs.
- [plain-writing](../plain-writing.md) for prose review, clear wording without losing caveats.
