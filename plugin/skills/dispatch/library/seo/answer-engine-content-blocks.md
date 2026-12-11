# Answer engine content blocks

Seven copy-ready block patterns that answer engines can lift and quote on their own, how to combine them on a page, and which query types reward which block.

Keywords: extractable content, citable passages, definition block, numbered steps, comparison table, faq block, statistic with attribution, expert quote, key takeaways, summary box, answer-first, passage, chunk, ai citation, featured snippet, faqpage, howto, 답변 블록, 인용 가능한 문단, 정의 문단, 자주 묻는 질문, 요약 박스, 비교표

## Why blocks

Answer engines retrieve passages, not whole pages. They pull a chunk and quote it. Write each block so it still makes sense if it is the only part quoted. If paragraph three is lifted without paragraph two, the quote must stand.

These patterns also serve people. They are the same structure a good reference page has. For the broader rules on answer-first writing, headings phrased as questions and passage length, see [ai-search-content-patterns.md](ai-search-content-patterns.md); this file holds the templates.

Markup notes that apply to every block, per current Google guidance:

- No special markup is needed for Google's AI features. Structured data helps rich result eligibility and machine reading elsewhere, never as a citation switch.
- Mark up only what is visible on the page and true.
- FAQ rich results show only for well-known authoritative government and health sites (since August 2023). FAQPage markup is still valid schema.org and other engines may read it, but promise no rich result.
- HowTo rich results were removed in 2023. HowTo markup is optional and has no Google display benefit.

## 1. Definition block

For "what is X" questions, one of the most common triggers of an AI answer.

- First sentence gives the precise definition: what it is, what it does, who uses it.
- Second sentence says why it matters or how it works.
- Optional third sentence gives an example.
- Place it in the first 300 words, under a heading that asks the question.
- Bold the term on first use. Never open with "In the world of" or "When it comes to". It must work for a reader who knows nothing.

```markdown
**[Term]** is [precise definition]. [Why it matters or how it works]. [Optional example: "For example, a ..."].
```

Example:

```markdown
**Net revenue retention** is the share of recurring revenue a company keeps from existing customers over a year, after upgrades, downgrades and cancellations. It shows whether the customer base grows on its own without new sales. A company that starts the year with USD 1 million in recurring revenue from current customers and ends with USD 1.1 million from the same customers has 110% net revenue retention.
```

## 2. Numbered steps

For "how to" and "how do I" questions.

- A numbered list, not bullets. Five to ten steps.
- Each step starts with a verb and stands alone if quoted.
- One or two sentences per step.

```markdown
## How to [task]

1. **[Verb phrase].** [One or two sentences on this step.]
2. **[Verb phrase].** [One or two sentences.]
3. **[Verb phrase].** [One or two sentences.]
```

Example:

```markdown
## How to rotate an API key

1. **Create a second key.** In Settings, open API keys and select New key. Keep the old key active.
2. **Deploy the new key.** Update the secret in every environment that calls the API.
3. **Watch traffic on the old key.** The key list shows the last request time for each key. Wait until the old key shows no requests for 24 hours.
4. **Revoke the old key.** Select Revoke next to it. Requests that still use it now fail with status 401.
5. **Record the date.** Note the rotation in your security log so the next one is due on time.
```

Optional HowTo markup (valid schema.org; no Google rich result):

```json
{
  "@context": "https://schema.org",
  "@type": "HowTo",
  "name": "How to rotate an API key",
  "step": [
    {"@type": "HowToStep", "name": "Create a second key", "text": "In Settings, open API keys and select New key. Keep the old key active."},
    {"@type": "HowToStep", "name": "Deploy the new key", "text": "Update the secret in every environment that calls the API."}
  ]
}
```

## 3. Comparison table

For "X vs Y" and "best X for Y" questions.

- Header row of the options. First column holds the criteria.
- Five to ten rows, most important first. Cover what decides the choice, not everything.
- Simple cell values ("Yes", "No", "Partial", a number) beat prose.
- Include a "Best for" row; answer engines use it for recommendation questions.
- Follow the table with one sentence that states the verdict.

```markdown
| Criterion | [Option A] | [Option B] | [Option C] |
|---|---|---|---|
| [Most important criterion] | [Value] | [Value] | [Value] |
| [Next criterion] | [Value] | [Value] | [Value] |
| Price | [Range] | [Range] | [Range] |
| Best for | [Audience] | [Audience] | [Audience] |

[Option A] suits teams that need [X]; [Option B] is better when [Y] matters more.
```

Comparison page rules (fairness, sourcing, dates) live in [comparison-and-alternative-pages.md](comparison-and-alternative-pages.md).

## 4. FAQ block

For question-style searches, "People also ask" style questions and voice queries.

