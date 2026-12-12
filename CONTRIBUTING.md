# Contributing

## Branch and merge flow

1. Branch from `main`. Name it `feat/<topic>`, `fix/<topic>`, `docs/<topic>`, `build/<topic>`, `ci/<topic>` or `chore/<topic>`.
2. Open a pull request. The PR title follows the convention below, because it becomes the commit subject on `main`.
3. Pull requests are squash merged. `main` gets one commit per PR, so the commits on the branch can be rough. The PR title and description are what survive.
4. The head branch is deleted after merge.

## Commit and PR title convention

Format is `type(scope): subject`.

- `type` is one of `feat`, `fix`, `docs`, `build`, `ci`, `chore`, `refactor`, `test`.
- `scope` is optional. It names the area, such as `skills`, `plugin`, `cli`, `docs`, or one card like `slides`.
- `subject` is lowercase, imperative, no period at the end, under 72 characters. It says what the change does.
- Write it as a full clause. `add a handoff card for saving session state`, not `handoff card`.
- No body unless the subject cannot carry the reason. No generated descriptions, no trailers, no co-author lines.
- GitHub appends the PR number to the squash commit. Do not type it yourself.

## Adding or changing a card

Only `dispatch` is a skill. Everything else is a card in `plugin/skills/dispatch/library`. A theme becomes a card when at least two well-known skill sets cover it. A card merges what those sets agree on, in this repository's own words.

1. Create `plugin/skills/dispatch/library/<name>.md`. Line 1 is `# <name>` and line 3 is a one line description.
2. Start with a `## Core` section of four to six rules that fits in the first twelve lines. A supporting card is read only that far.
3. Add the sections after it. Keep them short and in plain words.
4. Add a row to the table in `plugin/skills/dispatch/SKILL.md` with the roles and what to pick the card for. Keep the Core rules in the card itself. SKILL.md must stay under 20,000 characters, because a longer skill is cut off when Claude Code attaches it again after a compaction. Roles are planner, developer, reviewer, designer, writer, presenter, analyst and marketer.
5. Add a row to the skill table and the merge table in `docs/sources.md`, and to `plugin/README.md`.
6. Run `npm test`. It checks that the cards, the pick table and the skill lists carry the same names, and that the skill count and size in the readmes are current.
7. Say in the PR which sets and skills the change was merged from.

Keep only Markdown, JSON and images in the `plugin` folder. The one exception is a hook script in `plugin/skills/dispatch/hooks`, such as `find-topics.mjs`, which finds the topic files that best match each request, or `require-topics.mjs`, which asks once for a topic file that fits the kind of file before a change, for the panel seats to run as subagents, and for any topic before the end of a request. They live in the skill folder so an install that copies only the skill gets them too, and `plugin/hooks/hooks.json` points at them. A hook script must run with plain Node, let the request go on when it fails, and have a test in `test/`.

## Pull request description

Three short parts in plain text.

- What changed
- Which sources it came from, for cards
- How it was checked. A command you ran, a file you opened, a render you looked at
