# Commits and commit messages

How to turn finished work into small, reviewable commits, stage only what belongs, scan for secrets, and write messages in Conventional Commits or the repo's own style, terse when the diff speaks for itself.

Keywords: commit, commit message, conventional commits, atomic commit, git add, staging, staged diff, partial staging, 50/72 rule, imperative mood, breaking change, footer, trailer, co-authored-by, fixup, autosquash, revert, commit splitting, bisectable, secret scan, gitignore, 커밋, 커밋 메시지, 커밋 분리, 스테이징, 컨벤셔널 커밋, 브레이킹 체인지, 커밋 규칙

## When to open this

- You are about to commit, or someone asks for a commit message.
- The working tree holds a mix of changes that should become several commits.
- Someone asks for terse, short or conventional commit messages.

Commit only when the request asks for it. Otherwise stop at a clean, verified tree and say what is ready. Branch first if you are on the default branch, see [branching-and-worktrees.md](branching-and-worktrees.md).

## Commit early, commit often

Treat each commit as a save point. Work in slices. Build one slice, test it, verify it, commit it, then start the next. A long stretch of uncommitted edits is one mistake away from a lost afternoon, and it ends as one giant commit nobody can review or revert.

The save point loop.

1. Make one change.
2. Run the tests that cover it.
3. Green, so commit and continue.
4. Red, so go back to the last commit for the files you changed in this slice (`git restore <path>` for each, or `git stash` to keep them aside) and investigate. A blanket `git reset --hard` also throws away anything else uncommitted in the tree, including work that is not yours. Treat it as destructive, see [destructive-command-guardrails.md](destructive-command-guardrails.md).

You never lose more than one slice this way.

## One logical change per commit

Each commit does one thing and leaves the project working.

```text
# Good, each commit stands alone
a1b2c3d Add task creation endpoint with validation
d4e5f6a Add task creation form component
b7c8d9e Connect form to API and add loading state
f1e2d3c Add task creation tests

# Bad, everything in one
x1y2z3a Add task feature, fix sidebar, update deps, refactor utils
```

Keep these apart, each in its own commit and ideally its own PR.

- A refactor and a feature. Refactor first, then the feature on top. A tiny rename inside a feature commit is fine when a reviewer would not trip over it.
- A formatting pass and a behavior change. Formatting noise hides the real diff.
- Each dependency bump.
- A migration, which may stand alone so it can be reverted or reordered.

## Splitting a messy tree into commits

1. Read `git status` and `git diff`. Separate your changes from ones that were already there or belong to someone else. Never commit someone else's work in progress unless asked.
2. Group the changes. Put each piece of logic with its tests, its config or route wiring, its views and the docs it changed. A change under about 50 lines across fewer than four files can be one commit.
3. Order the groups so each commit builds and passes alone, dependencies first. Infrastructure and shared helpers, then models and services, then controllers and views, then wiring. No commit may import code that only a later commit adds. A history like this can be bisected, see [../root-cause/bisecting.md](../root-cause/bisecting.md).
4. Stage one group by name and commit it. Repeat.
5. Leave release bookkeeping for last. The version file, the changelog entry and the follow-up list go in one final commit after the code, see [release-versioning-changelog.md](release-versioning-changelog.md).
6. Never create an empty commit. If everything is already committed, move on.

### Staging part of a file

`git add -p` is interactive, so an agent cannot drive it. Stage selected hunks through a patch instead.

```bash
git diff -- src/app.ts > /tmp/all.patch     # every hunk of the file
# edit a copy so it keeps only the hunks for this commit
cp /tmp/all.patch /tmp/part.patch
git apply --cached --check /tmp/part.patch   # dry run against the index
git apply --cached /tmp/part.patch           # stage just those hunks
git diff --staged -- src/app.ts              # confirm
```

Keep the `diff --git`, `---` and `+++` header lines and whole hunks. If you cut lines out of a hunk, fix its `@@` line counts, or generate the diff with `-U0` and apply with `--unidiff-zero`. Checked with git 2.55. When hunks are tangled, it is often simpler to commit the whole file in the group where most of it belongs and say so in the message.

## Before every commit

1. Stage by name, `git add <path>`. Never `git add -A` or `git add .` blind. Untracked files you did not create stay out.
2. Read the staged diff in full, `git diff --staged`. Look for debug prints, commented-out code, temp files, stray formatting and files that are not part of this commit.
3. Scan the staged diff for secrets. Both commands were checked with git 2.55.

```bash
# files whose staged changes mention a secret word (any output means look closer)
git diff --staged -i -G'password|secret|api[_-]?key|token|private key' --name-only

# the added lines themselves, with the word highlighted
git diff --staged -U0 | grep -inE '^\+.*(password|secret|api[_-]?key|token|private key|BEGIN [A-Z ]*PRIVATE KEY)'
```

   `-i` makes `-G` ignore case. Without it, `Password` and `API_KEY` are missed. Also check the file list for `.env`, `*.pem`, `*.key`, `*.p12`, `id_rsa` and credential JSON. A hit is not always a secret, so read each one. A real secret that already reached a remote is compromised. Rotate it first, then clean the history, which is a history rewrite and needs a yes.
