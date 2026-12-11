# Pull requests

How to open or update a pull request that a person can judge in a minute, with a plain title, a body that shows what changed and proves it, an honest risk section, safe publishing through the gh CLI, and stacked PRs when the change is too big for one.

Keywords: pull request, pr, merge request, mr, pr body, pr description, pr template, pr title, draft pr, gh pr create, gh pr edit, stacked prs, stacked diffs, split pr, blast radius, before and after, closes issue, merge strategy, squash merge, 풀 리퀘스트, pr 본문, pr 설명, pr 템플릿, 스택 pr, 머지 리퀘스트, 드래프트, pr 쪼개기

## When to open this

- The request asks you to open, write or update a PR, or to write a PR description.
- A change is too big for one review and needs splitting or stacking.

Open or update a PR only when the request asks for it. Before you do, the branch must be clean and verified, see [ship-preflight.md](ship-preflight.md) and [verify-and-push.md](verify-and-push.md). How to prepare a change for a reviewer and what a reviewer needs from you is in [../code-review/requesting-review.md](../code-review/requesting-review.md). This file covers the PR itself.

## 1. Find the PR that may already exist

One branch, one PR. A second PR for the same branch splits the review and the history.

```bash
gh pr list --head "$(git branch --show-current)" --state open --json number,url,title,isDraft
gh pr view --json number,url,state,isDraft,baseRefName,title    # PR of the current branch
```

If one is open, update it (section 6). If the lookup errors or matches more than one, stop and report. Look again right before you publish, since another run may have opened one in the meantime.

## 2. Push the branch

`git push -u origin <branch>`. If the push is rejected, the remote moved. Fetch and look. Never force push to fix it without a yes, see [destructive-command-guardrails.md](destructive-command-guardrails.md).

## 3. The title

Look at how this repo titles PRs first.

```bash
gh pr list --state merged --limit 20 --json title -q '.[].title'
```

- When the repo squash merges, the PR title becomes the commit subject on the base. Then follow the commit convention, see [commits-and-messages.md](commits-and-messages.md).
- Some repos prefix the version this PR releases, such as `v1.7.1 Stop the sync job from hitting the rate limit`. Follow that only where the repo already does it, and update the prefix when the version changes.
- Whatever the shape, the words after any prefix say what changed for someone using the project, in everyday words. Name what they get, not the mechanism. "Stop duplicate emails after a retry" beats "Add idempotency key to mailer job".
- An issue or ticket code, if the repo wants one, goes at the end in parentheses. No coined in-house terms, lane names or reviewer names in the title.
- Short. Under about 70 characters.

Sources differ here. One wants the commit convention, one wants plain words with a version prefix. The repo's own history decides. With no history, use the commit convention, since squash merges make it the commit subject anyway, and keep the summary in plain user words.

## 4. The body

If the repo has a PR template (`.github/pull_request_template.md`, `.github/PULL_REQUEST_TEMPLATE/`, or `docs/pull_request_template.md`), it wins. Fill every section it has, and add the parts below only where the template leaves room.

The front of the body is for people. Open with at most three plain lines, about 600 characters in all, with no heading above them.

1. What changed for someone using the project.
2. Why, the user-visible benefit or the goal it serves.
3. What the reader has to do, or "Nothing to do."

Everything else goes under `##` headings, each fact said once. Machine-read lines, tracker codes and long logs go last, in a collapsed block or behind a link.

### Template

```markdown
<What changed for a user.> <Why it matters.> <What the reader must do, or "Nothing to do.">

## What changed
<The problem in the user's words, what they hit or asked for. Then the fix and
what they get now. Then the themes of the branch. Never a commit list.>

<The smallest picture that makes the change clear. See "Showing the change".>

## Evidence
Before: <failing test, wrong output, or screenshot>
After: <passing test, right output, or screenshot>
Commands run:
- [x] `npm test` 212 passed, 0 failed
- [x] `npm run lint` clean

## Risk
Door: <two-way, a revert undoes it | one-way, and why>
Blast radius: <what else it touches, and the one fact that makes that safe,
with how you know it: read the code at file:line, walked the failure path,
ran a script, reproduced it>
Review first: <the file or decision that matters most>

## Not done
<Follow-ups and known limits, each with where it is tracked.>

Closes #123
```

### Sections to add when they apply

