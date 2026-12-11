# Writing reference, explanation, how-to and tutorial pages

Templates and rules for each of the four doc types, plus API reference shapes, cross-linking, Markdown conventions, the quality gates and the secret scan to run before docs are committed.

Keywords: reference docs, api reference, api documentation, endpoint reference, explanation doc, how-to guide, tutorial, docs template, cross-links, broken links, markdown conventions, docs quality gate, example secrets, placeholder credentials, 레퍼런스 문서, api 문서, api 레퍼런스, 사용법 문서, 튜토리얼 작성, 설명 문서, 문서 템플릿, 문서 링크 검사, 마크다운 규칙, 문서 품질 점검

## When to open this

You have a plan that says which page types each entity needs (see [technical-docs-planning.md](technical-docs-planning.md)) and you are ready to write. Write reference first, then explanation, then how-to guides, then tutorials. Code doc comments and OpenAPI files are in [../ship-it/documentation-and-adrs.md](../ship-it/documentation-and-adrs.md). Line-level style and tone per page type are in [../plain-writing/docs-style-review.md](../plain-writing/docs-style-review.md).

## Reference

Reference is the foundation. It is factual, complete and taken from the code. It fixes the names every other page uses.

```markdown
# [Entity name]

[One paragraph. What it is, what it does, when you would use it.]

## Interface

[Every public function, command, option or parameter, with its type, default
and constraints. Copy names and types from the code exactly.]

## Options

[Each option with its type, default and effect.]

## Examples

[Two or three real examples that run as written, with real output.]

## See also

[Links to the how-to, the explanation and neighboring reference pages.]
```

Rules.

- Accuracy over elegance. Every claim traces to a line of code. If you are not sure of a detail, read the source again. Never guess.
- Give the type, the default and the constraints. "Accepts a string" is not reference. "Accepts a string of at most 256 characters matching `^[a-z-]+$`" is.
- Examples work when pasted. Prefer real command output and code that compiles or runs.
- Leave out the why. It belongs in the explanation page. Link to it.
- Cover 100 percent of the public surface in scope, including the options nobody uses.

### Function or method entry

```markdown
## create_task(title, description=None, due=None)

Creates a task and returns it with its server ID.

Parameters
- `title` (str). Required. 1 to 200 characters.
- `description` (str, optional). Default `None`.
- `due` (datetime, optional). Must be in the future. Default `None`.

Returns
- `Task`. The created task, with `id` and `created_at` set.

Raises
- `ValidationError` if the title is empty or longer than 200 characters.
- `AuthError` if the caller is not signed in.

Example
    task = create_task("Buy groceries")
    print(task.id)   # prints the new ID, for example 1042
```

### HTTP endpoint page

An API reference answers what a caller needs before the first request and after the first error.

```markdown
## Create a task

`POST /v1/tasks`

Authentication. Bearer token in the `Authorization` header, scope `tasks:write`.

| Field | Type | Required | Default | Notes |
|---|---|---|---|---|
| title | string | yes | | 1 to 200 characters |
| due | string (ISO 8601) | no | null | must be in the future |

Request
    curl -X POST https://api.example.com/v1/tasks \
      -H "Authorization: Bearer your_access_token" \
      -H "Content-Type: application/json" \
      -d '{"title": "Buy groceries"}'

Response 201
    {"id": 1042, "title": "Buy groceries", "due": null}

| Status | Code | When |
|---|---|---|
| 401 | unauthorized | missing or expired token |
| 422 | validation_failed | title empty or too long |
| 429 | rate_limited | over 100 requests a minute, retry after the `Retry-After` header |

Pagination and limits link to the shared pages for them.
```

Shared pages that every API reference needs once. Authentication (how to get and send credentials), errors (the full code list and its shape), rate limits (limits, headers, how to back off), pagination (cursor or page, the parameters, how to tell the last page), versioning, and SDK examples in each supported language that mirror the raw request.

### Commands, flags and config

- A command entry gives the synopsis, every flag with its type and default, the exit codes, and two real runs with their output.
- A config option or environment variable gives its type, default, allowed values, effect, and where it is read in the code. Check each against the place the option is defined.

## Explanation

Explanation answers "why does it work this way?". It is the design rationale.

```markdown
# [Concept or design decision]

[Opening paragraph. The problem this design solves, in terms a smart reader
who has not seen the code would follow.]

## The problem

[What goes wrong without this design. Real failure modes, not abstract risks.]

## The approach

[How the design solves it. A diagram for anything architectural.]

## Trade-offs

[What was given up. Every design gives something up. Name it.]

## Alternatives considered

[What was tried or rejected and why, from code comments, decision records
or commit history.]
```

