# Contributing

## Branch and merge flow

1. Branch from `main`. Name it `feat/<topic>`, `fix/<topic>`, `docs/<topic>`, `build/<topic>`, `ci/<topic>` or `chore/<topic>`.
2. Open a pull request. The PR title follows the convention below, because it becomes the commit subject on `main`.
3. Pull requests are squash merged. `main` gets one commit per PR, so the commits on the branch can be rough. The PR title and description are what survive.
4. The head branch is deleted after merge.

## Commit and PR title convention

Format is `type(scope): subject`.

- `type` is one of `feat`, `fix`, `docs`, `build`, `ci`, `chore`, `refactor`, `test`.
- `scope` is optional. It names the area, such as `skills`, `cli`, `docs`, or one skill like `dispatch`.
- `subject` is lowercase, imperative, no period at the end, under 72 characters. It says what the change does.
- Write it as a full clause. `add a handoff skill for saving session state`, not `handoff skill`.
- No body unless the subject cannot carry the reason. No generated descriptions, no trailers, no co-author lines.
- GitHub appends the PR number to the squash commit. Do not type it yourself.

## Adding or changing a skill

A theme becomes a skill when at least two well-known skill sets cover it. A skill here merges what those sets agree on, in this repository's own words.

1. Create `skills/<name>/SKILL.md`. The frontmatter `name` equals the folder name. The `description` stays under 1024 characters and says what the skill does and when to use it.
2. Keep the body short and in plain words. Steps in order, then rules.
3. Add a row to the skill tables in `README.md` and `README-ko_kr.md`, and to both tables in `docs/sources.md`.
4. Say in the PR which sets and skills the change was merged from.

## Pull request description

Three short parts in plain text.

- What changed
- Which sources it came from, for skills
- How it was checked. A command you ran, a file you opened, a render you looked at
