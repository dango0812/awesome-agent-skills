# Documentation release audit

How to bring every doc in a repo in line with a change before it merges, fixing plain facts directly and asking about anything risky.

Keywords: document release, docs audit, update docs, stale docs, readme update, changelog polish, coverage map, diataxis, docs debt, architecture diagram drift, cross-doc consistency, todos cleanup, version bump, 문서 업데이트, 문서 점검, 릴리스 문서, 문서 최신화, 리드미 수정, 변경 로그

## When to open this

- A branch is done and about to merge, and its docs may now be wrong.
- Someone asks to update the docs for a release, or to check them against what shipped.
- As the docs step of the ship flow. See [ship-preflight.md](ship-preflight.md).

Writing new docs and ADRs from scratch is [documentation-and-adrs.md](documentation-and-adrs.md).

## Ground rules

- Run it from the feature branch, after the code is committed and before merge. On the default branch, stop and say so.
- Read a whole file before editing it.
- Make factual fixes directly. Ask about narrative, risky or subjective ones. In a headless run, make only the factual fixes and list the rest as open decisions in the report.
- Never overwrite, replace or regenerate changelog entries. Polish wording only, by exact edits, never by rewriting the file.
- Never bump the version without asking.
- Never create missing doc pages in this pass. Report the gap instead.
- Every edit gets a one-line summary of what changed.

### Fix without asking

- Factual corrections that follow plainly from the diff.
- Adding an item to a table or list.
- Paths, counts, names and version numbers.
- Stale cross-references and links.
- Small wording polish in the changelog.
- Marking finished follow-up items done.
- Factual mismatches between docs, such as two different version numbers.

### Ask first

- Narrative, positioning or philosophy changes, such as the README introduction.
- Design rationale in architecture docs.
- Anything about the security model.
- Removing a section, or a rewrite of more than about ten lines in one section.
- Adding a whole new section.
- Whether the version should be bumped.
- New follow-up items to record.
- Contradictions between docs that are about narrative, not facts.
- Anything whose relevance to the change is unclear.

## Steps

### 1. Find the diff and the docs

```bash
base=$(git merge-base origin/main HEAD 2>/dev/null || git merge-base main HEAD)
git diff "$base" HEAD --stat
git log "$base"..HEAD --oneline
git diff "$base" HEAD --name-only
```

Use the repo's real base branch in place of `main`. Include staged, unstaged and new files when the change is not committed yet.

List the docs. `git ls-files --cached --others --exclude-standard` gives tracked and new files that are not ignored. Follow the project instructions, README links and docs build config to find doc roots. Include `.md`, `.mdx`, `.rst`, `.adoc`, `.txt` and doc templates, judged by role, not extension alone. Skip `.git`, dependencies, virtual environments, caches, build output and generated docs. When a doc is generated, edit its source and regenerate it. Do not follow symlinks out of the repo.

If the project keeps a list of banned or renamed terms, check the diff against it and treat each hit as a docs finding.

Sort the changes into new features, changed behavior, removed functionality, and infrastructure. Write one line such as "12 files changed across 5 commits, 7 docs to review."

### 2. Build a coverage map

Before touching any doc, list each piece of public surface the diff adds, changes, renames or removes. Exported functions and classes, commands, flags, config options, endpoints, environment variables, feature flags, user-facing capabilities.

For each, check the four kinds of documentation from the Diataxis framework.

- Reference. What it is and its options, such as a README table or API docs.
- How-to. How to do a task with it.
- Tutorial. A step-by-step path for a newcomer.
- Explanation. Why it works this way.

```
Coverage map
  item          reference     how-to     tutorial   explanation
  --new-flag    yes (README)  yes        no         no
  export-job    no            no         no         no
```

Items with no coverage at all are critical gaps. Items with reference only are common gaps. Report both as docs debt. Do not write the missing pages in this pass.

Check diagrams too. If an architecture doc has text or Mermaid diagrams, pull out the module and service names and compare them with the diff. Flag renamed, split, removed or moved items. Do not redraw diagrams on your own. They need a person's judgment.

### 3. Audit each doc against the diff

| Doc | Check |
|---|---|
| README | every capability in the diff is described, install and setup still work, examples still run, troubleshooting is still right |
| Architecture docs | diagrams and component descriptions match the code. Be conservative and change only what the diff plainly contradicts |
| Contributing guide | walk through setup as a brand new contributor. Every command works, test descriptions match the real test setup, workflows are current. Flag anything that would fail or confuse a newcomer |
| Agent instruction files such as `CLAUDE.md` or `AGENTS.md` | the project structure matches the real tree, commands and scripts match `package.json` or its equivalent |
| Any other doc | find its purpose and audience, then check whether the diff contradicts it |

Mark each needed change as fix now or ask, using the lists above.

### 4. Apply the factual fixes

Edit, then write a specific summary per file. Not "updated README", but "README: added `--dry-run` to the flags table, changed the command count from 9 to 10."

Never touch these without a yes. The README introduction and positioning, the design rationale in architecture docs, security model text, and whole sections.

### 5. Ask about the rest

For each risky item, give the file, the decision, a recommendation with a one-line reason, and an option to leave it as it is. Apply each approved change right away.

### 6. Polish the changelog voice

Only when the branch changed the changelog.

