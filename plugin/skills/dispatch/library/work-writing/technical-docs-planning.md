# Planning technical documentation with the four doc types

How to plan docs for a feature, a module or a whole project by researching the code first, splitting the material into tutorials, how-to guides, reference and explanation, and deciding where each page lives.

Keywords: technical documentation, write docs, generate documentation, document this feature, docs plan, diataxis, tutorial, how-to guide, reference, explanation, four doc types, docs coverage, docs gap, docs site, docs folder, docusaurus, mkdocs, 기술 문서, 기술 문서 작성, 문서화, 개발 문서, 문서 계획, 튜토리얼, 사용 가이드, 레퍼런스 문서, 설명 문서, 문서 누락

## When to open this

- Someone asks to write docs for a feature, a module, a command, an API or a whole project.
- An audit found documentation gaps and someone has to fill them.
- A project has a pile of docs and nobody can say what is missing.
- You must decide whether docs belong in the README, in a `docs/` folder or on a hosted site.

Writing each page once the plan exists is in [technical-docs-templates.md](technical-docs-templates.md). Other parts of the job live elsewhere. Updating existing docs after a change ships is the release audit in [../ship-it/documentation-release.md](../ship-it/documentation-release.md). Decision records and code comments are in [../ship-it/documentation-and-adrs.md](../ship-it/documentation-and-adrs.md). The target shape of a full library docs site is in [../plain-writing/docs-site-structure.md](../plain-writing/docs-site-structure.md). Help center articles for customers are in [knowledge-base-articles.md](knowledge-base-articles.md).

## The four doc types

The Diataxis framework sorts documentation by what the reader is trying to do at that moment. Two questions decide the type. Is the reader acting or trying to understand? Are they learning or working?

| Type | Reader's state | The question they bring | What the page does with the code |
|---|---|---|---|
| Tutorial | Learning by doing, new to the thing | "Walk me through this the first time" | Teaches it with a guided path that is sure to work |
| How-to guide | Working, knows the basics | "How do I get this task done?" | Uses it to reach one goal |
| Reference | Working, needs a fact | "What exactly is the signature, the default, the limit?" | Describes it completely and neutrally |
| Explanation | Studying, wants to understand | "Why does it work this way?" | Discusses it, its design and its trade-offs |

The same person reads a project in all four modes at different times. One paragraph cannot serve all four. A tutorial needs hand-holding that slows a reference reader down. Reference needs completeness that buries a tutorial reader. So each page gets one type and stays in it. A tutorial has no configuration section. A reference page has no "what you will build" opening.

### Why the split earns its cost

Docs rot quietly. Broken code fails a build and a failed test turns CI red, but a stale README still renders and the only signal is a confused user weeks later, or one who leaves without saying anything.

People also write the kind of doc that matches their current mood. In build mode they write reference. Before a launch they write tutorials. In maintenance they write troubleshooting how-tos. Almost nobody sits down to write the explanation of why the architecture is the way it is, so explanation goes missing first.

A shared vocabulary fixes both problems. With four named types you can ask a precise question about any feature. Is there a tutorial, a how-to for the common task, reference for the interface, and an explanation for the design choice that is not obvious? That question can be audited. "Is there a README?" cannot.

### What it costs, and what fails instead

- Readers meet unfamiliar labels. Put a plain description next to each type tag in the docs index, and the labels explain themselves after one look.
- Four files instead of one. Cross-linking between them is mechanical, and the gain in auditability is large.
- It is not the only good framework. Other cuts exist, such as treating every page as a possible first page, or following a large company's developer docs style guide. Diataxis is the most widely recognized, so readers are most likely to know it already. If the project already follows another framework, keep it.

Approaches that usually fail.

- Everything in the README. Tutorials pile up until the README runs to hundreds of lines and nobody reads past the first screen. Split the long parts into their own files and link them from the README.
- A home-grown taxonomy. Every team invents its own words and no audit carries across projects.
- Generated reference only, from doc comments with tools like JSDoc, TypeDoc or Sphinx autodoc. Necessary but not enough. Without explanation newcomers cannot get in, and without tutorials nobody learns the API.
- No framework and a gut check. Users walk away instead of filing issues, so nobody hears about the gap.

## Step 1. Set the scope

- A named target (a feature, module, file, command or skill). The scope is that target and what a reader needs to use it.
- A whole project. The scope is every piece of public surface.
- A gap list from an audit. The scope is exactly the entities and types the audit flagged.

