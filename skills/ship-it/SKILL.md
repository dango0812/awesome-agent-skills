---
name: ship-it
description: Take finished work to a clean commit, pull request or release. Use when asked to commit, push, open a PR, merge or release. Covers pre-flight checks, commit and PR wording, docs and changelog, and stopping before destructive commands.
---

# ship-it

Shipping is a checklist. Skipping a line is how broken code lands.

## Pre-flight

1. Work on a branch, never directly on the default branch.
2. Bring in the latest base. Resolve conflicts, then run the tests again.
3. Run the full checks. Tests, types, lint, build. See `verify-work`.
4. Read the diff once more. See `code-review`. Remove debug code, stray files and secrets.
5. Confirm the diff does what the plan said, no more and no less.

## Commit

- One logical change per commit.
- Follow the convention of the repo. Without one, use `type(scope): subject`, imperative, under 72 characters, saying what the change does.
- A body, when one is needed, says why. The diff already shows what.
- Stage files by name. Never add everything blind.

## Pull request

- The title follows the same convention as commits.
- The body says what changed, why, and how it was tested, with the commands and their results. Point out what the reviewer should look at first, and link the issue.
- Keep it small. A PR that does two things becomes two PRs.
- Wait for CI. A red run is yours to fix before you ask for review.

## Docs and release

- Update the README, docs and examples that the change made wrong.
- Add a changelog line written for users. What they can do now, or what stopped breaking.
- Bump the version by the rule of the project.

## Stop and ask first

Force push, history rewrite, hard reset, deleting branches or files outside the task, dropping tables, a production deploy, and anything else that cannot be undone. Say what the command will destroy and wait for a yes.

## After merge

Delete the branch and confirm the default branch is green. Write follow-ups as issues instead of leaving TODO comments.
