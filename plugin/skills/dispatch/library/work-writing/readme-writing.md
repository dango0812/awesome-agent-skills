# Writing and polishing a README

How to write a README that passes a fifteen-second skim, and how to audit or upgrade an existing one with a fact check, a fitting level of decoration and a render check.

Keywords: readme, readme.md, write a readme, improve readme, polish readme, readme audit, quick start, getting started, install instructions, badges, shields, mermaid, callouts, collapsible section, details tag, table of contents, project front page, 리드미, 리드미 작성, 리드미 개선, 프로젝트 소개 문서, 설치 방법, 빠른 시작, 배지, 목차

## When to open this

- A repo has no README, or one that does not say how to install or run the project.
- Someone asks to improve, polish, modernize or audit a README.
- A README has grown so long that nobody finds the install command.

Docs that go deeper than a front page (tutorials, reference, explanation) are planned in [technical-docs-planning.md](technical-docs-planning.md). Checking a README against a branch before merge is the release audit in [../ship-it/documentation-release.md](../ship-it/documentation-release.md). A README for a product's marketing site is `marketing-copy`.

If the README is already accurate and easy to skim, say so and propose a smaller change. Rewriting a good README is a mistake.

## What a README must do

The README answers three questions on its first screen. What is this, why would I use it, and how do I install it. A reader decides in about fifteen seconds whether to keep going, so the first screen carries the value and the first command.

### The fifteen-second test

Run it on any README, new or old. Each failure is a work item.

- [ ] One sentence on the first screen says what the project does and for whom.
- [ ] A command you can copy and paste to install or run it sits in the first 40 lines.
- [ ] The opening plus the first three sections answer what, why and how to install.

### Structure for a new README

Follow the project's existing shape when it has one. Otherwise use this order.

~~~markdown
# Project name

One sentence on what it does and for whom.

[badges, only for things that exist, six at most]

## Quick start

Prerequisites, with versions:

| Tool | Version | Install |
|---|---|---|
| Node.js | 20 or later | https://nodejs.org |

```bash
git clone https://github.com/owner/repo
cd repo
npm install
cp .env.example .env
npm run dev
```

You should see the app at http://localhost:3000.

## Why use it

What problem it solves, and how it differs from the obvious alternative.
A comparison table beats adjectives.

## Usage

The two or three most common uses, each with a real example and its output.

## Documentation

Links to the tutorial, how-to guides, reference and explanation pages.

## How it works

A short map of the main parts, with one small diagram if it helps.

## Limits

What the project does not do, and known constraints.

## Contributing

How to run the tests and checks, and how to propose a change.

## License

The license name, linked to the license file.
~~~

Rules for the parts.

- Quick start aims for a first success in under five minutes, ending with a check the reader can see (a page loads, a health endpoint answers, the tests pass). Sources asked for anything from thirty seconds to ten minutes. Five is a target most projects can meet without hiding steps.
- For a deployed app, list the live, staging and docs URLs near the top.
- Show, do not tell. Commands, code and real output beat descriptions.
- Link, do not copy. Long material lives in `docs/` and the README points to it.
- Test the quick start in a clean checkout or a fresh container. A step that fails for a newcomer is a bug.

## Polishing an existing README

### Pick the mode

| Mode | What you do | Output |
|---|---|---|
| Upgrade (default) | Run every step and rewrite the file | The new README plus the notes below |
| Audit only | Calibrate, run the fifteen-second test, build the fact list, run the checks | Findings with line numbers, no edits |
| Calibrate | Only decide how much decoration fits | A recommended tier with reasons |

Ask only what the repo cannot tell you. The category of project, the audience (developers evaluating it, or users installing it), and which claims are true today (version, license, test status). Headless, infer them from the repo and state your reading in the report.

### Step 1. Calibrate to the category

How much decoration fits depends on what kind of repo it is, not on taste. Two patterns cover most healthy READMEs.

