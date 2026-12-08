# Contributing

## Branch and merge flow

1. Branch from `main`. Name it `feat/<topic>`, `fix/<topic>`, `docs/<topic>`, `build/<topic>`, `ci/<topic>` or `chore/<topic>`.
2. Open a pull request. The PR title follows the convention below, because it becomes the commit subject on `main`.
3. Pull requests are squash merged. `main` gets one commit per PR, so the commits on the branch can be rough. The PR title and description are what survive.
4. The head branch is deleted after merge.

Direct pushes to `main` were only used to bootstrap the repository. Everything after that goes through a PR.

## Commit and PR title convention

Format is `type(scope): subject`.

- `type` is one of `feat`, `fix`, `docs`, `build`, `ci`, `chore`, `refactor`, `test`.
- `scope` is optional. It names the area, such as `skills`, `install`, `docs`, or one skill like `autoresearch`.
- `subject` is lowercase, imperative, no period at the end, under 72 characters. It says what the change does.
- Write it as a full clause. `add the nanochat skill for the parent training harness`, not `nanochat skill`.
- No body unless the subject cannot carry the reason. No generated descriptions, no trailers, no co-author lines.
- GitHub appends the PR number to the squash commit, like `feat(skills): add the nanochat skill (#12)`. Do not type it yourself.

Examples from this repository:

```
feat(skills): add the mlx fork of autoresearch with the rigor gate
docs: add a skill map diagram of sources, skills and extensions
build: add an install script that links skills into ~/.claude/skills
```

## Adding a skill

1. Create `skills/<name>/SKILL.md`. The frontmatter `name` equals the folder name. The `description` stays under 1024 characters and says what the skill does and when to use it.
2. Long material goes in `references/`, helper code in `scripts/`. Link both from `SKILL.md` by relative path.
3. Add the skill to the tables in `README.md`, including a row in "What came from where".
4. Say in the PR which source material the skill was written from.

## Pull request description

Three short parts in plain text.

- What changed
- Which source it came from, for skills
- How it was checked. A command you ran, a file you opened, a render you looked at