| Section | Add when | What it holds |
|---|---|---|
| Test coverage | You audited or added tests | Tests before and after, new paths covered, gaps left with the test you propose for each |
| Review | A pre-merge review ran | Findings in plain words, or "No issues found". Link long output, do not paste it |
| Review bot comments | A review bot commented | Each comment with its outcome, fixed, false positive, or already fixed |
| Scope | You checked the diff against the plan | "Scope check clean", or each drift and creep item |
| Plan completion | There is a plan | Items done, items deferred and why |
| Verification | You ran the plan's checks | Counts of pass, fail, blocked and not run, with reasons. Unavailable is never a pass |
| Documentation | Docs were audited | Updated, current, or blocked with the owner's named exception. See [documentation-release.md](documentation-release.md) |
| Follow-ups | Items were completed or created | What closed, what was added and where |

The background for scope, plan and verification lines is in [../code-review/spec-and-plan-conformance.md](../code-review/spec-and-plan-conformance.md). Triage of review bot comments is in [../code-review/receiving-review.md](../code-review/receiving-review.md).

### Writing rules

- Lead with the problem as the user met it, then the fix. "Users saw two receipts after a retry. The mailer now skips a send it already made." Not "Adds idempotency key, wires retry handler, updates tests."
- No inventory and no commit list. The commits tab already has those.
- Use the project's own domain words. If the repo has a glossary file, use its terms.
- Skip preambles and keep prose brief.
- Admit known limits in "Not done". A reviewer trusts a PR that says what it does not do.
- Wrap quoted tool or review bot output in a fenced block, so it reads as a quote.
- Never put the details of a security finding (path, line, how to exploit) into the body of a public repo. Say a security issue was found and fixed or tracked privately, and give the details through the project's private channel.

### Showing the change

Pick the smallest view that makes the point. One is usual, two is fine, more is rare. Put each picture next to the sentence it supports, and keep only the calls, files, props and states the reader needs.

Logic as pseudocode.

```text
on(save)
  if content is unchanged
    return cached result
  write new content
  return fresh result
```

Runtime flow as a call tree.

```text
submitForm
  createSession
    persistPrompt
    launchAgent
  navigateToSession
```

UI structure as a component tree, with the state and module boundaries that matter.

```text
<SessionPage> (apps/web/src/routes/session.tsx)
  useSessionEvents()
  <SessionToolbar>
    <RunSkillButton> (packages/ui)
```

A broad refactor as a shallow file tree.

```text
src/
  commands/     parses user actions
  sessions/     owns session state
  transport/    sends API requests
```

Interaction between parts as a Mermaid sequence diagram, which GitHub renders.

```mermaid
sequenceDiagram
    participant User
    participant UI
    participant Daemon
    User->>UI: choose command
    UI->>Daemon: send expanded prompt
    Daemon-->>UI: stream result
```

A `diff` block when the surrounding shape already exists and the point is what moves. Match the shape to the topic.

```diff
 submitForm
   createSession
     persistPrompt
+    expandSkillMention
     launchAgent
-  navigateToSession
+  navigateToSession
+    subscribeToEvents
```

```diff
 src/
   commands/
+    show-me.ts       expands the slash command
-  transport.ts
+  transport/
+    client.ts
+    stream.ts
```

```diff
 on(save)
-  write content
+  if content is unchanged
+    return cached result
+  write new content
+  invalidate cache
```

The whole block, when most of it is new, when cutting context would hide ownership or order, or when the reader needs a target shape to copy.

### Evidence

Show a before and an after.

- Screenshots are the strongest evidence for a visual change. Capture the base and the branch at the same size and state. Put a one-line caption under each saying what changed and why, and a short text version for readers who cannot see the image. Never capture secrets or personal data in a screenshot.
- Execution output is next best. The exact test that failed before and passes now, or the command output before and after. Pseudocode for the test is fine when the test itself is long.
- For a command line change, save the output of a command you already run, at the base and on the branch. Never run a command with side effects just to make a picture.
- With no visible surface, show the source section or the test output that best proves the change.
- On a private repo, prefer text evidence over uploaded images unless the owner is fine with images there. An image upload that fails never blocks the PR. Use the text version and say the image is missing.

The gh CLI has no command to upload an image into a PR body. Images go in through the web editor, or as files committed to the branch and linked (not verified when this was written, since gh was not available).