1. Read the whole changelog first.
2. Change wording inside existing entries only. Never delete, reorder or replace entries, and never regenerate one, even with approval. The entry was written from the real diff and is the record.
3. If an entry looks wrong or incomplete, ask. Do not fix facts silently.
4. Test each entry. It should say what changed, why a user should care, and how to use it (a command, a flag, or a link). An entry that answers fewer than two of these needs attention. Report the missing facts rather than replacing it.
5. Lead with what the user can now do, not with how it was built. "You can now export reports as CSV" beats "Refactored the export service."
6. Polish commit-message-style entries without dropping facts. Flag internal details that do not belong, for the author to decide.

### 7. Check docs against each other

1. The feature list in the README matches what the agent instruction file describes.
2. The component list in the architecture doc matches the structure in the contributing guide.
3. The latest changelog version matches the version file.
4. Every doc is reachable from the README or the main instruction file. Flag orphans.
5. Fix factual contradictions directly. Ask about narrative ones.

### 8. Clean up follow-up items

When the project keeps a follow-up file such as `TODOS.md`.

1. Move items the diff plainly finished to a done section with the date. Be conservative. Only clear evidence counts.
2. When an item names files or parts that changed a lot, ask whether to update, close or keep it.
3. Look for `TODO`, `FIXME`, `HACK` and `XXX` comments the diff added. For each that is real deferred work, ask whether to record it.

The item format is in [../code-review/severity-and-reporting.md](../code-review/severity-and-reporting.md).

### 9. Ask about the version

The version is the owner's release decision.

1. If the project has no version source, or release automation owns it, skip this and never create a version file.
2. If the branch has not bumped the version, ask. Recommend skipping for docs-only changes. Offer patch when docs ship with code, minor for a significant release.
3. If the branch already bumped it, check whether the bump still covers everything. Read the changelog entry for that version and compare it with the full diff. If significant changes are missing from it, ask whether they deserve their own version or belong in the current entry. A bump made for feature A should not quietly absorb feature B.

Semver rules are in [release-versioning-changelog.md](release-versioning-changelog.md).

### 10. Independent docs check

After the edits, have a fresh reviewer compare the docs with what shipped. A subagent with clean context or a second model, given the diff range and the current text of every doc you touched or the diff affects, not a fixed file list. Ask it for docs claims that no longer match the code, public surface that shipped undocumented, stale examples, paths, counts and versions, and changelog entries that oversell or undersell. Tell it to report only, with a severity per finding.

Present its findings and ask once whether to apply all, none or some. If no reviewer could run, say the check was unavailable. Never report a review that did not happen as clean. See [../code-review/independent-reviewers.md](../code-review/independent-reviewers.md).

### 11. Commit and report

1. If nothing changed, skip the commit but still write the report.
2. Stage only the files this pass changed, by name. Leave other changes alone.
3. One commit, for example `docs: update documentation for v1.4.0`, then push when the task includes pushing.
4. If a PR exists, replace only its Documentation section, or add one at the end. Never rebuild the rest of the body. Include what changed per file and a Documentation debt subsection with the coverage gaps and diagram drift. Suggest a docs-debt label when there is debt.
5. If the PR title carries a version prefix by project convention and the version changed, update the prefix.

## Report

```
Documentation health
  README.md         Updated (added --dry-run to the flags table, command count 9 to 10)
  ARCHITECTURE.md   Current
  CONTRIBUTING.md   Updated (test command now npm run test:unit)
  CHANGELOG.md      Voice polished
  TODOS.md          Updated (2 items done)
  VERSION           Not bumped, owner chose to skip

Coverage
  item          reference  how-to  tutorial  explanation
  export-job    no         no      no        no

Diagram drift
  ARCHITECTURE.md: "FooProcessor" is now "BarProcessor" in code, diagram may be stale.

Open decisions
  README intro mentions the old pricing model. Asked, waiting.
```

Statuses are updated, current, voice polished, not bumped, already bumped, or skipped because the file does not exist. If nothing is missing and no diagram drifted, say every shipped feature has adequate docs.

## When this runs inside the ship flow

The ship flow may run a narrower version of this audit before its final commit. It covers the docs steps 1 to 4 and 7 only, on the committed, staged, unstaged and new files. It edits only factual doc text. It does not touch git, the PR, the version, package or lock files, the changelog or the follow-up file, since the ship flow owns those. Every risky or narrative item comes back as a blocker for the ship flow to decide. Its result is one of updated, current or blocked. A partial audit, a failed one, or a needed correction it could not make counts as blocked, never current. A blocked audit stops the ship unless the owner accepts the named risk in their own words, and that acceptance is copied into the PR body.

## Related

- [documentation-and-adrs.md](documentation-and-adrs.md) shares "docs drift". Writing docs and ADRs, and the git staleness check.
- [release-versioning-changelog.md](release-versioning-changelog.md) shares "changelog". Writing entries and choosing the version.
- [pull-requests.md](pull-requests.md) shares "pr body". The PR body this pass updates.
- [ship-preflight.md](ship-preflight.md) shares "release". Where this pass sits in the ship flow.
- [../code-review/independent-reviewers.md](../code-review/independent-reviewers.md) shares "independent review". Running a fresh reviewer over the docs.
- [../code-review/devex-review.md](../code-review/devex-review.md) shares "onboarding". A deeper audit of docs as a newcomer.
