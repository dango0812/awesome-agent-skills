# Summarizing and comparing sources the user already has

How to digest a paper, article, report or doc into a brief anchored to locations in the source, and how to compare two to five sources.

Keywords: summarize, summary, paper summary, article summary, report summary, whitepaper, imrad, key findings, abstract, tl;dr, compare sources, comparison matrix, source comparison, 요약, 논문 요약, 기사 요약, 보고서 요약, 핵심 요약, 자료 비교

## Scope

This topic covers documents that are already in hand, pasted or attached. If the user wants sources found, start with `framing-and-depth.md` and `search-strategy.md`. If the user wants to understand and remember a text deeply, use `deep-reading.md`.

## Single source

### 1. Identify the type and pick the structure

| Source type | Structure | The questions it answers |
| --- | --- | --- |
| Academic paper | IMRaD (introduction, methods, results, analysis, discussion) | What problem, how studied, what found, what it means, what limits |
| Web article, blog post, opinion | Claim, evidence, implication | What is argued, what backs it, so what |
| Industry report, whitepaper, internal report | Executive summary | Bottom line, scope, key data, how gathered, recommendations, relevance to us |
| Documentation | Reference summary | What it covers, the key facts and limits, where each lives |

### 2. Fill the scaffold from the source

```markdown
Title: [exact title]
Author(s): [names, or "not stated"]
Date: [publication date, or "not stated"]
Source type: [paper, article, report, documentation]
Link or location: [URL, DOI, file path]

## Key thesis
[One or two sentences. The central argument or finding as a proposition.]

## Key findings
1. [Finding with its evidence] (section, page or quote)
2. [Finding with its evidence] (location)
3. [Finding with its evidence] (location)

## Method
[Data, sample size, population, period, approach. "Not stated" where absent.]

## Limitations
- [Limits the authors state]
- [Limits you see, labeled as yours]

## Actionable takeaways
- [What the reader could do with this]

## Notable quotes
> "[Exact quote]" (p. X)
```

For a paper, keep the exact numbers of the results with their intervals or p-values, and the authors' own stated limits. For an article, separate the claim from the evidence and note whether the evidence is data, a study, an example or opinion. For a report, find the method section even if it sits in an appendix or a separate document, and check whether the sample matches the conclusions.

### 3. Assess quality

Rate the source on credibility, evidence, recency and objectivity as in `source-evaluation.md`, and note primary or secondary. Flag without being asked when the source has no date, contradicts other sources, sits behind a paywall, is five or more years old in a fast-moving field, or is funded by someone who gains from its conclusion.

### 4. Keep your view apart

Your assessment goes in its own labeled section at the end. Findings report what the source says. Never fill missing metadata from a guess; write "not stated".

## Comparing two to five sources

1. Summarize each with the single-source steps.
2. Build a matrix with one row per dimension and one column per source. No source skipped.

| Dimension | Source A | Source B | Source C |
| --- | --- | --- | --- |
| Central thesis | | | |
| Method | | | |
| Key finding | | | |
| Sample or scope | | | |
| Credibility | High, medium or low | | |
| Date | | | |

3. Synthesize in four parts.

```markdown
## Where they agree
[Convergent findings. Stronger signal, especially from independent methods.]

## Where they disagree
[Each side with its strongest evidence, and why they may differ: population, period, method, definition.]

## Gaps
[What none of them covers.]

## What the weight of evidence says
[What the reader should believe or do, and how sure.]
```

A comparison needs at least two sources. With one, say so and ask for another, or in a headless run deliver the single summary and note it.

## Five or more sources

Organize by theme rather than source by source. Chronological order suits showing how thinking changed; grouping by method suits a review of methods. For each theme, name the sources, what they agree on, what they dispute, and how strong the evidence is for each position. Then state the overall state of knowledge and the open questions. Systematic and scholarly reviews are covered in `literature-review.md`.

## Verification before handing over

1. Every key finding points to a location in the source (section, page, timestamp or quote). No unanchored claims.
2. Each source has its quality rating. Weak sources are flagged, not silently included.
3. In a comparison, the matrix has one row per dimension and one column per source.
4. Every number matches the source with its unit, period and sample.
5. Nothing was invented. Missing metadata says "not stated".

## Mistakes to avoid

- Summarizing the abstract instead of the results.
- Dropping the limitations section because it reads as negative.
- Treating an example in an article as general evidence.
- A comparison that reads as three separate summaries with no synthesis.
- Losing the page or section reference, which makes the brief impossible to check.

## Related

- [deep-reading.md](deep-reading.md) shares claims and evidence. It goes further, into argument structure and recall.
- [citations.md](citations.md) shares citation formats. It formats the references these briefs list.
- [source-evaluation.md](source-evaluation.md) shares credibility. It holds the rating scale and red flags.
- [literature-review.md](literature-review.md) shares literature review. It covers systematic reviews of many papers.
- [brief-templates.md](brief-templates.md) shares research summary. It gives the deliverable shapes.