Public surface means what users can touch. Commands and flags, exported functions and classes, config options and environment variables, API endpoints, events, file formats, and user-facing features.

## Step 2. Decide where the docs go

Three placements.

1. Inline, in files that already exist (README, architecture doc, contributing guide).
2. Standalone files, usually in `docs/`.
3. Both. A short summary and link in the existing entry files, with the depth in standalone files.

Default to both. The summary makes the docs findable and the standalone files give them room. In a live session, offer the three and recommend both. With nobody to ask, use both and state that choice in the report.

Then match the format the project already uses.

- If `docs/` exists, copy its naming, front matter, heading style and folder layout.
- If a docs framework is configured (Docusaurus, MkDocs, VitePress, Nextra, Starlight, Sphinx and the like), write in its format and add each page to its sidebar or nav config.
- Otherwise write plain Markdown in `docs/`. One simple naming scheme puts the type first, such as `tutorial-first-widget.md`, `howto-custom-widgets.md`, `reference-widget-api.md` and `explanation-scheduler.md`. Follow any existing scheme instead.

## Step 3. Research the whole before writing any part

The quality of the docs is capped by how well you understand the code, so this step carries the most weight. Survey the whole site before drawing a single room. Skipping it produces docs that describe half a feature and signatures that do not exist.

1. Map the project structure, leaving out dependencies and build output.

   ```bash
   find . -type f -not -path "./.git/*" -not -path "./node_modules/*" -not -path "./dist/*" -not -path "./build/*" -not -path "./.next/*" | head -200
   ```

   `git ls-files` gives the tracked files only, which is often cleaner.

2. Read the entry points. README, architecture and contributing docs, agent instruction files such as `CLAUDE.md` or `AGENTS.md`, the package manifest (`package.json`, `pyproject.toml`, `Cargo.toml`, `go.mod`), the main entry files, and config files with their examples.
3. For each target, read the implementation end to end, not only the signatures. Read its tests, which show intended behavior, edge cases and real usage. Read the modules it depends on and the ones that depend on it. Read comments that carry intent, such as ones tagged `NOTE`, `DESIGN` or `WHY`. Read the commit history of the main files for the reasons behind odd choices.
4. Build a concept map in your working notes before writing a line of docs.

   ```text
   Target:            [feature or module name]
   Purpose:           [one sentence, the problem it solves]
   Key concepts:      [the 3 to 5 ideas a reader must hold]
   Public surface:    [commands, functions, options, endpoints]
   Depends on:        [what it needs from other modules]
   Used by:           [what relies on it]
   Edge cases:        [from the tests and the code]
   Design decisions:  [non-obvious choices and their reasons]
   ```

5. Report the depth of the research in one line, such as "Read 47 files, found 12 public surface items, 8 concepts and 4 design decisions." Those numbers show the docs came from the code, not from file names.

## Step 4. Decide which types each entity needs

Not every entity needs all four. Use this table as the starting point.

| Entity | Tutorial | How-to | Reference | Explanation |
|---|---|---|---|---|
| New feature a user interacts with | yes | yes | yes | maybe |
| Command or flag | maybe | yes | yes | no |
| Internal module or architecture | no | no | yes | yes |
| Config option | no | yes | yes | no |
| Design pattern or philosophy | no | no | no | yes |
| API endpoint | maybe | yes | yes | no |
| Multi-step workflow | yes | yes | no | maybe |

Write the plan down before drafting, including whether each page is new or a section inside an existing file.

```text
Documentation plan
  entity            tutorial   how-to   reference   explanation
  Widget system     new        new      new         new
  --verbose flag    none       new      inline      none
  Scheduler         none       none     new         new
```

If the plan has more than five documents, confirm it in a live session before writing. Headless, write the plan into the report and proceed only within the scope you were given. Never widen the scope past what the requester named.

## Step 5. Write in dependency order

1. Reference first. It is factual, complete and taken straight from the code, and it fixes the vocabulary every other page uses.
2. Explanation next. It justifies the design using the terms the reference set.
3. How-to guides build on both.
4. Tutorials last. They are the hardest to write well and the most valuable.

The page templates and rules for each type are in [technical-docs-templates.md](technical-docs-templates.md).

## Scoring the coverage of existing docs

The same four types make a coverage map. List each entity of public surface, then record where each type of doc exists for it.

