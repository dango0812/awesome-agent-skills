# Releases, versions and changelogs

How to choose a version number, keep every version file in step, avoid two branches claiming the same version, write a changelog people read, tag the release and publish release notes, with each step safe to run twice.

Keywords: release, versioning, semver, semantic versioning, version bump, major minor patch, pre-release, release candidate, changelog, keep a changelog, unreleased, release notes, git tag, annotated tag, gh release, version queue, version collision, deprecation, breaking change, monorepo versions, 릴리스, 버전, 시맨틱 버저닝, 버전 올리기, 변경 이력, 체인지로그, 릴리스 노트, 태그, 버전 충돌

## When to open this

- A change has consumers and the request asks for a release, a version bump, a tag, a changelog entry or release notes.
- Several branches are heading for release at once and may claim the same version.
- You need to decide whether a change is breaking.

Bump a version only when the request covers it or the project's own ship process bumps on every change. When unsure, recommend a level and ask. Headless, report the recommended level instead of writing it.

## Why versions exist

Commits are how you track change. A version is how consumers track it. Once another team, a published package or a deployed client depends on the code, "latest on main" no longer answers "what am I running, and is it safe to upgrade?". The version number and the changelog together are the contract that answers it.

## Semantic versioning

For anything with consumers, use `MAJOR.MINOR.PATCH` from semver 2.0.0.

| Part | Raise it when | Consumer reading |
|---|---|---|
| Major | Consumers must change their code or config to upgrade | Read the migration notes first |
| Minor | New functionality, backward compatible | Safe to upgrade |
| Patch | Bug fix, backward compatible | Safe to upgrade |

Details that matter.

- Raising one part resets the parts to its right. `1.4.2` becomes `1.5.0` for a minor and `2.0.0` for a major.
- Pre-releases add a hyphen part, such as `2.0.0-rc.1`. They sort before the release. `1.0.0-alpha < 1.0.0-alpha.1 < 1.0.0-beta < 1.0.0-beta.2 < 1.0.0-beta.11 < 1.0.0-rc.1 < 1.0.0`. Numeric parts compare as numbers, so `beta.11` comes after `beta.2`. Checked with the `semver` npm package.
- Build metadata after `+`, such as `1.0.0+build.7`, is ignored for precedence.
- Below `1.0.0` anything may change. Most tools treat a minor bump there as breaking, for example a caret range `^0.2.0` accepts `0.2.9` but not `0.3.0`. Checked with the `semver` package.
- Tags usually carry a `v` prefix (`v1.4.0`). The version itself has none. A four-part number such as `1.2.3.4` is not semver. Some projects use one anyway. Follow the project.

### What counts as breaking

The number is a promise, so the code must keep it. Check what consumers can observe, not the size of the diff. A patch that changes behavior someone relied on is a major change in disguise. With enough users, every observable behavior has someone depending on it.

Usually breaking.

- Removing or renaming a public function, endpoint, flag, config key, environment variable, event or field.
- Making an optional input required, or narrowing what input is accepted.
- Changing a default, a return shape, an error type or code, or an ordering consumers can see.
- Raising the minimum runtime, platform or peer dependency.
- Changing a file format, a database schema others read, or a wire protocol.

When unsure whether it breaks, treat it as breaking. A surprise major costs consumers a few minutes of reading. A broken consumer costs much more. Contract review in depth is in [../code-review/api-contract-changes.md](../code-review/api-contract-changes.md).

### Deciding the level

| Signal in the branch | Level |
|---|---|
| Any breaking change, `!` in a commit type, a `BREAKING CHANGE` footer | Major |
| A `feat` commit, a new route, page, command, option, module or migration that adds | Minor |
| Only `fix`, `perf`, internal refactors, docs or dependency patches | Patch |
| Docs, tests or CI only, nothing a consumer sees | No release, or patch if the project releases every change |

Some apps with no outside consumers version every ship and decide by size instead, with a fourth part for tiny changes. One such scheme uses the fourth part under about 50 changed lines, patch from about 50 lines with no feature, minor for any feature signal or about 500 lines, and major only for milestones or breaking changes, asking a person before minor or major. Use a size rule only where the project already does. Anything with consumers decides by observable effect, as above, since size says nothing about compatibility.

A version you claim may move the number forward to dodge a collision (see the queue below), but never changes the level you decided.

## Before you write a version

### Read the state

Compare the version on the base with the version on your branch.

```bash
git fetch origin
git show origin/main:package.json | node -e "let s='';process.stdin.on('data',d=>s+=d).on('end',()=>console.log(JSON.parse(s).version))"
node -p "require('./package.json').version"
# or, for a plain version file
git show origin/main:VERSION; cat VERSION
```

