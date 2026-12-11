# From shipped code to announcements

Turn what engineering merged this week into a customer changelog, announcement drafts, a list of pages that just became wrong and new content ideas, without marketing anything that is not live.

Keywords: changelog, release notes, product updates, shipped changes, merged pull requests, feature announcement, keep a changelog, what's new, claim drift, weekly digest, 릴리스 노트, 변경 이력, 업데이트 공지, 신규 기능 안내, 체인지로그, 제품 업데이트

Most updates never get marketed because nobody translates them. The pull request was written for engineers, and by the time marketing hears, the moment has passed. An agent that can read the repo can close that gap every week.

## Inputs

For the window (usually the last week, or since the last release tag):

- Merged pull requests with titles, descriptions and linked issues. They explain why better than commits do.
- The commit log for anything merged without a pull request, for example `git log --since="1 week ago" --no-merges --pretty=format:"%h %s (%an, %ar)"`.
- Changed files, read wherever a title does not make the user-facing effect clear.
- Existing release notes or tags.
- Feature flags, to see what is live for customers versus merged behind a flag.

Market only what customers can use today. Anything behind a flag, in internal beta or not yet deployed waits.

## Translate first

Code changes are described by what changed in the code. Customers care about what changed for them. For each change write one line: "You can now ..." or "... no longer ...". If you cannot fill it in, the change is invisible to customers. Refactors, dependency bumps, CI and test changes go in no marketing output.

Then tier the visible changes as in [launch-strategy.md](launch-strategy.md):

| Tier | Typical changes | Output |
|---|---|---|
| Major | A new capability or plan, a big workflow change | Changelog, blog post, email, social, in-app |
| Medium | A new integration, a visible UX gain, speed customers can feel | Changelog, a targeted email or in-app note, one social post |
| Minor | Fixes, polish, small additions | Changelog only, batched |

Several medium changes on one theme ("five improvements to reporting") can make one major story.

## Ground every claim in the change

- Say what it does, not what it might do for someone. "Exports now include custom fields", not "unlock deeper insights".
- Use numbers only from the change itself (a benchmark in the pull request, a measured speedup). Never invent customer results, adoption or impact.
- If the pull request says it is partial ("phase 1", "first step"), the announcement says so.
- Credit the customer who asked for it when the team does that and the customer agreed.

## Marketing that just became wrong

Every change can make an existing claim false: a new limit, a renamed plan, a removed integration, a price change. Check the site, docs, comparison pages and ads for statements the change contradicts. Run this on a schedule as a claim-drift check ([loops-operating.md](loops-operating.md)).

New capabilities also open new search demand. A new integration may deserve its own page ("product plus tool integration"), and a new feature can win queries or comparisons it could not before. Add those to the content backlog ([content-strategy.md](content-strategy.md), [competitors-comparison-pages.md](competitors-comparison-pages.md)).

## Weekly digest format

```markdown
## Shipped: [date range]

### For customers
- [Major] You can now ... (PR #123)
- [Medium] You can now ... (PR #130)
- [Minor] Fixed ... (PR #131, #134)

### Changelog entry
## [version or date]
### Added
- [customer-facing description]
### Changed
- [...]
### Fixed
- [...]

### Drafts
- Blog post: [working title], [angle], [who it is for]
- Email: [subject options], segment: [segment]
- Social: [one post per major or medium change, built on its most useful detail]
- In-app: [message and where it appears]

### Pages to update
- [page]: [statement that is now wrong or incomplete]

### New content opportunities
- [query or comparison the change makes winnable]
```

Use the Keep a Changelog headings (Added, Changed, Deprecated, Removed, Fixed, Security) so the log stays scannable over years ([../ship-it/release-versioning-changelog.md](../ship-it/release-versioning-changelog.md)).

## Writing the drafts

- Changelog. One customer-facing line per change, in past or present tense, with a docs link for anything not obvious.
- Blog post, major tier only. The problem the customer had, what changed, how to use it with screenshots, and who it is for ([copy-frameworks.md](copy-frameworks.md)).
- Email. Lead with the change for that segment and one call to action that opens the feature ([lifecycle-email-strategy.md](lifecycle-email-strategy.md)).
- Social. One concrete detail per post, with a screenshot or a ten-second clip of the feature working ([social-post-formats.md](social-post-formats.md)).

Drafts are staged for a person to review and send. Nothing in this workflow publishes by itself.

## Related

- [launch-strategy.md](launch-strategy.md), feature announcement, how much noise each tier gets.
- [loops-operating.md](loops-operating.md), claim drift, the recurring check for stale claims.
- [../ship-it/release-versioning-changelog.md](../ship-it/release-versioning-changelog.md), changelog, versions and release notes.
- [../work-writing/change-announcements.md](../work-writing/change-announcements.md), product updates, announcing changes to people.