```text
Coverage map
  entity          reference        how-to      tutorial   explanation
  /new-command    yes (AGENTS.md)  no          no         no
  --new-flag      yes (README)     yes (README) no        no
  FooProcessor    no               no          no         no
```

- No coverage at all is a critical gap.
- Reference only is the most common gap. Flag it too.
- Report each gap with the type that would fill it, such as "FooProcessor, zero coverage, needs reference and explanation."

The loop that closes gaps before a merge runs in three passes. Audit the branch with the release audit in [../ship-it/documentation-release.md](../ship-it/documentation-release.md), write the missing pages with this file and the templates, then audit again until no critical gap remains or each one left is a deliberate deferral recorded in the PR. The entity table above is a guide. If the reader's needs clearly call for a different mix, write that and say why.

An empty public surface list does not mean the docs are current. A change can still break setup steps, test instructions, architecture text or workflows without adding any new surface, so check those too.

## Should the docs become a hosted site?

Usually not at first. Keep Markdown in the repo and fix discoverability with a docs index, a `docs/README.md` that lists every page with its type and a one-line plain description, linked from the main README. A test in CI can fail the build when a page in `docs/` is missing from the index.

A hosted static site (Starlight, VitePress, MkDocs, Docusaurus and similar) does buy real things.

- Full-text search for visitors who are not signed in to the code host.
- A persistent sidebar grouped by reader and doc type.
- Better mobile reading and previous and next links through long pages.

It also costs real things.

- Two audiences read the files. People browse them on the code host, and coding agents read the raw Markdown from a local checkout. Site generators push front matter, MDX components and framework directives that make raw files harder to read for both.
- Two URL schemes. Error messages, templates and PRs already point at repo paths. A site either keeps two schemes in sync or drifts from the paths tools print.
- A new build, hosting, domain and credentials surface, and one more CI job that can block docs changes.
- A wrapper before content. A site does not write the missing tutorials. It makes their absence more visible.

Moving existing files is expensive too. Before moving any doc, count what links to it, for example `git grep -l -F 'docs/troubleshooting.md'`, and remember the external links you cannot see.

Build a site only when a measured problem calls for it. New users keep reporting they cannot find or search the docs even with the index linked from the README. Tutorials and multi-step guides have grown enough that ordered navigation and versioned docs (stable versus main) would help onboarding. Or the project is launching a public web presence where docs, install steps and release notes belong under one domain. When you do build one, render the raw Markdown as it is, derive the navigation from the index, and keep every existing path working.

## Headless defaults

| Question | Default |
|---|---|
| Inline, standalone or both | Both. A summary and link in the entry files, depth in `docs/` |
| Format | The project's existing docs conventions, else plain Markdown in `docs/` |
| Plan larger than five docs | Write it into the report and stay inside the requested scope |
| Which types per entity | The entity table, adjusted for the reader, with the reason stated |
| Hosted site | No. Add or update a docs index instead |

State every default you used in the report.

## Common mistakes

- Writing before reading the tests and the full implementation.
- One page that tries to teach, instruct, list and justify at once.
- Reference only, with nothing that explains or teaches.
- Docs nobody can reach from the README or the sidebar.
- Moving docs into new folders and breaking every inbound link.
- Building a site to solve a problem that a docs index would solve.
- Stopping at "minimal docs" when the public surface is larger. Generating thorough docs is cheap now. Cover the whole surface the scope names.

## Related

- [technical-docs-templates.md](technical-docs-templates.md) (tutorial, reference): page templates, rules and quality gates for each type.
- [readme-writing.md](readme-writing.md) (readme): writing or polishing the front page of a repo.
- [onboarding-and-architecture-docs.md](onboarding-and-architecture-docs.md) (onboarding guide): docs for new contributors and architecture overviews.
- [../ship-it/documentation-release.md](../ship-it/documentation-release.md) (docs coverage, diataxis): auditing docs against a branch before merge.
- [../ship-it/documentation-and-adrs.md](../ship-it/documentation-and-adrs.md) (documentation): decision records, code comments and the staleness check.
- [../plain-writing/docs-site-structure.md](../plain-writing/docs-site-structure.md) (docs site): the target shape of a full library docs site and its CI checks.
- [../plain-writing/docs-style-review.md](../plain-writing/docs-style-review.md) (tutorial, reference): line-level style and tone by page type.