### Risk, door and blast radius

- Door. A two-way door can be walked back. A revert undoes it, nothing outside the code changed. A one-way door cannot. A data migration that drops a column, a published package version, an email sent to users, a public API removed. Say which, and for one-way doors say why it is still the right call.
- Blast radius. What else the change can affect. Callers, consumers of an API, generated files, other services, mobile layouts, layout shift, other hosts. Think through every path, then name the one fact that makes it safe and how strong your evidence for that fact is. A read of the code at `file:line` is weaker than a walked failure path, which is weaker than a script you ran, which is weaker than a reproduction.

### Linking issues

- `Closes #N` (or `Fixes`, `Resolves`) closes the issue when the PR merges into the default branch. Use it only when every acceptance criterion of that issue is done and verified.
- Partial delivery uses "Linked to #N" with the remaining work named, and "Close #N by hand after the follow-up lands." Never auto-close an issue the PR does not finish.
- Never guess an issue number from a branch name. Link the issues the request or the plan names.
- Follow-up findings and deferred items reference issues without a closing keyword.

## 5. Publish a new PR

Write the title and the body to files with your file tool, then pass the files. That avoids shell quoting and keeps the exact bytes you reviewed.

```bash
gh auth status                                         # logged in?
gh repo view --json visibility -q .visibility          # PUBLIC means anyone can read the body
gh pr create --base <base> --title "$(cat .git/pr-title.txt)" --body-file .git/pr-body.md
```

Notes on the command. The gh flags here come from the gh manual and were not run here, since gh was not available when this was written.

- `--draft` opens it as a draft. Use a draft when a blocking finding is still open, or when the request asked for one. The owner marks it ready after deciding on the open items.
- `--head <branch>` is needed only when the current branch is not the one to propose.
- `--fill` takes the title and body from the commits. Use it only for a one-commit PR with a good message.
- `--reviewer` and `--label` follow the repo's habits. Do not add reviewers unasked.
- Keeping the drafts under `.git/` keeps them out of commits. Delete them after posting.

Before posting, scan the body file like a staged diff for secrets, tokens, internal hostnames and personal data, see [commits-and-messages.md](commits-and-messages.md). On a public repo the body is world-readable from the moment it posts.

If gh is missing, not logged in, or the remote is not GitHub, print the error, the branch, the remote URL, and the title and body files so a person can post it. The code is already pushed, so this is not a failure of the work, but never report a PR that was not created. GitLab's CLI `glab mr create` follows the same pattern with its own flags (not verified here).

## 6. Update an existing PR

1. Read the live body first, `gh pr view <n> --json body -q .body`.
2. Keep any section a person wrote. Replace only sections an earlier run of yours wrote, and only when they are stale.
3. Write the new body to a file, then post it. `gh pr edit <n> --body-file .git/pr-body.md`, and `--title "<new title>"` if the title changed.
4. Read the body back to confirm it posted. If the live body changed between your read and your write, stop and report rather than overwrite someone's edit.
5. Draft state. A draft you opened early, with no open blocking finding, can be marked ready with `gh pr ready <n>` unless the request asked for a draft. With an open blocking finding, leave it a draft and say which finding. A PR that is already ready and gains an open blocking finding needs the owner's decision before you publish over it.

## 7. Size and splitting

Thresholds for review size are in [../code-review/review-procedure.md](../code-review/review-procedure.md). Roughly, about 100 changed lines is easy, about 300 is fine for one logical change, and near 1000 it should be split.

Ways to split.

- Stack small PRs, each building on the one below. See below.
- By file group, when parts are independent.
- By layer, shared code first, then its consumers.
- By thin vertical slices, each one working end to end. See [../write-plan/tickets-and-vertical-slices.md](../write-plan/tickets-and-vertical-slices.md).
- Always a refactor apart from a feature, and a formatting pass apart from both.

Whole-file deletions and automated refactors may stay large, since the reviewer only checks intent. Say so in the body.

## 8. Stacked PRs

A stack is a chain of branches, each one PR, each based on the one below. The bottom PR targets `main`, every other PR targets the branch below it, so each diff shows only its own step.