| State | What to do |
|---|---|
| Same on both, a fresh branch | Decide the level and bump once |
| Branch is ahead of base, already bumped | Keep it. Never bump again. Recheck that the bump still covers everything, see below |
| Version files on the branch disagree, one bumped and one stale | Bring the stale one into step with the bumped one, then treat as already bumped |
| Files disagree while the main version file still equals base | Someone edited by hand. Stop and reconcile before anything else |
| No version source at all | Ship without a version change. Never create a version file unasked |
| A version file is missing, empty or malformed | Stop and fix it. Never fall back to `0.0.0` |

When the branch already bumped, read that version's changelog entry and compare it with the full diff. A bump made for feature A should not quietly absorb feature B. If significant changes are missing, ask whether they need their own version or belong in this entry.

### Make sure the review covers what you release

The review you cite must have read the same tree you are releasing. If code changed after the review, review again before the release. Docs-only edits from the release docs audit are the usual exception, and only when nothing else moved. See [../code-review/review-procedure.md](../code-review/review-procedure.md).

### Keep every version file in step

A version often lives in several places. Find them all before you bump.

- JavaScript. `package.json` and the lockfile, plus each workspace package in a monorepo.
- Python. `pyproject.toml`, sometimes `__version__` in the package, or none when `setuptools-scm` derives it from the tag.
- Rust. `Cargo.toml` and `Cargo.lock`.
- A plain `VERSION` file.
- Apple apps. The marketing version and build number in the project settings or `Info.plist`. See [app-store-release.md](app-store-release.md).
- Android. `versionName` and `versionCode` in the Gradle build file.
- Helm charts, docs badges, install snippets in the README.

Use the project's own bump tool or script when it has one. Common ones are `npm version <level>` (which also commits and creates an annotated `v` tag by default, or `--no-git-tag-version` to only edit files, both checked with npm 11), `poetry version <level>`, `hatch version <level>`, cargo-edit's `cargo set-version`, and release tools such as Changesets, release-please or semantic-release. Prefer deriving the version from the tag where the stack supports it, so the artifact, the tag and the changelog cannot disagree.

## The version queue for parallel branches

When several branches or worktrees head for release at once, each may pick the same next version. Whoever merges second then overwrites the first one's changelog entry or lands a duplicate version. Check the queue before you claim a number.

1. Find the base. The PR's base, else the default branch, else `main`.

```bash
gh pr view --json baseRefName -q .baseRefName 2>/dev/null \
  || gh repo view --json defaultBranchRef -q .defaultBranchRef.name 2>/dev/null \
  || echo main
```

2. Read the base version after a fetch, as above.
3. List the versions open PRs claim against that base. Read the version file at each PR's head.

```bash
gh pr list --base main --state open --json number,headRefName,title
git fetch origin pull/<n>/head        # GitHub read-only ref for PR <n> (not verified here)
git show FETCH_HEAD:VERSION           # or FETCH_HEAD:package.json
```

   A version prefix in PR titles, where the repo uses one, is a quicker but weaker read.
4. List sibling worktrees on this machine that have bumped but not opened a PR. For each, read the version at its head and the age of its last commit.

```bash
git worktree list --porcelain
git -C <path> log -1 --format=%cr
```

   A sibling whose version is ahead of base, whose last commit is under a day old and which has no PR is likely to ship soon.
5. Pick the next free number at your level above the highest of the base and every claim. For example, base `1.6.3`, an open PR claims `1.7.0`, you need a minor, so take `1.8.0`, not `1.7.0`.
6. Report what you saw, in a small table.

```text
Base main @ 1.6.3
Open PRs claiming versions
  #1152  alpha-branch   1.7.0
  #1153  beta-branch    1.7.0   collides with #1152
Sibling worktrees
  ../tokyo   feat/dashboard  1.7.1  3h ago  no PR  likely to ship soon
Next free: patch 1.7.2, minor 1.8.0, major 2.0.0
```

7. Suggest one next step. Two PRs on the same version, so one of them should re-pick. An active sibling outranks your version, so expect to re-pick at land time. Or the queue is clean.

Rules.

- If any claim could not be read (a fetch failed, a PR head was unreadable), the pick may collide. Retry once. Still incomplete, say so and either use the pick with that warning or stop and ask.
- With no network, fall back to bumping from the base version and say the queue was not checked.
- If the base moves before you merge and your number is now taken, re-pick and update the changelog heading and any PR title prefix. Only with the owner's yes when the branch was already published with a number.
- Teams with many parallel lanes avoid the race entirely by stamping versions at merge time in order, see [../split-work/ready-contract-and-merge-trains.md](../split-work/ready-contract-and-merge-trains.md), or by changelog fragments, below.
- Weeks-old sibling worktrees in the list are candidates for cleanup. Look before removing anything, see [branching-and-worktrees.md](branching-and-worktrees.md).