4. Run the project's checks for what you touched, tests, lint and type check, with the project's own commands. See [../verify-work/verification-gate.md](../verify-work/verification-gate.md). Never commit a failing test.
5. Let the hooks run. Never pass `--no-verify` or skip signing unless the user asked. A failing hook is a real failure. Fix its cause. See [pre-commit-hooks.md](pre-commit-hooks.md).

### Generated and ignored files

- Commit generated files only when the project expects them, such as a lockfile or a migration file the framework generated.
- Never commit build output (`dist/`, `build/`, `.next/`), dependencies (`node_modules/`), local environment files (`.env`, `.env.local`), keys (`*.pem`) or personal editor settings (`.vscode/settings.json` unless the team shares it).
- A project with no `.gitignore` gets one before the first real commit. Cover at least `node_modules/`, `dist/`, `.env`, `.env.local` and `*.pem`, plus the stack's own build and cache folders.
- Watch for line ending and file mode changes in the diff. On Windows, `core.autocrlf` can turn every line of a file into a change. A whole-file diff with no visible edit is usually that.

## Writing the message

Follow the convention you see in `git log --oneline -30` first. Look at the subject shape, the capitalization after the colon, the scopes in use and whether bodies are common. Without a clear convention, use Conventional Commits.

### Conventional Commits shape

```text
<type>(<scope>): <summary>

<body: why, wrapped at 72>

<footers>
```

- Types. `feat` new behavior, `fix` a bug fix, `refactor` neither fixes nor adds, `perf` faster, `docs` docs only, `test` tests only, `chore` tooling and housekeeping, `build` build system or dependencies, `ci` pipeline config, `style` formatting with no logic change, `revert` undoing an earlier commit.
- Scope is optional. Use a short module or area name the repo already uses, such as `api`, `auth`, `ui`. Leave it out when it would only restate the file name.
- The `feat` type maps to a minor version, `fix` to a patch, and any breaking change to a major. Release tooling reads this, see [release-versioning-changelog.md](release-versioning-changelog.md).

### The summary line

- Imperative mood. "add", "fix", "remove", not "added", "adds" or "adding". A good test is that it completes the sentence "If applied, this commit will ...".
- About 50 characters when you can, never over 72. Long subjects get cut off in `git log --oneline`, in GitHub's list views and in email.
- No closing period.
- Match the repo's capitalization after the colon. Conventional Commits does not fix it.
- Say what changes for the code or the user, specific enough to tell apart from its neighbors. "fix(auth): reject expired refresh tokens" beats "fix bug" or "update auth.ts".

### The body

Skip the body when the summary says it all. Add one when the why is not obvious from the diff, and always for these four, whatever their size.

- A breaking change, with how to migrate.
- A security fix, with what was exposed and to whom, at the level of detail the project's disclosure policy allows.
- A data migration, with what it changes and whether it can be reversed.
- A revert, with why the original had to go.

Rules for the body.

- A blank line after the summary.
- Wrap at 72 characters.
- Explain why and any non-obvious how. The diff already shows what.
- Bullets use `-`, not `*`.
- Name the tradeoff or the rejected option when a reader would wonder about it.

### Footers and trailers

Footers go in one block at the very end, after a blank line, one per line in `Token: value` form.

- Issue references. `Closes #42` or `Fixes #42` closes the issue when the commit lands on the default branch. `Refs #17` links without closing.
- Breaking change. Put `!` after the type or scope and add a `BREAKING CHANGE:` footer that says what broke and how to migrate. `BREAKING-CHANGE:` with a hyphen means the same in Conventional Commits, and git's own trailer parser only recognizes the hyphen form, since trailer keys cannot contain spaces (checked with `git interpret-trailers --parse`).
- `Co-authored-by: Name <email>` credits a co-author. Attribution and co-author trailers follow the user's and the repo's rules. Add an AI attribution trailer only when the user's or the repo's rules ask for one.
- `git commit --trailer "Refs: #17"` appends a trailer to the existing footer block. If the last paragraph is not already a trailer block, git starts a new one.

Several `-m` flags make separate paragraphs, which is the easiest way to write a body from a command line.

```bash
git commit -m "feat(api)!: rename /v1/orders to /v1/checkout" \
  -m "The mobile client already calls it checkout, and two names for one
resource kept confusing new integrators." \
  -m "BREAKING-CHANGE: clients on /v1/orders must move to /v1/checkout.
Refs: #17"
```

For a long message, write it to a file and use `git commit -F <file>`, which avoids shell quoting problems.

### What never goes in

- "This commit does", "I", "we", "now", "currently". The diff and the date say those.
- "As requested by". Use a `Co-authored-by` trailer when credit is due.
- Internal tracker noise the reader cannot resolve, unless the repo's convention asks for ticket ids.
- Emoji, unless the project's convention uses them.
- The file name, when the scope already names the area.
- Messages like "fix", "update", "misc", "wip".

