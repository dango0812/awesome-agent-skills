# Onboarding guides, architecture docs and code tours

How to write the onboarding guide, the architecture overview and the guided code tours that bring a new person into an unfamiliar codebase, and which living docs must change when the code does.

Keywords: onboarding guide, codebase onboarding, new developer, new joiner, developer setup, local setup, architecture doc, architecture overview, system overview, tech stack, key files, code tour, codetour, code walkthrough, living documentation, contributing guide, 온보딩 문서, 신규 입사자 가이드, 개발 환경 설정, 아키텍처 문서, 시스템 구조 설명, 코드 투어, 코드 워크스루, 기여 가이드

## When to open this

- Someone new (an engineer, a tech lead, a contractor) joins and needs to get productive.
- Someone asks how a project is structured or where to start reading.
- Project docs went stale after a large refactor and must be rebuilt.
- Someone asks for a guided walkthrough of the code for onboarding, a PR review or an incident.

The front-page README is in [readme-writing.md](readme-writing.md). Tutorials, how-to guides and reference are planned in [technical-docs-planning.md](technical-docs-planning.md). Decision records are in [../ship-it/documentation-and-adrs.md](../ship-it/documentation-and-adrs.md). Testing the setup path as a newcomer is the devex review in [../code-review/devex-review.md](../code-review/devex-review.md).

## Gather the facts first

Do not write an onboarding doc from memory or from the folder names. Read the repo.

1. List the top-level structure one or two levels deep, the languages in use, the config files and the rough file counts. `git ls-files` plus a count by extension is enough.
2. Read the README, any contributing and architecture docs, agent instruction files, the package manifests, the CI config, `.env.example` or its equivalent, and the main entry points.
3. Find the commands that matter (install, run, test, lint, migrate, seed) in the manifest scripts, the Makefile or the task runner.
4. Run the setup yourself in a clean environment when you can. Record how long it took and every step that failed.

Every path, command and version in the doc must come from this reading, not from a guess.

## The onboarding guide

Use this shape when the project has none. Fill only the sections the project needs, and link to existing docs instead of copying them.

~~~markdown
# [Project name] onboarding

One sentence on what this does and who uses it.

## What is this?

Two or three sentences. The problem it solves, who uses it, its current state.
Live, staging and docs URLs, if any.

## Setup (target under 10 minutes)

| Tool | Version | Install |
|---|---|---|
| Node.js | 20 or later | https://nodejs.org |
| Docker | 24 or later | https://docs.docker.com/get-docker/ |

```bash
git clone https://github.com/org/repo
cd repo
npm install
docker compose up -d
cp .env.example .env
npm run db:migrate
npm run dev
npm test
```

Check that it works:
- [ ] The app loads on localhost
- [ ] The health endpoint returns ok
- [ ] The tests pass

## Architecture

A small diagram of the main parts and how requests flow between them.

| Layer | Technology | Why we chose it |
|---|---|---|
| Frontend | Next.js | server rendering and routing |
| Database | PostgreSQL | relational data, transactions |

## Key files

| Path | What lives there |
|---|---|
| `app/` | pages and route handlers |
| `src/db/` | schema and migrations |
| `tests/` | test suites and helpers |
| `.env.example` | every required variable |

## Common tasks

Step by step, with commands, for the jobs a newcomer will do in week one,
such as adding an endpoint, running a migration or adding a background job.

## Debugging

Common errors and their fixes (missing environment variable, database not
reachable, expired auth token). Where the logs are in each environment.
Useful queries or commands for looking at state.

## Contributing

Branch naming, what a PR needs (CI green, tests updated, the why written
down, a self-review), and the commit message convention.

## Who to ask

| Topic | Person or channel |
|---|---|

## Notes by role

Junior developers, senior engineers and contractors each get a short
paragraph on where to start (see below).
~~~

### Tailor the depth to the reader

| Reader | Give them | Leave out or link |
|---|---|---|
| Junior developer | Setup, guardrails, which modules to read first, tests as working examples | Scaling and operations detail |
| Senior engineer | Architecture, decision records, operational concerns, performance and security assumptions to check early | Step-by-step basics they already know |
| Contractor | The scope they own, the integration boundaries, the wrappers to use for outside services, what not to touch | Architecture deep dives |

When one doc must serve several readers, write a shared opening and then labeled sections per role. When the gap is large, write separate docs.

### Rules for onboarding docs

- Setup instructions are commands someone can run, with a time target. Under ten minutes where possible.
- Put a check the reader can see after each setup phase, not only at the end.
- Document the why behind key architectural choices, or link the decision records.
- Include troubleshooting. A newcomer stuck on a missing variable with no hint loses an afternoon.
- Update the doc in the same PR as any change to setup, commands or structure.
- Treat it as a living operational asset, not a one-time deliverable.

Common pitfalls. Writing setup steps without running them in a clean environment. Mixing architecture deep dives into a contractor's doc. Leaving out troubleshooting and the checks. Letting the doc drift from the repo.

## The architecture overview

An architecture doc lets a reader build a correct mental model before reading code.

1. Context and goals. What the system is for, its main users, and the constraints that shaped it (scale, budget, team, regulation).
2. High-level design. One diagram of the main components and the paths between them. A plain-text or Mermaid diagram can be searched and diffs cleanly.
3. Key decisions and trade-offs. What was chosen, over what, and what it cost. Link the decision record for each.
4. Data flow and integration points. How a typical request or job moves through the system, where data is stored, and every outside service it calls.
5. Where to go next. Links to the reference for each component and the onboarding guide.

Keep it at the level of components and their contracts. Implementation detail goes stale fastest. When code renames, splits or removes a component, the names in the diagram drift. The release audit in [../ship-it/documentation-release.md](../ship-it/documentation-release.md) checks for that drift.

