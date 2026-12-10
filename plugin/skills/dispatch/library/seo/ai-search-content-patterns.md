# AI search content patterns

Block templates and page checks that make content easy for answer engines to lift and cite, plus the fact-family method for covering fan-out searches.

Keywords: answer block, definition block, comparison table, FAQ block, pros and cons, step-by-step, self-contained passage, passage length, citability, extractability, fact family, fan-out matrix, voice search, featured snippet, question headings, evidence sandwich, 답변 블록, 정의 문단, 비교표, 자주 묻는 질문, 인용되는 콘텐츠, 추출 가능한 구조, 음성 검색

## When to open this file

Open it when writing or rewriting a page that should be cited in AI answers or featured snippets, or when auditing a page's citability. The wording itself is the job of `plain-writing` or `marketing-copy`; this file sets the search shape. Google says none of this is required for its AI features and warns against chopping content into fragments, so use these blocks as ordinary good structure inside normal pages, never as separate pages for machines.

## How long should an answer be

The sources gave different numbers. They measure different things, so use both as guides and neither as a rule.

- **The lead answer.** Put a direct answer in the first 40 to 60 words of a section, right under the heading. This is a common heuristic for paragraph snippets and answer blocks. No study has measured an optimum.
- **The self-contained passage.** A full passage that still makes sense when lifted out alone often runs about 130 to 170 words in third-party studies. Treat it as an upper guide for one idea, not a target.
- **Voice answers.** Under about 30 words, in a single spoken sentence or two.
- **FAQ answers.** About 50 to 100 words each.

Never pad to reach a count. Google lists writing to a word count as a warning sign.

## Page citability checklist

Run it on each priority page. Each line is pass or fail with evidence.

| Check | What passes |
|---|---|
| Definition early | "What is X" pages define X in the first paragraph, ideally the first 60 words, in the "X is ..." shape |
| Direct answers | Each section opens with its answer, not with background |
| Self-contained blocks | Key passages name their subject and work without the text around them |
| Question headings | H2 and H3 read like the questions people ask; one H1; no skipped levels |
| Short paragraphs | Two to four sentences, one idea each |
| Sourced statistics | Every number has a named source and a date |
| Comparison tables | "X vs Y" content uses a table, not prose |
| Steps as lists | Processes use numbered steps |
| FAQ | Real questions in natural phrasing, matching what people ask |
| Authorship | Named author with credentials and a bio link |
| Dates | Visible published and updated dates that match the markup and reflect real edits |
| Markup | Article, Product, Organization or Person as fits, matching visible content |
| Server HTML | The answer text is present in the raw HTML, not only after scripts run |
| Media | Relevant images with alt text, video where it helps, charts with a text summary |
| Crawler policy | Search crawlers allowed; training choices made on purpose |

Weak signs to flag: walls of text, vague claims, opinion without evidence, buried conclusions, no data, anonymous authorship, no dates, no sources, no lists or tables, broken heading order.

## Multi-modal content

Third-party claims (no primary source gives a figure) say pages that pair text with useful media get selected more. Check for relevant images, embedded or linked video, charts and infographics with text equivalents, interactive tools such as calculators, and markup that describes the media (ImageObject, VideoObject). Media never replaces the text answer, because most engines read text. For video, see [ai-cited-sources-linkedin-youtube.md](ai-cited-sources-linkedin-youtube.md) and [images-and-video.md](images-and-video.md).

## Answer blocks for question types

Each template shows the shape. Replace every bracket with real, checked facts.

### Definition block, for "what is X"

```markdown
## What is [term]?

[Term] is [one-sentence definition naming its category and purpose]. [One or two sentences on its key traits]. [One sentence on why it matters or where it is used].
```

Example, with placeholder content:

```markdown
## What is a sitemap index?

A sitemap index is an XML file that lists other sitemap files, so a site can submit more URLs than one sitemap may hold. Each listed sitemap keeps its own limit of 50,000 URLs and 50 MB uncompressed. Large sites use an index to group sitemaps by section and to see indexing by group in Search Console.
```

