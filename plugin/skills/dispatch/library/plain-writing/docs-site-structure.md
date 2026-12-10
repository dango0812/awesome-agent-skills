# Documentation site structure

The target shape for a library or product docs site, where each fact lives in one place and stays true to the code, and how to audit a site against it.

Keywords: documentation, docs site, developer docs, quick start, getting started, tutorial, how-to guide, reference, api reference, explanation, conceptual docs, learning order, cross-links, broken links, redirects, docs as code, docs ci, single source of truth, 문서화, 개발 문서, 기술 문서, 빠른 시작, 튜토리얼, 가이드, api 레퍼런스, 문서 구조, 링크 검사

## When to use

- Writing, restructuring or auditing a docs site.
- Deciding where a piece of documentation belongs.
- Adding a check that keeps docs true to the code.

Every gap between the site and this target is a finding, and every change should move the site toward it. The target holds for any language and docs tool. Each check below says what it must guarantee. The project picks the tool. A single styled document (a Word file, a report) is `document`, not this file.

## Vocabulary

Use each word in one sense.

| Term | Meaning |
|---|---|
| Learn | The reader's first journey. It names the problems the library solves, then teaches every concept in learning-graph order. |
| Quick start | The shortest path from install to working code, for one mode of use. |
| Mode | A distinct way to use the library, such as a CLI versus an API, or one framework among several. |
| Guide | One task, titled the way a developer searches for it. |
| Reference | One entry per public export, written by hand. |
| Concept | An idea a reader must hold to use the library. Its home is a heading in Learn. |
| Learning graph | Concepts as nodes, with an edge from A to B when B makes sense only after A. No cycles. |
| Forward mention | A mention of a concept before its home in reading order. It is a cycle in the learning graph. |
| Home | The one place a fact lives. Every other place links to it. |
| Entry | The Reference heading for one export. Its anchor is the export's name. |
| Aside | A collapsed block in Learn holding depth a first-time reader can skip. |
| Fold | Lines of a code example hidden until the reader expands them. |

## Sections and what each owns

| Section | Owns | Links out to |
|---|---|---|
| Quick starts | The first working code in one mode. Teaches nothing. | Learn for every concept, Reference for every export. |
| Learn | What each concept is, why it exists, the order to learn it. | Reference, on every export mention. |
| Guides | The steps and choices of one task. | Learn for concepts, Reference for exports. |
| Reference | What each export does. | Learn, for the concept behind it. |

Rules.
- A fact lives in exactly one home. Every other page that needs it links there with at most a one-line gloss. A behavior change is then a one-place edit, and the site cannot contradict itself.
- Quick starts come first in the navigation, one per mode, before Learn.
- Completeness means every mode has a quick start, every concept has a home in Learn and every public export has an entry in Reference. Guides are extra and never needed for completeness.

This split matches the widely used four-way split of docs into tutorials, how-to guides, reference and explanation. Learn plays the role of tutorial plus explanation, ordered as one path.

## Learn

Learn turns a graph into a line.

1. Map the learning graph in your working notes. Every concept, and the concepts each one needs first. The graph is a thinking tool and is never committed.
2. Order sections so each concept's home comes before its first use. Where a forward mention survives every ordering, keep it to a name and a link, and log it as a cost to remove later.
3. Group related concepts. Concepts that share a problem or are used together share a section.
4. Go broad first. Early sections give a sense of the whole, several concepts at shallow depth.
5. Go deep later, returning to a concept for its detail.
6. Exception. When one concept unlocks most of the rest, teach it in depth early.
7. The first section names the problems the library solves and why the reader needs it. It is the only place in the docs that sells.

Every section runs the problem-first arc. It is an arc, not a template. Headings are free, and a broad section can run it once for a group of concepts.
1. The problem. Something the reader tries to do, in their words. Show it with code that hurts without the concept. A problem can also be conceptual, or a gap the reader expects the platform or another tool to fill. Name the gap.
2. The concept, introduced as the solution by its glossary term, with links to the concepts it builds on.
3. The concept working. A concise example that solves the problem.
4. What it unlocks. One line pointing to the sections that build on it.

Asides hold depth a first-time reader can skip, such as leaves of the graph and edge cases. Closed by default.

Each concept's home is a heading with a stable anchor, because Reference, Guides and the rest of Learn link to it. A concept does not need its own page.

## Guides

A Guide is one task, titled as a developer would search it. "Add retries to a fetch call." "Test code that uses the client."

Choosing topics. Take them from real questions, such as issues, discussions, chat and search terms. A topic found by walking the API belongs in Reference instead.