- Minimal. No badges, no images. Short prose and good typography carry it. Common for frameworks, methods and tools whose audience already trusts the author.
- Full component. Banner or hero image, a badge wall, screenshots, sponsor or community sections, a long feature catalog. Common for collections, lists and commercial products, where the front page is the product.

| Repo type | Tier |
|---|---|
| Single tool, library or skill | Middle. Badges, one diagram, callouts, no banner |
| Collection or list | Full component. A banner earns its place |
| Framework or method | Minimal or full, minimal signals confidence |
| Commercial product | Full component. The brand assets are real |

The middle tier may use a badge row of six or fewer, one Mermaid diagram, native callouts, a comparison table, collapsible reference sections and explicit anchors. It does not use banners, sponsor tables, badge walls, animated demos or centered marketing headlines.

To calibrate, read the READMEs of two or three leading repos in the same category and note which pattern they use. With the GitHub CLI, these calls do it (from the GitHub REST API, not run here since gh was not available when this was written).

```bash
gh api "search/repositories?q=topic:your_topic&sort=stars&per_page=10" \
  --jq '.items[] | "\(.full_name) | \(.stargazers_count) | \(.pushed_at[:10])"'
gh api repos/owner_name/repo_name/readme -H "Accept: application/vnd.github.raw"
```

When there is no network, no CLI or too few comparable repos, take the conservative default (a single tool gets the middle tier) and write "calibration skipped" in the report. Never claim a calibration you did not do.

### Step 2. Run the fifteen-second test

Use the checklist above. Each failure becomes a work item for the rewrite.

### Step 3. Build the fact list

List every version number, license, test count or coverage claim, benchmark, link, badge and screenshot. Mark each one.

- True. Confirmed in the repo or at a live URL. Keep it.
- Stale. Update it from the repo (the version file, the manifest, the latest tag, the license file).
- Invented. Delete it.

A dead badge is worse than no badge. Never keep an impressive claim you cannot verify.

### Step 4. Rewrite in this order

1. The opening. Title, the one-sentence value, the badge row, and links to the main sections.
2. Quick start.
3. Why it exists. A comparison table ("before and after", or "it is and it is not") beats adjectives.
4. How it works. One Mermaid diagram of seven nodes or fewer, showing a flow or a decision path, never a full architecture panorama.
5. Proof. Real numbers from this repo, such as benchmarks the reader can rerun.
6. Reference material, folded into `<details>` blocks.
7. Limits. What it does not do.

### Step 5. Run the checks

These are the defaults. Fix every error and give a reason for each remaining warning.

| Check | Default limit |
|---|---|
| Local links and images resolve to files that exist | all |
| Badges point to real services and files, no placeholders | six at most |
| Mermaid nodes per diagram | seven at most |
| Table columns | five at most, so tables survive a phone |
| Install command position | within the first 40 lines |
| Headings with non-`ASCII` text or emoji | carry an explicit anchor |

The broken-link loop in [technical-docs-templates.md](technical-docs-templates.md) covers the first row. Count the rest by reading the file.

### Step 6. Ask for a render check

Static checks cannot see rendering. Someone must open the README on the platform where it is read and confirm that the Mermaid diagrams, badges, callouts, anchors and tables render, then rerun the fifteen-second test. Headless, list these as open items in the report.

### Honesty checks

- [ ] No badge points to a service the project does not use.
- [ ] No placeholder image, fake screenshot or "coming soon" image.
- [ ] No external link to something the project does not really relate to.
- [ ] The limits section names what the project does not do.
- [ ] Every test or coverage claim matches a command the reader can run.
- [ ] No sentence claims a feature the code does not have.
- [ ] The first command works as written.

### Structure checks

- [ ] One H1, sections in reading order.
- [ ] Navigation links resolve.
- [ ] Long reference material sits in `<details>`, never the value or the install command.
- [ ] The README still fits its tier. A single tool did not gain a banner.

## Components and their syntax

Every component must carry information. Keep the count low.