### Examples

A new endpoint with a reason worth keeping.

```text
feat(api): add GET /users/:id/profile

Mobile client needs profile data without the full user payload
to cut bandwidth on cold-launch screens.

Closes #128
```

A breaking change.

```text
feat(api)!: rename /v1/orders to /v1/checkout

BREAKING CHANGE: clients on /v1/orders must migrate to /v1/checkout
before 2026-06-01. The old route returns 410 after that date.
```

Validation with its reason.

```text
feat: add email validation to registration endpoint

Stops malformed addresses from reaching the database. Uses the
same schema validation at the route handler as auth.ts does.
```

A revert. git writes `Revert "<subject>"` and the reverted hash. Add the why yourself.

```text
Revert "feat(api)!: rename /v1/orders to /v1/checkout"

This reverts commit 08daf09e.

Two partner integrations still call /v1/orders and were not in the
migration notice. Restore the route until they move.
```

Separate concerns, as two commits.

```bash
git commit -m "refactor: extract validation logic to shared utility"
git commit -m "feat: add phone number validation to registration"
```

## Terse style

When someone asks for terse or compressed messages, keep the same format and cut everything the diff already says.

- Subject only when it is self-explanatory, such as `fix(ui): close modal on escape`.
- No filler words, no restating, no narration of the steps you took.
- The why still gets its body line when it is not obvious, and the four mandatory body cases above keep their body. Never compress a breaking change, a security fix, a migration or a revert into a subject alone. Whoever debugs it later needs the context.
- When asked only for a message, give it as a code block ready to paste. Do not stage, commit or amend unless the request also asks for that.

Terse applies to the message. Chat style compression never reaches commit messages, see [../handoff/terse-registers.md](../handoff/terse-registers.md).

## Fixing a commit you just made

- Not pushed yet. `git commit --amend` for the last commit. For an older one, commit the fix with `git commit --fixup=<sha>` and fold it in with `git rebase --autosquash <base>`. With git 2.44 or later `--autosquash` works without `-i`. On older git, `GIT_SEQUENCE_EDITOR=: git rebase -i --autosquash <base>` accepts the plan without opening an editor. Both checked with git 2.55.
- Already pushed. Prefer a new commit over an amend, and `git revert <sha>` over a reset. Rewriting pushed history needs a yes, see [destructive-command-guardrails.md](destructive-command-guardrails.md).
- Do not squash a clean series into one commit to tidy up. Logical commits keep reverts and bisects clean. Squash only when the repo merges that way or the user asks.

## Change summary for the report

After a set of commits, give the reader a map. It shows scope discipline and surfaces wrong assumptions early.

```text
Changes made
- src/routes/tasks.ts: validation middleware on POST
- src/lib/validation.ts: TaskCreateSchema

Left alone on purpose
- src/routes/auth.ts: same validation gap, out of scope
- src/middleware/error.ts: error format could improve, separate task

Concerns
- The schema rejects extra fields. Confirm that is wanted.
- Adds zod as a dependency (already in package.json)
```

The "left alone" part matters most. It proves you did not wander into unrelated renovation.

## Headless defaults

| Question | Default |
|---|---|
| Commit at all | Only if the request asks. Otherwise leave a clean, verified tree and list what is ready |
| No convention in `git log` | Conventional Commits, lower case after the colon |
| One commit or several | Several when the groups above apply, one when under about 50 lines in fewer than four files |
| Unknown files in the tree | Leave them unstaged and name them in the report |
| Attribution trailer | Only what the user's or the repo's rules ask for |

State each default you used in the report.

## Common mistakes

- Committing everything at the end as one commit.
- `git add .` that picks up a `.env`, a log file or someone else's edits.
- A secret scan that runs without `-i` and misses upper case keys.
- A body that narrates the diff instead of the reason.
- A breaking change with no `!`, no footer, or no migration path.
- Mixing a formatter run into a behavior change.
- Skipping a hook because it is slow or failing.

## Related

- [branching-and-worktrees.md](branching-and-worktrees.md) shares "branch". Create the branch before the first commit.
- [pull-requests.md](pull-requests.md) shares "squash". How commits become a PR and how the PR title relates to them.
- [release-versioning-changelog.md](release-versioning-changelog.md) shares "conventional commits". How commit types drive the version and the changelog.
- [pre-commit-hooks.md](pre-commit-hooks.md) shares "hooks". What runs at commit time and how to treat a failure.
- [destructive-command-guardrails.md](destructive-command-guardrails.md) shares "reset". Amend, reset and rebase on pushed work need a yes.
- [../root-cause/bisecting.md](../root-cause/bisecting.md) shares "bisectable". Why each commit must build alone.
- [../code-review/requesting-review.md](../code-review/requesting-review.md) shares "commit message". What a reviewer needs from the description.
- [../handoff/terse-registers.md](../handoff/terse-registers.md) shares "terse". Why chat compression never reaches commit messages.