## Writing the changelog

A changelog is not `git log`. It is the curated answer for consumers to "what changed, and do I care?". Commits are for the people building the code. The changelog is for the people using it.

When the project has no changelog, do not create one unasked. Put the release notes in the PR body instead.

### Format

Follow Keep a Changelog 1.1.0 unless the file already uses its own format, in which case match it.

```markdown
# Changelog

All notable changes to this project are documented in this file.
The format follows Keep a Changelog, and this project uses Semantic Versioning.

## [Unreleased]

## [1.4.0] - 2025-06-12
### Added
- Bulk task import from a CSV file.
### Fixed
- Recurring tasks no longer drift by an hour after a daylight saving change.
### Deprecated
- `GET /v1/tasks/all`. Use the paginated `GET /v1/tasks`. Removal in 2.0.

[Unreleased]: https://github.com/owner/repo/compare/v1.4.0...HEAD
[1.4.0]: https://github.com/owner/repo/compare/v1.3.2...v1.4.0
```

- Newest version on top, `## [Unreleased]` above it.
- Dates in `YYYY-MM-DD`.
- Group under `Added`, `Changed`, `Deprecated`, `Removed`, `Fixed` and `Security`. Leave out empty groups.
- Comparison links at the bottom, if the file has them.
- A pulled release stays listed and is marked, such as `## [0.0.5] - 2014-12-13 [YANKED]`.

### Procedure

1. Read the top of the changelog to learn its format.
2. List every commit on the branch. This is your checklist. Count them.

```bash
git log --oneline origin/main..HEAD
# for a release cut from tags
git log --oneline --no-merges v1.4.0..HEAD
```

3. Read the full diff, `git diff origin/main...HEAD`, to see what each commit really changed. Subjects can mislead.
4. Group the commits by theme before writing. New capabilities, performance, fixes, removals, infrastructure and tooling, refactors.
5. Write the entry.
   - Lead each line with what the user can now do, or what stopped breaking. Plain words, no implementation detail.
   - No tracker codes, internal file names, follow-up lists or contributor-only details.
   - A bold lead, if the file uses them, must make sense to someone who does not know the repo's coined terms.
   - Breaking changes come first in their group, with a migration line.
6. Place it. With a version bump, insert the new version heading after the file's header and above the previous release, dated today. Without a bump, write under `## [Unreleased]`, never under a released heading. If the repo has its own rule for unreleased notes, such as a fragment folder, follow it.
7. If earlier commits on this same branch already added entries, merge them into one entry for this version instead of leaving several.
8. Cross-check against the commit list from step 2. Every user-facing change appears exactly once. Merges, version bumps and fixes to work introduced earlier on the same branch need no line.
9. Edit existing entries by hand. Never regenerate or rewrite the file, and never touch the entries of past releases except to fix a plain fact.

Infer the entry from the commits and the diff. Do not ask the user to describe their changes.

Write the entry in the same change that makes the change, while the impact is fresh. Reconstructing it at release time from memory loses half of it. Voice polish and a full docs pass are in [documentation-release.md](documentation-release.md).

### Fragments instead of one file

Several branches editing the top of one changelog conflict constantly. Some projects keep one small file per change in a folder (Changesets, towncrier and similar tools), then assemble them at release time. If the repo has a fragment folder, add a fragment and do not edit the main file.

## The release commit

1. Code commits first. The version files, the changelog entry and the follow-up list go in one last commit, such as `chore(release): 1.4.0`. See [commits-and-messages.md](commits-and-messages.md).
2. The follow-up list, where the project keeps one (often `TODOS.md`). Add only follow-ups the owner approved. Mark items this release completed with the version and date. Leave uncertain items open. Never invent follow-ups or turn dropped scope into new ones. Details in [documentation-release.md](documentation-release.md).
3. Run the full checks on that final commit. That is the commit you tag.

## Tags

A release is a fixed point in history, not a moving branch. Tag it so it can always be rebuilt.

```bash
git tag -l --sort=-v:refname | head -5      # see the existing format, v1.2.3 or 1.2.3
git tag -a v1.4.0 -m "Release 1.4.0"        # annotated, on the commit that passed CI
git push origin v1.4.0                      # push this one tag
```

