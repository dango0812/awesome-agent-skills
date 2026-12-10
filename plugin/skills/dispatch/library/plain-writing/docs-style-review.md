# Docs style review

A line-level checklist for reviewing documentation pages against a house style, with tone by page type and a terse findings format.

Keywords: docs review, style guide, writing guidelines, style check, prose lint, voice and tone, content type, tutorial, how-to, reference, troubleshooting, headings, code samples, placeholders, units, link text, review findings, file:line, 문서 리뷰, 스타일 가이드, 문체 검토, 글쓰기 가이드라인, 어조, 코드 예제, 링크 텍스트, 문서 검수

## When to use

Someone asks to review docs, check writing style, audit prose, or check a page against a writing handbook. If the project has its own style guide, fetch or read it first and apply it. Its rules beat the defaults below. Where no guide exists, use these defaults and say so in the report.

## Procedure

1. Get the house rules. Read the project's style guide, glossary and any lint config. If the guide lives at a URL, fetch the current version before each review, since such guides change.
2. Get the files. Use the files or pattern given. In a live session with none given, ask. Headless, review the files changed on the branch and say so.
3. Read each file in full.
4. Check every rule below, and every house rule.
5. Report in the findings format.

## Findings format

- Group findings by file.
- One finding per line, as `path:line` then the problem in a few words, then the fix only when it is not obvious.
- A file with no findings gets a single line saying it passes.
- No preamble and no summary paragraph.

```text
docs/install.md
docs/install.md:12 passive voice. "is installed by the script" to "the script installs"
docs/install.md:30 code block has no language tag
docs/install.md:41 link text "here". Name the destination
docs/faq.md passes
```

## Plan and page type

- Each page has a short plan before writing. Overview, goal, audience, content plan, open questions.
- Each page has one type and does one job.

| Type | Job | Tone |
|---|---|---|
| Tutorial | Teach by doing, start to finish. | Warm, predictable, no traps. |
| How-to | Get one task done for someone who knows the basics. | Terse. |
| Reference | Describe every option exactly. | Neutral and complete. |
| Conceptual | Explain why and how something works. | Explanatory, with examples. |
| Troubleshooting | Fix one symptom. | Acknowledge the problem, then fix it. Empathetic, not apologetic. |
| Landing | Route readers to the right page. | Short. |

- A title states the reader's question or task, not the feature name. "Deploy a static site", not "Static deployments".
- Goals use verbs you can test (install, configure, deploy), not understand or learn about.
- A page for several audiences opens with a shared intro, then splits into labeled subsections.

## Voice

- Active voice. The "by zombies" test catches passive.
- Second person ("you"). "We" only for things the team does.
- Imperative for steps.
- Sentences under about 20 words, each parsing on one read.
- Present tense unless describing future behavior.
- No rhetorical questions.
- Contractions follow the house style.

## Words

- Ban "easy", "simple", "quick" and "just". Describe what the reader does instead.
- Cut "very", "really", "simply".
- Replace weasel words with a specific claim or figure, and vague quantifiers with numbers.
- Replace filler verbs with the literal action.
- Remove details that do not change what the reader understands or does.

## Generated-text tells to flag in docs

- A paragraph that opens by recapping the one before.
- One idea chopped into fragments.
- Datasheet phrasing ("provides", "is configurable").
- A body paragraph that opens with no antecedent, so "this" or "it" points at nothing.
- Machines given human actions.
- Stock framing that would fit any page.
- The full catalog is in [tells-staging-and-leftovers.md](tells-staging-and-leftovers.md) and [tells-rhythm-inflation-format.md](tells-rhythm-inflation-format.md).

## Structure

- Each page opens with a one-paragraph summary. Each major section opens with a summary sentence.
- Spell out acronyms on first use. Define terms on first use and link to their conceptual page.
- Organize reference by surface (API, CLI, config). Organize learning material by reader task.
- Paragraphs of two to four sentences, one idea each.

## Headings

- Page headings use sentence case. Navigation labels may follow a different house rule (often title case). Check the guide.
- A reader can predict a section's content from its heading. No one-word generic headings ("Overview", "Details") when a specific one is possible.
- The page title appears once.

## Lists

- Three or more list-shaped items become a list.
- Bullets for unordered items, numbers for sequences.
- Introduce a list with a sentence.
- No period on fragment items. Periods on full-sentence items. Be consistent within one list.
- Definition lists use one consistent pattern for term and description.