- Phrase each question the way a person types or says it. Take questions from real sources: support inbox, sales calls, reviews, "People also ask", site search logs. Invented questions read as invented.
- Answer completely in two to four sentences, with no "see section 3".
- Five to ten questions per block.
- Never open an answer with "Great question". Just answer.

```markdown
## Frequently asked questions

### What is [X]?
[Two to four sentence complete answer.]

### How much does [X] cost?
[Two to four sentence complete answer.]

### Is [X] right for [audience]?
[Two to four sentence complete answer.]
```

FAQPage markup, only when the questions and answers are on the page word for word:

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How much does an annual plan cost?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The annual plan costs USD 480 a year, which is two months free compared with paying monthly."
      }
    }
  ]
}
```

## 5. Statistic with attribution

For data and "how many" questions.

- Name the organization, not "a study". Give the report name and the year of the data.
- Give a specific number with units, then one sentence on what it means.
- Link to the original source.
- Label your own data as yours ("In our 2026 survey of 400 store owners, ..."). Original research is among the most cited content, because nobody else has it.
- Never invent or round up a number. If you cannot find the source, cut the claim.

```markdown
According to [Organization]'s [report name] ([year]), [specific figure with units]. [One sentence on what it means for the reader.]
```

## 6. Expert quote

For "what do experts say" questions and for authority.

- Full name, title and organization of the person quoted.
- A substantive quote with a specific claim, number or view only that person would give. No "innovation is key" filler.
- One context sentence before the quote on why this person's view counts.
- Quotes from your own interviews beat quotes recycled from other articles. Quoting your own staff is fine with name and title.
- Only real quotes from real people, with their permission where needed.

```markdown
[Context sentence on why this person's view matters.]

"[Specific, substantive quote]," says [Full Name], [Title] at [Organization].
```

## 7. Summary box

For readers and engines that want the short version first.

- Near the top, after the intro. Labelled "Key takeaways" or "Summary".
- Three to seven bullets, each a complete, specific statement that stands alone. "Keep monthly churn under 2%" beats "Churn should be low".
- Do not repeat the intro word for word.

```markdown
**Key takeaways**
- [Specific, complete takeaway]
- [Specific, complete takeaway]
- [Specific, complete takeaway]
```

## Combining blocks on one page

A common order for a reference page:

1. Definition block in the first 300 words.
2. Summary box right after the intro.
3. Body sections with numbered steps or question headings.
4. Attributed statistics throughout.
5. A comparison table if the topic is competitive.
6. An FAQ block before the end.
7. An expert quote where it adds authority.

Use a block only where the content earns it. A page stuffed with every pattern and thin on substance is worse than a plain page with one clear answer. More well-formed blocks give an engine more passages that might match a question; that is the whole effect, and it is a likelihood, not a promise.

## What gets quoted and what does not

Practitioner observation, not vendor documentation:

| Tends to be quoted | Tends to be skipped |
|---|---|
| Verifiable facts with a named source | Opinion with no evidence |
| Comparison tables | Unverifiable claims ("many people believe") |
| Clear "X is" definitions | Promotional language ("industry-leading") with no numbers |
| Step-by-step processes in ordered lists | Generic boilerplate repeated across pages |
| Recent figures with a date ("as of March 2026") | Listicles whose items are not really distinct |

An academic study (Aggarwal and others, "GEO: Generative Engine Optimization", KDD 2024) found that adding citations, statistics and quotations raised a source's visibility in generative answers in its test setup. Treat it as supporting evidence from a controlled experiment, not a guarantee on live engines.

## Match effort to the question type

A heuristic from industry write-ups (unverified; use it to set priorities, not as measured weights):

| Question type | Freshness matters | Expertise signals matter | Structure matters |
|---|---|---|---|
| Definition ("what is X") | Low | High | Medium |
| News ("latest in X") | Very high | Medium | Low |
| Comparison ("X vs Y") | Medium | High | Very high (tables) |
| How-to | Medium | High | Very high (ordered steps) |
| Statistics ("how many") | High | High | Medium |
| Advice ("should I") | Low | Very high | Low |

So do not spend effort on markup for opinion pieces, or on credentials for news briefs. Match the work to the question.

## Related

- [answer-engine-optimization.md](answer-engine-optimization.md) shares "aeo". Strategy, trust signals and monitoring around these blocks.
- [ai-search-content-patterns.md](ai-search-content-patterns.md) shares "answer-first". General writing rules for AI search.
- [structured-data.md](structured-data.md) shares "faqpage". Markup rules and current rich result eligibility.
- [content-quality-and-eeat.md](content-quality-and-eeat.md) shares "expert quote". Experience and sourcing standards.
- [comparison-and-alternative-pages.md](comparison-and-alternative-pages.md) shares "comparison table". Full comparison page method.
- [small-business-ai-visibility.md](small-business-ai-visibility.md) shares "faq block". Question pages written from real customer questions.