```bash
git switch -c stack/1-schema origin/main     # PR 1, base main
# commit
git switch -c stack/2-api                    # PR 2, base stack/1-schema
# commit
git switch -c stack/3-ui                     # PR 3, base stack/2-api
# commit
gh pr create --base main           --head stack/1-schema ...
gh pr create --base stack/1-schema --head stack/2-api ...
gh pr create --base stack/2-api    --head stack/3-ui ...
```

Keeping it in order.

- Say the place in the stack at the top of each body, "Part 2 of 3. Depends on #41."
- Review feedback on a lower branch. Commit the fix there, then from the top branch run `git rebase --update-refs stack/1-schema`. Git moves every branch in the stack along with it (git 2.38 and later, checked with 2.55). Then push each moved branch. They were rebased, so this push needs `--force-with-lease`, which is allowed on your own stack branches only with the owner's standing yes. See [destructive-command-guardrails.md](destructive-command-guardrails.md).
- Merge bottom up. Never merge a higher PR first, since its base branch then carries unreviewed lower commits into the wrong place.
- After the bottom PR merges with a merge commit, the next PR's base can simply change to `main`, `gh pr edit <n> --base main`.
- After the bottom PR is squash merged, its commits on the next branch no longer match what landed. Replay only the upper commits onto the new base, `git rebase --onto origin/main stack/1-schema stack/3-ui --update-refs`, which moves `stack/2-api` too. Checked with git 2.55. Then change the next PR's base to `main` and push.
- GitHub retargets a PR to the default branch automatically when its base branch is deleted after a merge (not verified here). Check the base on the PR page anyway.
- Keep stacks short, three or four PRs. A long stack waits on its slowest review.

## 9. After it is open

1. Wait for CI. A red run is yours to fix before you ask for review. Read the failing log in full. See [fixing-ci.md](fixing-ci.md).
2. Handle review feedback with [../code-review/receiving-review.md](../code-review/receiving-review.md). Push fixes as new commits, so reviewers can see what changed since their last read.
3. Never merge your own PR unless the user asked. Landing, the readiness gate and the deploy wait are in [land-and-deploy.md](land-and-deploy.md).
4. Merge the way the repo does. Squash makes the PR title and body the single commit on the base, so they must read well as a commit. A merge commit keeps the branch's commits. Rebase merging replays them. With several PRs landing at once, see [../split-work/ready-contract-and-merge-trains.md](../split-work/ready-contract-and-merge-trains.md).
5. Report the PR URL. Never claim a PR that does not exist.

## Headless defaults

| Question | Default |
|---|---|
| Open a PR at all | Only if the request asks. Otherwise push only if asked, and report what is ready |
| Draft or ready | Ready, unless a blocking finding is open or the request said draft |
| Title shape | The repo's merged PR titles, else the commit convention |
| Template | The repo's template, else the one above |
| Images on a private repo | Text evidence only |
| Issue closing keyword | Only for an issue the request named as fixed, and only when fully done |
| Reviewers and labels | None unless the repo's automation or the request adds them |

State each default you used in the report.

## Common mistakes

- Opening a second PR for a branch that already has one.
- A body that lists commits instead of explaining the change.
- "Closes #N" on a partial fix, which closes the issue with work left.
- Pasting a full test log or review transcript into the body.
- Overwriting a section a teammate wrote.
- Passing the body through a shell string and losing backticks or dollar signs to quoting.
- Merging a stack top down.
- Reporting a PR URL that was never created.

## Related

- [../code-review/requesting-review.md](../code-review/requesting-review.md) shares "review". Preparing the change and briefing a reviewer.
- [../code-review/review-procedure.md](../code-review/review-procedure.md) shares "pr size". The size thresholds and how a reviewer reads the diff.
- [commits-and-messages.md](commits-and-messages.md) shares "squash merge". The title often becomes a commit subject.
- [branching-and-worktrees.md](branching-and-worktrees.md) shares "base branch". Finding the base and finishing the branch.
- [release-versioning-changelog.md](release-versioning-changelog.md) shares "version prefix". The version a PR claims and its changelog entry.
- [fixing-ci.md](fixing-ci.md) shares "pr checks". Red checks on the PR.
- [land-and-deploy.md](land-and-deploy.md) shares "merge". What happens after approval.
- [../split-work/ready-contract-and-merge-trains.md](../split-work/ready-contract-and-merge-trains.md) shares "merge queue". Landing many PRs in order.