## Code

- Every code block has a language tag.
- Use the project's main language for samples by default.
- Multi-step flows use the docs tool's steps component if it has one, or a numbered list.
- Highlight the lines that matter when the tool supports it.
- Keep lines within about 80 columns and snippets within about 25 lines. Longer code gets prose between parts.
- Omit defaults and setup the reader has already seen, or fold them.
- Few comments in code. Explain in prose.
- Do not end a guide by pointing to a full example file. Show the code in the page.
- Never hard-code a date or number format in sample output that varies by locale, unless the locale is the point.

## Placeholders

- Text placeholders use descriptive snake_case, such as `your_access_token`.
- Number placeholders use an obvious counting pattern, such as `1234567890`.
- Avoid angle-bracket tokens, `xxx`, `your-token` and generic shouted names, which readers paste by mistake or which break shells.

## Numbers and units

- A space between the number and unit (64 KB, 200 ms). SI writes 30 s. Some house styles write 30s. Follow the guide.
- Uppercase symbols for data sizes.
- For pricing pages, give complete detail in tables, and never assume the reader knows the pricing model or how usage is counted.

## Emphasis, punctuation and source format

- Bold only for UI elements and critical facts.
- Inline code for paths, file extensions, identifiers and short snippets, and for any term that looks wrong in a normal font.
- No long dashes or hyphens used as punctuation.
- Quotes and the ellipsis. Follow the house style. Some guides want typographic (curly) quotes and a single ellipsis character in rendered docs. Markdown near code and anything copied into a terminal needs straight quotes. When a guide is silent, use straight quotes in Markdown source.
- A loading message ends with an ellipsis per the house style.
- Use non-breaking spaces between a number and its unit, in keyboard shortcuts and in brand names when the renderer supports it.
- Use "&" only where space is tight.
- Do not hard-wrap paragraphs in the source.
- One blank line before headings and around code blocks, no more.
- No horizontal rules between sections.

## Links

- Link text names the destination. Never a bare URL, "here" or "link".
- Use the canonical URL for each doc and the product's standard deep-link format.

## Examples that name models or versions

- Use current model names and versions in examples. Retire old ones when they are deprecated.

## Using an AI to write docs

- The author is accountable for every line, however it was produced.
- Plan the page by hand first, then let the model draft against the project's agent instructions and this checklist.
- Test the preview by asking a model, with only the page, to complete the task. If it cannot, the page is missing something.
- Use tools that do not train on your private content, disclose AI help in the PR if the project asks, and have a human do the final review.

## Quality gate before publish

| Area | Required |
|---|---|
| Findability | The page sits in the right navigation bucket. Product screens that need it link to it. |
| Accuracy | Code runs. Screenshots match the current UI and use demo data. |
| Relevance | Samples use the project's main language. Steps use the steps component where there is one. |
| Clarity | The overview covers who, what, where and why. Multi-step tutorials have prerequisites and a sample project. |
| Completeness | Limits are documented, tables are current, the stated goal is met. |
| Readability | Scannable navigation, the right page type, descriptive subheadings, summaries, active voice. |

## Review etiquette

- The PR links the content plan and the preview, and says what to review.
- Authors are accountable. Reviewers approve generously and fix small things with suggestions.
- Small fixes go as suggestion comments, bigger ones as comments on the preview.
- A rejected suggestion gets a one-line reason.

## Related

- [docs-site-structure.md](docs-site-structure.md). docs site, reference, tutorial. Where each page belongs and the checks that keep docs true.
- [sentences-and-words.md](sentences-and-words.md). plain language, units, lists. The general sentence and format rules behind this checklist.
- [tells-rhythm-inflation-format.md](tells-rhythm-inflation-format.md). headings, bold, curly quotes. The pattern view of the formatting rules.
- [rewrite-workflow.md](rewrite-workflow.md). edit. How to fix the findings without losing facts.
- [../marketing-copy/content-voice-check.md](../marketing-copy/content-voice-check.md). style guide, house style. Brand voice and mechanics checks for marketing pages.
- [../seo/agent-defaults-and-developer-docs.md](../seo/agent-defaults-and-developer-docs.md). developer docs. Auditing docs so coding agents can use them.