Rules.

- Lead with the problem, not the solution.
- Draw architecture as a plain-text diagram or Mermaid. Plain-text diagrams can be searched, diff cleanly and render everywhere.
- Name the trade-off explicitly. "We chose X over Y because Z" is the standard to hit.
- Do not repeat reference material. Link to it.
- Only claim alternatives you found evidence for. If nothing records them, say the history does not show what else was considered.

## How-to guide

A how-to serves a reader who knows the basics and wants one task done.

~~~markdown
# How to [do the specific task]

[One sentence. What you will have at the end.]

## Prerequisites

[Exact versions, installed tools, access, and the state the system must be in.]

## Steps

1. [Verb] [specific instruction].

   ```bash
   [exact command]
   ```

   [Expected output, when it is not obvious.]

2. [Next step.]

## Verify

[A command to run, a page to open or a test to pass that proves it worked.]

## Troubleshooting

[Each likely failure, what the reader sees, and the fix. Take them from the
tests and the error handling code.]
~~~

Rules.

- The title starts with "How to". It is how readers find the page.
- Every step is an action. Not "consider whether to enable caching" but "Add `cache: true` to `config.yml`."
- Always include the verify step. The reader should never wonder whether it worked.
- Troubleshooting is required whenever the task can fail.
- Cover at least the top three tasks a user would attempt for each entity that needs how-tos.
- Choose topics from real questions (issues, chat, support tickets, search terms). A topic found only by walking the API belongs in reference.

## Tutorial

A tutorial takes a newcomer from nothing to a working result. It is the hardest type to write and the most valuable.

```markdown
# [What you will build or learn]

[What you will build, why it is useful, and what you will understand by the
end. Concrete, such as "You will build a working X that does Y", never
"This tutorial covers X".]

## What you need

[Tools, versions and prior knowledge, with links to install guides.]

## Step 1. [Set up the foundation]

[Start from a clean state. Show every command. Explain each briefly the
first time it appears.]

## Step 2. [Build the first working piece]

[Reach a visible, working result as early as possible.]

## Step N. [Final step]

## What you built

[What the reader now has and can do. Links to the reference for depth and
to how-to guides for next tasks.]
```

Rules.

- The first working result arrives within three steps. If it does not, restructure.
- Every step produces a visible change or output. Never "now configure X" without showing what changed.
- Use the exact commands the reader will type. No "run the appropriate command".
- When a step often fails, show the error and the fix right there.
- End with "What you built", tying the exercise back to real use, never a recap of the headings.
- Follow it yourself from a clean checkout or a fresh environment before calling it done. A step that fails for a newcomer is a bug.

## Keep each page in its type

| If you find this | It belongs in |
|---|---|
| A "why" paragraph in a reference page | Explanation, linked from the reference |
| A full option table inside a tutorial | Reference, linked from the tutorial |
| Teaching a concept inside a how-to | Explanation or tutorial, with a link |
| A numbered task inside an explanation | A how-to guide |

## Cross-links and discoverability

1. Link between types. Every reference page links to its how-to. Every how-to links to its reference. Tutorials link to both. Explanation links to the reference it discusses.
2. Update the entry points. Add new pages to the README's documentation section, to agent instruction files when they list project structure, and to any docs index or sidebar config.
3. Every new page is reachable within two clicks from the README. A page nobody can reach does not exist for readers.
4. Check that every relative link resolves. This loop lists links to missing `.md` files. Tested in Git Bash with git 2.55.

```bash
grep -rnoE '\]\([^)#[:space:]]+\.md(#[^)]*)?\)' README.md docs | while IFS= read -r hit; do
  file=${hit%%:*}; rest=${hit#*:}; line=${rest%%:*}; link=${rest#*:}
  target=${link#](}; target=${target%)}; target=${target%%#*}
  case $target in http:*|https:*|mailto:*) continue;; esac
  [ -e "$(dirname "$file")/$target" ] || echo "$file:$line broken link $target"
done
```

It checks files, not heading anchors. Check anchors by hand or with a link checker such as markdown-link-check or lychee.

## Markdown conventions for docs

Follow the project's own conventions first. Where it has none, use these.