| Component | Use when | Skip when |
|---|---|---|
| Badge row | License, language or runtime, version, real CI status | The thing it points to does not exist |
| Mermaid diagram | A flow, a funnel or a decision path | A full architecture panorama |
| Native callouts | An install note, real evidence, a risk | Decoration |
| Collapsible `<details>` | A long command reference, file layout, FAQ | The core value or install steps |
| Comparison table | Before and after, it is and it is not | Prose would be shorter |
| Explicit anchors | Non-`ASCII` or emoji headings | Short English headings |
| Banner image | A collection or product with real design assets | A single tool |
| Table of contents | A README longer than about 300 lines | Short files |

Badges. Every badge links to a real file or service.

```markdown
[![License](https://img.shields.io/badge/license-MIT-blue)](https://github.com/owner/repo/blob/main/LICENSE)
[![CI](https://github.com/owner/repo/actions/workflows/ci.yml/badge.svg)](https://github.com/owner/repo/actions/workflows/ci.yml)
```

Callouts. GitHub renders five kinds. Use one to three per README.

```markdown
> [!NOTE]
> Something worth reading before the first run.

> [!TIP]
> Real evidence, such as a benchmark or a measured result.

> [!IMPORTANT]
> Behavior that changes the result if ignored.

> [!WARNING]
> A risk, a limit or a destructive operation.

> [!CAUTION]
> Data loss or a step that cannot be undone.
```

Mermaid.

~~~markdown
```mermaid
flowchart LR
    A[input] --> B[validate]
    B --> C[transform]
    C --> D[output]
```
~~~

Collapsible sections. Leave a blank line after `</summary>` so the Markdown inside renders.

```markdown
<details>
<summary>Full command reference</summary>

| Command | What it does |
|---|---|
| `tool run` | Runs the pipeline |

</details>
```

Explicit anchors. Auto-generated anchors for non-`ASCII` or emoji headings are unreliable across renderers, so put an anchor on its own line above the heading and link to it.

```markdown
<a id="install"></a>

## 설치

[설치](#install)
```

On GitHub, automatic anchors lowercase the heading, turn spaces into hyphens and drop most punctuation. Repeated headings get `-1`, `-2` and so on.

Tables. Five columns at most. Split wider ones. Prefer a table to prose when comparing three or more things, and prose when there are only two short facts. Left-align text, right-align numbers.

Images. Relative paths to real files in the repo. A screenshot shows the current interface. A stale screenshot is worse than none.

## Anti-patterns

- A banner on a single-tool repo. It reads as compensating.
- More than six badges, or badges for things that do not exist.
- Placeholder images or fake screenshots.
- A Mermaid diagram with more than seven nodes. It stops being scannable.
- Tables wider than five columns.
- Relying on automatic anchors for non-`ASCII` headings.
- The value proposition hidden inside `<details>`.
- Stale claims kept because they look impressive.
- Rewriting a README that was already accurate and easy to skim.

## What to hand back

- The rewritten README, or in audit mode a findings list with line numbers.
- The calibration note. Which repos you sampled, the pattern, the tier chosen and why, or "calibration skipped".
- The fact list with each claim marked true, stale or invented.
- The check results, errors and warnings with reasons.
- The items still waiting on a human render check.

Then run the `plain-writing` pass on the prose.

## Related

- [technical-docs-planning.md](technical-docs-planning.md) (docs plan): where deeper docs go and how the README links to them.
- [technical-docs-templates.md](technical-docs-templates.md) (broken links, markdown conventions): the link check and the Markdown rules for every doc.
- [onboarding-and-architecture-docs.md](onboarding-and-architecture-docs.md) (getting started): the longer setup and onboarding guide for contributors.
- [../ship-it/documentation-and-adrs.md](../ship-it/documentation-and-adrs.md) (readme): the minimum README every project needs.
- [../ship-it/documentation-release.md](../ship-it/documentation-release.md) (readme update): checking the README against a branch before merge.
- [../code-review/devex-review.md](../code-review/devex-review.md) (readme, getting started): testing the getting-started path as a newcomer.
