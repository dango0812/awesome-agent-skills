# Documentation and ADRs

How to record why a decision was made, write the docs and comments a project needs, and tell when a doc has drifted from the code.

Keywords: documentation, adr, architecture decision record, decision log, readme, code comments, api docs, jsdoc, openapi, docs drift, stale docs, changelog, claude.md, agents.md, 문서화, 기술 문서, 의사결정 기록, 아키텍처 결정, 리드미, 주석, 문서 최신화

## When to open this

- A significant technical decision is being made or was just made.
- A public API, a command, a config key or user-facing behavior changes.
- A README is missing, wrong, or does not say how to run the project.
- You suspect a doc no longer matches the code.
- You keep explaining the same thing to people or agents.

Updating every doc after a change ships is a separate pass, in [documentation-release.md](documentation-release.md). Prose quality in general is the `plain-writing` card. Long formal documents are the `document` card.

Do not document the obvious, do not write comments that restate the code, and do not write docs for a throwaway prototype.

## Document the why

Code shows what was built. Docs earn their keep by saying why it was built this way, under which constraints, and what else was considered. That context is what future people and agents lack. An agent that cannot find why a decision was made will often make it again, differently.

## Architecture decision records

An ADR is a short file that captures one significant decision and its reasoning. It is the highest-value documentation most projects can write.

### When to write one

- Choosing a framework, a library or a major dependency.
- Designing a data model or a database schema.
- Choosing an authentication approach.
- Choosing an API style, such as REST, GraphQL or RPC.
- Choosing build tools, hosting or infrastructure.
- Any decision that would be expensive to reverse.

### Follow the project's convention first

Before writing one, look for an existing convention. Existing ADR files, the project instructions, and ADR tooling or config (for example an `.adr-dir` file from adr-tools, or a MADR layout). A convention you find beats the defaults below.

- Location and format. Match the folder, the file extension and the markup, such as `docs/adr/*.md` or `Documentation/Decisions/*.rst`.
- Numbering and names. Continue the existing sequence and filename pattern, such as `0004-title.md` or `ADR-004-Title.rst`. Never restart at 001 or add a second scheme.
- Headings. Reuse the project's heading set.

If the evidence conflicts, say so instead of quietly adding a third scheme. Only when no convention exists, use the default. Store ADRs in `docs/decisions/` with sequential numbers.

### Template

```markdown
# ADR-001: Use PostgreSQL for the primary database

## Status
Proposed | Accepted | Superseded by ADR-007 | Deprecated

## Date
2025-01-15

## Context
We need a primary database for the task app. Requirements:
- Relational data (users, tasks, teams and their links)
- Transactions for task state changes
- Full-text search on task content
- Managed hosting, since the team has little operations capacity

## Decision
Use PostgreSQL with Prisma.

## Alternatives considered
### MongoDB
- For. Flexible schema, quick start.
- Against. Our data is relational, so we would manage links by hand.
- Rejected. Relational data in a document store leads to complex joins or duplication.
### SQLite
- For. No setup, embedded, fast reads.
- Against. Limited concurrent writes, no managed production hosting.
- Rejected. Not a fit for a multi-user web app in production.

## Consequences
- Type-safe access and migrations through Prisma.
- PostgreSQL full-text search instead of a separate search engine.
- The team needs PostgreSQL knowledge, a common skill.
```

### Lifecycle

Proposed, then accepted, then later superseded or deprecated.

- Never delete an old ADR. It holds the history.
- When a decision changes, write a new ADR that references the old one, and mark the old one superseded with a link forward.

## Comments in code

Comment the why, not the what.

```ts
// Restates the code. Delete it.
// Increment counter by 1
counter += 1;

// Explains intent that the code cannot show.
// The rate limit window opens on the first request after the previous one
// expires, not on a clock schedule. Known gap: a client can spend the full
// limit just before a reset and again just after, twice in a moment.
if (now - windowStart > WINDOW_SIZE_MS) {
  counter = 0;
  windowStart = now;
}
```

- Do not comment self-explanatory code.
- Do not leave a TODO for something you should just do now. Do it, or file it with an owner.
- Do not leave commented-out code. Delete it. Git keeps the history.
- Do write down known traps where they bite, and link the ADR that explains them.

```ts
/**
 * Call this before the first render. Called after hydration, it causes a
 * flash of unstyled content, because the theme context is not available
 * during server rendering. See ADR-003.
 */
export function initializeTheme(theme: Theme): void { /* ... */ }
```

Comments about why stay true. Comments about what go stale, which is why you only write the first kind.

## API documentation

For library functions in TypeScript, document next to the types.

```ts
/**
 * Creates a task.
 *
 * @param input - Task data. The title is required, the description optional.
 * @returns The created task with its server ID and timestamps.
 * @throws {ValidationError} If the title is empty or longer than 200 characters.
 * @throws {AuthenticationError} If the user is not signed in.
 *
 * @example
 * const task = await createTask({ title: 'Buy groceries' });
 */
export async function createTask(input: CreateTaskInput): Promise<Task> { /* ... */ }
```

For HTTP APIs, keep an OpenAPI description in the repo and update it in the same change as the code.

```yaml
paths:
  /api/tasks:
    post:
      summary: Create a task
      requestBody:
        required: true
        content:
          application/json:
            schema: { $ref: '#/components/schemas/CreateTaskInput' }
      responses:
        '201':
          description: Task created
          content:
            application/json:
              schema: { $ref: '#/components/schemas/Task' }
        '422':
          description: Validation error
```

Designing the API itself is [../code-review/api-design.md](../code-review/api-design.md).

## README

Every project needs one that a newcomer can follow without asking anyone.