- One H1 per file, the title. Do not skip levels (H2 then H4).
- Every code block has a language tag. Inline code for commands, file names, paths and identifiers.
- Every image has alt text that says what the image shows.
- Link text names the destination. Never "click here" or "here".
- Internal links are relative paths, so they work in a checkout and on the code host.
- Tables have header rows. Do not use color as the only way to carry meaning.
- Root files keep their conventional names (`README.md`, `CONTRIBUTING.md`, `LICENSE`). Other docs use lowercase words joined by hyphens, such as `installation-guide.md` and `api-reference.md`.
- Every term that needs explaining gets a short gloss on first use.

## Quality gates

Run all three on each page before committing. Fix each failure.

Accuracy.
- [ ] Every code example compiles, runs or passes when pasted.
- [ ] Every API description matches the real signature.
- [ ] Every command produces the output shown.
- [ ] No reference to a renamed or removed thing.

Completeness.
- [ ] Reference covers all of the public surface in scope.
- [ ] How-tos cover the top three tasks a user would attempt.
- [ ] Tutorials reach a working result within three steps.
- [ ] Explanations name trade-offs, not only choices.

Voice.
- [ ] Written for a smart reader who has not seen the code.
- [ ] Every term glossed on first use.
- [ ] Active voice, concrete nouns, short sentences.
- [ ] Addresses the reader ("You can now export a report") instead of describing the system ("The system provides export functionality").

Friendly and concrete, never corporate and never academic. The `plain-writing` pass comes after these gates.

## Secrets in examples

Generated docs often contain example credentials, and a real one in committed docs is a leak. Use obvious placeholders, such as `your_access_token`, or a vendor's documented example value, such as AWS's `AKIAIOSFODNN7EXAMPLE`. Then scan what you staged before committing. This catches common key shapes and ignores lines marked as examples. Tested in Git Bash.

```bash
git diff --cached --no-color -U0 | grep '^+[^+]' \
  | grep -nE 'AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]*PRIVATE KEY-----|gh[pousr]_[A-Za-z0-9]{36}|sk_live_[0-9A-Za-z]{24,}|xox[abprs]-[0-9A-Za-z-]{10,}' \
  | grep -v 'EXAMPLE'
```

Any output line is a stop. Unstage the doc, replace the value with a placeholder, and tell the owner, because a real key that was ever written down may need rotating. A dedicated scanner such as gitleaks or trufflehog covers far more key shapes, use it when the project has one. The pattern list here is a floor, not a guarantee.

## Handing over

1. Stage the new and changed doc files by name. Never `git add -A` or `git add .`, which sweeps in unrelated work.
2. One commit, for example `docs: add widget documentation`, with a body that lists the types produced. Commit and push only when the task includes it.
3. If a PR exists, add a section that lists each new file with its type and one line.

```markdown
## Documentation added

| File | Type | What it covers |
|---|---|---|
| docs/tutorial-first-widget.md | Tutorial | From install to a first working widget |
| docs/reference-widget-api.md | Reference | The full widget API with types, defaults and examples |
| docs/explanation-scheduler.md | Explanation | Why the scheduler works the way it does |
| docs/howto-custom-widgets.md | How-to | Creating and registering a custom widget |
```

4. Report the scope, the counts of new and updated files, the pages per type, and pass or fail on each quality gate.

## Troubleshooting

- A reference page shows a signature the code does not have. The research skipped the implementation. Reread the source end to end and rewrite the entry from it.
- A tutorial needs eight steps before anything works. Move setup into a prerequisite, use a starter project, or cut the scope until a result shows by step three.
- The audit tags a gap with a type you think is wrong. The entity table is a guide. Write what the reader needs and note why.
- Two pages say different things. Pick one home for the fact and link to it from the other.

## Related

- [technical-docs-planning.md](technical-docs-planning.md) (diataxis, docs plan): choosing the types and researching before writing.
- [readme-writing.md](readme-writing.md) (readme): the front page that links to these docs.
- [knowledge-base-articles.md](knowledge-base-articles.md) (how-to article, troubleshooting): customer-facing help articles with similar shapes.
- [../ship-it/documentation-and-adrs.md](../ship-it/documentation-and-adrs.md) (api documentation, openapi): doc comments, OpenAPI files and decision records.
- [../code-review/api-design.md](../code-review/api-design.md) (api reference): designing the interface the reference describes.
- [../plain-writing/docs-style-review.md](../plain-writing/docs-style-review.md) (tutorial, how-to, reference): tone and line-level rules per page type.
- [../plain-writing/docs-site-structure.md](../plain-writing/docs-site-structure.md) (cross-links, broken links): link and example checks for a full docs site.