### Step block, for "how to X"

```markdown
## How to [reach the goal]

[One sentence saying what the process achieves and roughly how long it takes].

1. **[Step name].** [What to do, in one or two sentences].
2. **[Step name].** [What to do].
3. **[Step name].** [What to do].

[Optional line on the expected result or a common pitfall].
```

### Comparison table block, for "X vs Y"

```markdown
## [Option A] vs [Option B]: [the deciding difference]

| Criterion | [Option A] | [Option B] |
|---|---|---|
| [Criterion 1] | [Fact] | [Fact] |
| [Criterion 2] | [Fact] | [Fact] |
| Price (as of [month year]) | [Fact] | [Fact] |
| Best for | [Use case] | [Use case] |

**Bottom line.** [One or two sentences on which fits which need].
```

Keep comparisons fair and current. Date prices and feature claims. A source asserts that AI engines penalize visibly biased comparisons (unverified), and biased pages fail readers anyway. See [comparison-and-alternative-pages.md](comparison-and-alternative-pages.md).

### Pros and cons block, for "is X worth it" and "should I X"

```markdown
## Pros and cons of [topic]

[One sentence setting the context of the judgment].

**Pros**
- **[Benefit].** [Specific explanation].
- **[Benefit].** [Specific explanation].

**Cons**
- **[Drawback].** [Specific explanation].
- **[Drawback].** [Specific explanation].

**Verdict.** [One or two balanced sentences with a recommendation by situation].
```

### FAQ block

```markdown
## Frequently asked questions

### [Question in the words people use]?

[The answer in the first sentence]. [Two or three sentences of support].
```

- Phrase questions naturally ("How do I ..." rather than "How does one ...") and include question words (what, how, why, when, where, who, which).
- Take questions from People Also Ask, support tickets, sales calls and community threads.
- FAQ rich results in Google are limited to well-known government and health sites (since August 2023). Write the FAQ for readers; add FAQPage markup only if it matches visible content, and promise no AI lift from it.

### List block, for "best X" and "N ways to X"

```markdown
## [N] best [items] for [goal]

[One or two sentences on who this is for and the selection criteria].

### 1. [Item]
[Why it made the list, in two or three sentences with specifics].
```

Read the self-promotional list warning in [ai-brand-positioning-and-citations.md](ai-brand-positioning-and-citations.md) before writing a "best [category]" page that includes your own product, and the 2026 format shift in [ai-search-content-types-and-formats.md](ai-search-content-types-and-formats.md) before producing lists at scale.

## Evidence blocks

These raise the citation value of a claim. Every number, quote and source must be real. The study figures are from the academic study described in [ai-search-fundamentals.md](ai-search-fundamentals.md).

### Statistic block

```markdown
[Claim]. According to [named source], [specific number with its time frame] ([month year]). [What it means for the reader].
```

### Expert quote block

```markdown
"[Exact words the person said or wrote]," says [full name], [role] at [organization]. [One sentence on what it implies].
```

Get the quote from the person, an interview or a published source you link. Never paraphrase and present it as a quote. Never invent one.

### Attributed claim block

```markdown
[Subject] [is, has, requires] [specific claim]. [Source] [reports, found, states] that [supporting evidence]. This means [implication or action].
```

### Self-contained answer block

```markdown
**[Topic or question].** [A complete answer in two or three sentences that makes sense alone, with a specific detail, number or example].
```

### Evidence sandwich

```markdown
[Opening claim].

The evidence:
- [Data point with source and date]
- [Data point with source and date]
- [Data point with source and date]

[Closing sentence that turns the evidence into an action].
```

## Writing rules that make passages liftable

- Lead with the answer, then the detail.
- Name the subject in each key passage. "Acme's free plan allows 3 users" survives extraction; "It allows 3 users" does not.
- Say the important entities in words (product, category, integration, place). A term that appears only in an image or a script may never be read.
- State specifics. "Processes 10,000 transactions per second" instead of "blazing fast". Customer counts and results with numbers.
- Keep units and plans consistent (monthly versus annual, per seat versus flat).
- Put important facts in text on the page that owns them, not only in a PDF, an image, a widget or a gated asset.