- Use an annotated tag (`-a`). It records who tagged, when and why. `npm version` also creates annotated tags.
- Match the existing format exactly.
- Push the tag by name. `git push --follow-tags` pushes every annotated tag reachable from the pushed commits that the remote lacks, which can publish stray local tags too (seen here with git 2.55).
- A signed tag uses `-s` instead of `-a` and needs a signing key set up (not verified here).
- `git describe --tags --abbrev=0` gives the latest tag reachable from HEAD.
- Never move or delete a published tag. Others may have built from it. Fix forward with a new patch version. Deleting a remote tag is a stop-and-ask action, see [destructive-command-guardrails.md](destructive-command-guardrails.md).

Release branches and patch releases from them are in [branching-and-worktrees.md](branching-and-worktrees.md).

## Release notes

Release notes are the changelog entry shaped for the release page, plus anything an upgrader needs.

```markdown
## Highlights
One or two lines on what matters most.

## Breaking changes
- What broke, who is affected, and the exact migration step.

## Deprecations
- What is deprecated, what replaces it, and when it will be removed.

## Added / Fixed / Changed
(the changelog entry)

## Upgrade
The command or steps to upgrade, and anything to do after.

Full changelog: https://github.com/owner/repo/compare/v1.3.2...v1.4.0
```

Publish a GitHub release from a pushed tag with the gh CLI. These flags come from the gh manual and were not run here, since gh was not available when this was written.

```bash
gh release create v1.4.0 --verify-tag --title "v1.4.0" --notes-file notes.md
# --draft to review before publishing, --prerelease for an rc,
# --generate-notes to let GitHub draft notes from merged PRs (edit them before publishing)
```

Breaking changes get a migration note and a deprecation window. Deprecate in a minor release with a warning and the replacement, keep both working for an announced period, and remove in the next major. The full method is in [../lean-code/migrations-and-deprecation.md](../lean-code/migrations-and-deprecation.md). Announcing the change to people is in [../work-writing/change-announcements.md](../work-writing/change-announcements.md).

## Pre-releases

For a release candidate, bump to `X.Y.Z-rc.0`, then `rc.1` and so on. Mark it as a pre-release on the release page. On npm, publish pre-releases under a separate tag (`npm publish --tag next`) so `npm install` keeps getting the stable version. Publishing a package reaches other people, so it needs a yes.

## Monorepos

Bump only the packages that changed, plus packages whose published dependency range must move with them. Each gets its own changelog entry. Tags are usually per package, such as `api@1.4.0`. Follow the repo's tool, often Changesets or a workspace-aware release tool.

## Run it twice safely

A release step that runs twice must not publish twice. Before each step with an outside effect, check whether it already happened.

```bash
git ls-remote --exit-code --tags origin v1.4.0    # exit 2 means the tag is not on the remote yet
gh release view v1.4.0                            # fails when there is no release (not verified here)
npm view <package>@1.4.0 version                  # prints the version when already published (not verified here)
```

If the check is ambiguous, for example the last run crashed mid-publish, look at the registry or release page before you retry. Never publish again on a guess. Record each outside effect in the report as it happens.

## Headless defaults

| Question | Default |
|---|---|
| Bump at all | Only if asked or the project bumps on every ship. Otherwise report the recommended level |
| Level when unsure if breaking | Major, stated as a recommendation |
| Version source missing | No version change, no new file |
| Changelog missing | Do not create one. Notes go in the PR body |
| Queue unreadable | Bump from base and say the queue was not checked |
| Push the tag or publish | Only with a yes. Otherwise list the commands as the remaining step |

State each default you used in the report.

## Common mistakes

- Choosing the level from diff size for a library with consumers.
- Bumping twice on one branch.
- Bumping `package.json` and forgetting the lockfile or a second version file.
- A changelog that is pasted commit subjects.
- A breaking change shipped under a minor or patch number.
- A release with no tag, or a version edited by hand out of step with the tag.
- `git push --follow-tags` publishing tags nobody meant to publish.
- Moving a published tag.

## Related

- [commits-and-messages.md](commits-and-messages.md) shares "conventional commits". Commit types drive the level and the changelog groups.
- [pull-requests.md](pull-requests.md) shares "release notes". Where notes go when there is no changelog.
- [branching-and-worktrees.md](branching-and-worktrees.md) shares "release branch". Patch releases from a release branch.
- [documentation-release.md](documentation-release.md) shares "changelog". Voice polish, the docs audit and follow-up cleanup.
- [app-store-release.md](app-store-release.md) shares "build number". Versions for Apple platform apps.
- [../code-review/api-contract-changes.md](../code-review/api-contract-changes.md) shares "breaking change". Judging compatibility of an interface change.
- [../split-work/ready-contract-and-merge-trains.md](../split-work/ready-contract-and-merge-trains.md) shares "version stamp". Stamping versions in merge order.
- [../work-writing/change-announcements.md](../work-writing/change-announcements.md) shares "release announcement". Telling people about the release.