## Code tours

A code tour is a guided walkthrough with each step anchored to a real file and line. It is a story told to one kind of reader about what matters, why, and what to do next. The CodeTour extension for VS Code plays tours stored as JSON in a `.tours/` folder. Without the extension, the same narrative works as a Markdown page whose steps link to `path:line`.

Only write tour files. Never change source code to make a tour fit.

### Steps to build one

1. Explore before asking. List the root, read the README and config, find the languages, frameworks and entry points, and map the folders one or two levels deep. If the repo has fewer than five source files, write a quick tour whatever the reader.
2. Infer the reader and depth from the request.

| Request sounds like | Reader | Depth |
|---|---|---|
| "tour for this PR" | PR reviewer | standard |
| "why did X break", root cause | incident investigator | standard |
| "onboarding", "new joiner" | new joiner | standard |
| "quick tour", "vibe check" | quick explorer | quick |
| "architecture" | architect | deep |
| "security", "auth review" | security reviewer | standard |
| no qualifier | new joiner | standard |

3. Read every file you will point to. Every path and line number must be checked by reading the file. A tour pointing to the wrong line is worse than no tour.
4. Write the tour to `.tours/<reader>-<focus>.tour`.

```json
{
  "$schema": "https://aka.ms/codetour-schema",
  "title": "Auth flow for new joiners",
  "description": "Who this is for and what they will understand after.",
  "ref": "main",
  "steps": [
    { "directory": "src/auth", "title": "Where auth lives", "description": "..." },
    { "file": "src/auth/session.ts", "line": 42, "title": "Session check", "description": "..." }
  ]
}
```

Step kinds. A file with a line is the workhorse. A directory step orients the reader to a module. A selection highlights a block. A pattern step matches a regular expression instead of a line number, for files that change often. A URI step links to a PR, issue or doc. Content-only steps (title and text, no anchor) are for the opening or closing only, two at most. The field names follow the CodeTour schema at the `$schema` URL. They were not checked against the extension here, so confirm them there before relying on less common fields.

| Depth | Steps | Use for |
|---|---|---|
| Quick | 5 to 8 | A fast first look |
| Standard | 9 to 13 | Most readers |
| Deep | 14 to 18 | Architecture, root cause analysis |

### Writing each step

Each description covers four things.

- Situation. What the reader is looking at.
- Mechanism. How this code works.
- Implication. Why it matters for this reader.
- Gotcha. What a smart person would get wrong here.

The arc of a tour.

1. Orientation, anchored to a file or directory. Never a content-only first step.
2. A high-level map, one to three directory steps showing the major modules.
3. The core path, file and line steps. The heart of the tour.
4. Closing. What the reader can now do, and what to read next.

### Readers and what their tour must cover

| Reader | Goal | Must cover |
|---|---|---|
| Quick explorer | The feel of the code, fast | Entry point and main modules, eight steps at most |
| New joiner | A structured ramp-up | Folders, setup, business context |
| Bug fixer | The root cause, fast | Trigger, fault points, tests |
| Incident investigator | Why it failed | The chain of cause, logs and metrics anchors |
| Feature explainer | End to end | Interface, API, backend, storage |
| PR reviewer | Review correctly | The story of the change, invariants, risky areas |
| Architect | Shape and rationale | Boundaries, trade-offs, extension points |
| Security reviewer | Trust boundaries | Auth flow, validation, secret handling |
| Refactorer | Safe restructuring | Seams, hidden dependencies, extraction order |
| Outside contributor | Contribute safely | Safe areas, conventions, traps |

### Checks before handing it over

- [ ] Every `file` path is relative to the repo root, with no leading `/` or `./`.
- [ ] Every file exists and every line was confirmed by reading it.
- [ ] Step 1 is anchored to a file or directory.
- [ ] Two content-only steps at most.
- [ ] If `nextTour` is set, it matches another tour's title exactly.

Anti-patterns. A file listing ("this file contains the models") instead of a story where each step builds on the last. Generic descriptions instead of the pattern unique to this codebase. Guessed line numbers. Too many steps for a quick tour. Steps for files that do not exist. A closing that recaps instead of saying what the reader can now do.

## Living docs and when each must change

| File | Change it when | Read by |
|---|---|---|
| README | A major feature lands, install or setup changes, a capability is added or removed | Everyone |
| Agent instruction file (`CLAUDE.md`, `AGENTS.md`) | Folder structure, architecture, conventions or commands change | Coding agents and developers |
| Changelog | Every release | Users and upgraders |
| Onboarding guide | Setup, tools, versions or the main workflow change | New contributors |
| Architecture overview | A component is added, split, renamed or removed | Engineers and reviewers |

Update docs in the same PR as the code. Remove outdated information promptly. A doc that is wrong is worse than one that is missing. To tell whether a doc is stale, use the version control check in [../ship-it/documentation-and-adrs.md](../ship-it/documentation-and-adrs.md).

## Related

- [readme-writing.md](readme-writing.md) (getting started, quick start): the front page that links to the onboarding guide.
- [technical-docs-planning.md](technical-docs-planning.md) (technical documentation): planning tutorials, how-tos, reference and explanation.
- [runbooks-and-sops.md](runbooks-and-sops.md) (procedure docs): step-by-step operational docs for repeatable tasks.
- [../ship-it/documentation-and-adrs.md](../ship-it/documentation-and-adrs.md) (architecture decision record): decision records and the staleness check.
- [../code-review/devex-review.md](../code-review/devex-review.md) (onboarding): auditing the getting-started path as a newcomer.
- [../research/evidence-review-and-code-exploration.md](../research/evidence-review-and-code-exploration.md) (codebase exploration): exploring an unfamiliar codebase to answer a question.