Shape.
1. The end result in one or two lines.
2. What it assumes, as links to the Learn sections the reader needs.
3. Steps with code. Each step is one action and its code.
4. The complete result. The full checked example, with folds where it is long.

A quick start has the same shape. Its end result is the first working code in one mode, and it assumes no Learn section. A Guide explains no concept. It links to the concept's home.

## Reference

Reference describes what each public export does, for a reader who already understands the library. Write it by hand as native docs pages that cross-link freely. Never generate it from doc comments.

Each public export has exactly one entry, a heading whose anchor is the export's name. An entry holds.
1. The signature, as a checked code block. When the signature changes, the build fails until the entry is updated.
2. What it does. Parameters, return value, errors it raises.
3. At least one link to the concept behind it in Learn.

An entry describes. The why and the teaching live in Learn. Things with no export (config files, CLI flags, environment variables) get hand-written entries too, each checked against the place its options are defined.

## Examples

- Every example is concise. It shows the problem it solves and nothing else.
- Lines that are not the point (imports, setup, types the reader has met) are folded, not deleted. The checked example includes the folds.
- Every code block is checked by the project's own compiler or type checker against the current source, so a rename fails the docs build instead of the reader. Either the docs tool extracts and checks the block, or the block is included from a real file that is already checked or tested.
- Checking is required. Running is a bonus.
- The only blocks skipped are those explicitly marked as not code (shell commands, program output, pseudo-code). The mark is on each block.

## Links and URLs

Cross-link rules.
- Learn and Guides to Reference. Every inline-code mention of a public export links to its entry, every time, not only the first.
- Guides to Learn. Every concept a Guide relies on links to its home.
- Reference to Learn. Every entry links to at least one Learn heading.

The URL list. Commit a list of every published URL, every page and every heading anchor. The build regenerates it, so a rename shows up as a diff in review.
- A page that leaves the list needs a redirect to its new home.
- An anchor that leaves the list needs an alias on its new heading, because a server cannot redirect a fragment.
- A page or anchor with no new home, such as a deleted export, redirects to its nearest parent page.
- Redirects and aliases stay for good, so links in old posts and answers keep working.

## Automated checks

Each runs in CI and fails the build on a violation.

| Check | Guarantees |
|---|---|
| Examples | Every code block compiles or type checks against the current source. |
| Coverage | Every public export has an entry, and every entry names a public export. It lists exports with the language's own tooling (compiler, module graph), never from comments, and runs both ways so a rename or deletion cannot leave a stale entry. |
| Cross-links | Every export mention in Learn and Guides links to its entry, and every entry links to Learn. |
| Links | Every internal link resolves to a page that exists, and every anchor to a heading that exists. |
| Redirects | Every page or anchor that left the URL list has a redirect or alias. |

"Public" means what the package exposes to users, not every symbol in the source.

## The style review

No check can judge reading order, whether a section opens with its problem, or the prose. An agent reviews every changed page for these, and each finding names the line and the rule.

- A sentence that hedges or holds two ideas.
- A term used outside its glossary sense, or a synonym where the glossary has a term.
- A fact restated where it should link to its home.
- A section that skips the problem, or a forward mention that a different order would remove.

Docs prose is simple, declarative English. Short sentences, one idea each, stated as fact. Terms come from the project's glossary, spelled and cased as it defines them, one sense each. Learn draws its concepts from the glossary without mapping to it one to one. Selling belongs only to Learn's first section. For the line-level rules, see [docs-style-review.md](docs-style-review.md).

## Audit procedure

1. List modes, concepts (from the glossary and Learn) and public exports (from the package entry points).
2. Mark which have a quick start, a home and an entry. Every missing one is a finding.
3. Sketch the learning graph and mark every forward mention.
4. Find facts stated in more than one place. Pick the home and turn the others into links.
5. Run or describe each of the five checks. Report which exist, which fail, and which are missing.
6. Run the style review on the pages you changed.
7. Report findings by section, most damaging first (wrong facts and broken code before order and prose).

## Related

- [docs-style-review.md](docs-style-review.md). docs style, content types. Line-level rules and tone for each page type.
- [shaping-a-piece.md](shaping-a-piece.md). grounding, learning order. The same rule applied to one article.
- [sentences-and-words.md](sentences-and-words.md). plain language. Sentence rules for docs prose.
- [../seo/agent-defaults-and-developer-docs.md](../seo/agent-defaults-and-developer-docs.md). developer docs. Making product docs usable by coding agents.