## Fact-family fan-out matrix

Engines rewrite one prompt into several background searches, often plain fact lookups even when the user asked for advice. In one vendor's 14-day tracking of 10,000 prompts (April 2026, observational), ChatGPT, Perplexity and Copilot each ran about 1.4 to 2 searches per answer. About 91% of ChatGPT's search strings were unique across repeated runs, against about 14% for Perplexity and 47% for Copilot. The strings do not repeat, but the facts underneath do. Plan around those facts.

1. **Pick a prompt family** with its audience, buying stage, engine and market.
2. **List the fan-outs.** Use observed background searches where you have them (the extraction method for ChatGPT is in [ai-search-content-types-and-formats.md](ai-search-content-types-and-formats.md)). Otherwise infer them, and mark every inferred row as a hypothesis. For Google, brainstorm the five to ten related searches the engine is likely to run.
3. **Break the job into fact families.** Entities and category terms. Factual sub-questions. Comparison criteria. Constraints such as price, compatibility, location and recency. The evidence that settles them, such as standards, definitions, reviews and primary data.
4. **Fill the matrix,** one row per fact family.

| Fact family | Observed or inferred | What the buyer needs | Current best source | Competitor source | Our owning page | Gap |
|---|---|---|---|---|---|---|
| Price for 10 seats | Observed | Monthly cost at 10 seats and the annual discount | A third-party review with last year's prices | Rival's pricing page | /pricing | Per-seat price not stated in text |
| SOC 2 status | Inferred | Report type and date | None | Rival's trust page | /security | Page says "enterprise-grade" with no report type |

5. **Give each fact one owning page.** Improve or merge an existing page before creating one. Create a page only for a real information gap. One strong page can own several fact families. Never build a doorway page per fan-out query.
6. **Retest across repeated runs and engines.** Retrieval paths differ every time. Judge by whether the fact family gets answered from your page.

Engine habits to verify before relying on them (vendor observation). ChatGPT ranges widely across vocabulary and adjacent questions. Perplexity stays close to the prompt's own words. Copilot compresses prompts into short search-style queries.

## Featured snippets with the same blocks

1. Find queries where a rival holds the snippet, using a keyword tool's SERP feature filter or a manual search.
2. Match the snippet's current shape. A paragraph snippet needs a 40 to 60 word answer, a list snippet needs numbered steps, a table snippet needs a table.
3. Put the question as an H2 or H3 and the answer directly under it.
4. Add context, examples and data in the paragraphs that follow.
5. Recheck after the page is recrawled. A source claimed snippets usually follow within two to four weeks (unverified); never promise a time frame.

## Voice answers

Voice queries are spoken questions ("what is", "how do I", "where can I find", "why does", "when should I", "who is"). Answer in under about 30 words, in natural language, with local context where it applies, and in a form that works read aloud as one response. Avoid jargon unless the audience is expert.

## Related

- [ai-search-fundamentals.md](ai-search-fundamentals.md) shares "citability". Why structure, authority and presence matter.
- [ai-search-content-types-and-formats.md](ai-search-content-types-and-formats.md) shares "comparison pages". Which formats each engine cites now.
- [answer-engine-optimization.md](answer-engine-optimization.md) shares "answer block". The answer-engine view of the same patterns.
- [on-page.md](on-page.md) shares "headings". Titles, headings and on-page basics.
- [content-briefs.md](content-briefs.md) shares "content brief". Briefs that carry these blocks into writing.
- [search-intent-and-sxo.md](search-intent-and-sxo.md) shares "search intent". Matching the format that wins the query.
- [structured-data.md](structured-data.md) shares "FAQPage". Markup rules and current rich result limits.
- [comparison-and-alternative-pages.md](comparison-and-alternative-pages.md) shares "X vs Y". Building fair comparison pages.