```markdown
# Project name

One paragraph on what it does and for whom.

## Quick start
1. Clone the repo
2. Install dependencies: `npm install`
3. Set up the environment: `cp .env.example .env`
4. Start the dev server: `npm run dev`

## Commands
| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm test` | Run the tests |
| `npm run build` | Production build |
| `npm run lint` | Run the linter |

## Architecture
A short map of the main parts and how they connect. Links to the ADRs.

## Contributing
Coding standards, how to run checks, the PR process.
```

Test the quick start by following it in a clean checkout. A step that fails for a newcomer is a bug.

## Changelog

When the project keeps one, add user-facing entries under Added, Changed, Fixed, Deprecated, Removed or Security, newest first. The full method is in [release-versioning-changelog.md](release-versioning-changelog.md). When you correct a doc that has its own change log, add a dated entry saying why. Never rewrite or merge earlier entries. Git keeps the old text, but the log is the only record of the reasons.

## Docs for agents

Agents read docs more literally than people do, and more often.

- Instruction files such as `CLAUDE.md` or `AGENTS.md` hold the project's conventions, commands and traps. Keep them current, short and true.
- Specs stay updated so agents build the right thing.
- ADRs stop agents from re-deciding settled questions.
- Inline trap comments stop agents from walking into known problems.

## Reviewing the prose

After the facts are right, edit for the reader, without changing the decision or its limits.

1. Mark what must survive the edit. Names, numbers and units, commands, paths, links, conditions, trade-offs and stated uncertainty. Check each against the code and the decision. Flag what you cannot back up.
2. Replace stock openings, promotional adjectives and repeated summaries with the concrete facts the reader needs. Do not swap an unsupported claim for an invented example or a stronger promise. Keep needed technical repetition and the project's established terms.
3. Compare the edited text with the original and its sources. Restore any lost qualifier or caveat, check that commands and code examples still work as written, and name any open factual question rather than polishing over it.

## Is this doc stale?

Decide from version control, not from how confident the doc sounds. Compare the last commit that touched the code with the last commit that touched the doc.

```bash
code=$(git log -1 --format=%H -- src/rate-limiter.js)
doc=$(git log -1 --format=%H -- docs/rate-limiter.md)
shallow=$(git rev-parse --git-path shallow)
if [ -z "$code" ] || [ -z "$doc" ]; then echo "can't tell: no commit touches one of the paths"
elif [ -f "$shallow" ] && grep -qx -e "$code" -e "$doc" "$shallow"; then echo "can't tell: shallow boundary, older history not fetched"
elif [ "$code" = "$doc" ]; then echo "current: changed together"
elif git merge-base --is-ancestor "$doc" "$code"; then echo "stale: code changed after the doc"
elif git merge-base --is-ancestor "$code" "$doc"; then echo "current: doc changed after the code"
else echo "can't tell"; fi
```

Checked here with Git for Windows in Git Bash, including a `--depth 1` clone, which correctly answers can't tell.

- Unordered history means can't tell. Divergent branches, a rebase, or a pair cut apart by a shallow boundary. Say so and never report it as current.
- In a shallow clone, git treats the oldest fetched commit as a root, so every path last changed below the cut resolves to that same commit and would look changed together. That is why the check refuses when either commit sits on the shallow boundary. When both commits are newer than the boundary, the normal answer stands.
- CI checkouts are often shallow. Run `git fetch --unshallow` first when the answer matters.
- An empty result, from a renamed path, a typo or an untracked file, is no evidence either way.
- A doc that changed after the code is only probably current. Read it against the code before saying so.

## Common excuses

| Excuse | Reality |
|---|---|
| The code documents itself | Code shows what. It does not show why, or what was rejected. |
| We will write docs when the API settles | Writing the docs is the first test of the design, and helps it settle. |
| Nobody reads docs | Agents do. New teammates do. You do, three months from now. |
| ADRs are overhead | Ten minutes of ADR saves a two-hour debate six months later. |
| Comments go stale | Why comments stay true. What comments go stale, so write only the first kind. |
| I will tidy the change log while I am here | Git keeps the old text, the log keeps the reasons. Rewriting it destroys the reasons. |

## Red flags

- Architecture decisions with no written reason.
- Public APIs with no docs or types.
- A README that does not say how to run the project.
- Commented-out code, and TODOs that are weeks old.
- Docs that restate the code instead of explaining intent.
- A rewritten change log.
- A doc called current when the order of its commits and the code's could not be determined.

## Check

1. Every significant decision has an ADR in the project's format.
2. The README covers quick start, commands and an architecture overview, and the quick start works.
3. Public functions and endpoints document their inputs, outputs and errors.
4. Known traps are commented where they bite.
5. No commented-out code remains.
6. Instruction files for agents are current.
7. Prose edits kept every fact, trade-off and caveat.
8. Change logs were appended to, never rewritten.
9. Any doc whose freshness could not be determined is reported as can't tell.

## Related

- [documentation-release.md](documentation-release.md) shares "docs drift". The full docs pass after a change ships.
- [release-versioning-changelog.md](release-versioning-changelog.md) shares "changelog". Writing changelog entries and release notes.
- [../code-review/api-design.md](../code-review/api-design.md) shares "api docs". Designing the interface the docs describe.
- [../lean-code/domain-modeling.md](../lean-code/domain-modeling.md) shares "decision records". Glossaries and domain decisions.
- [../code-review/maintainability-and-simplification.md](../code-review/maintainability-and-simplification.md) shares "comments". Stale comments and dead code in review.
- [../code-review/devex-review.md](../code-review/devex-review.md) shares "readme". Auditing docs and onboarding as a newcomer.
