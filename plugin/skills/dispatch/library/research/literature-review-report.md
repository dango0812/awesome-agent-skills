# Literature review report

The eight sections of a literature orientation guide, what each must contain, and the checks that make the guide reproducible.

Keywords: literature review report, research guide, reading order, start here, annotated bibliography, bibliography, research timeline, research gaps, open questions, key research groups, search terms, boolean search string, audit log, search log, reproducible search, 문헌 조사 보고서, 연구 가이드, 읽기 순서, 참고문헌, 연구 공백, 연구 질문, 검색 로그, 검색식

## The frame

Each section answers what a generous colleague would tell a newcomer. That rules out exhaustive coverage, a full synthesis the reader should do from the papers, and a submission-ready form. It rules in a clear reading order, honest gaps, and practical ways to keep searching.

## Section 1. Topic overview

One tight paragraph of four to six sentences.

- What the field is, in one sentence.
- Why it matters, in one sentence.
- The framing used (PICO, `SPIDER`, decomposition or hybrid), in one sentence.
- What the evidence looks like, in one or two sentences.
- One honest limit, such as "mostly data from high-income countries" or "randomized trials are scarce".

Tone. A colleague summarizing with confidence and caveats, not a textbook.

## Section 2. Start here, in reading order

Five to seven papers in this order.

1. The best recent review, which sets the context.
2. One or two foundational papers, ranked by repeat hits across searches and citations per year.
3. Two or three frontier papers, recent ones that came up more than once.
4. One paper that shows a gap or controversy.

Each entry has the linked title, authors and year, one sentence on its contribution, and one sentence on what to look for while reading.

Example entry.

> 1. [A systematic review of LLM clinical reasoning](https://pubmed.ncbi.nlm.nih.gov/<PMID>/), Author et al. 2024. The widest synthesis of diagnostic performance so far. Look for the section on prompting strategy, the field's main adjustable variable.

## Section 3. How the field got here

- A short narrative of three to five sentences. What changed, when and why.
- A timeline table of five to eight milestones, not twenty events.

| Year | Milestone | Significance |
|---|---|---|
| 2015 | First paper applying X to Y | Established the question |
| 2018 | Method Z introduced | Made evaluation practical |
| 2020 | Large dataset W released | Enabled benchmarking |
| 2023 | Result by group A | Set the current best |

- A terminology note. "The field said X until about 2018 and says Y now. Searches of older work must include X."

Build this section from the era searches.

## Section 4. Sub-area guides

One guide per sub-area, four or five in total, each in four parts.

- What the research shows. Two or three sentences with inline citations, each matching a bibliography entry.
- Key papers. Three to five linked papers, each with year, citation count and one sentence on why it matters.
- Key search terms. Six to ten terms. Current terms, synonyms including historical ones, controlled vocabulary such as MeSH headings, and field-specific terms.
- Ready-to-paste boolean strings. Two or three, for example:

```
("clinical reasoning" OR "diagnostic reasoning") AND ("large language model" OR LLM OR GPT) AND (evaluation OR benchmark)
```

The reader pastes these into PubMed, OpenAlex, Scopus or another database to keep searching beyond what was run.

## Section 5. Key research groups

Three to five groups from the recurring-author signal. For each, the lead author or two or three collaborators, the institution, the sub-areas they cover, one representative linked paper with its year, and one sentence on why they matter. A single very cited paper is not a group.

## Section 6. Open questions and gaps

Three categories, one to three gaps each.

1. Methodological. What is hard to measure or lacks a good method.
2. Population and context. Who is not studied and where data is missing.
3. Conceptual or theoretical. What we do not understand about the mechanism.

Each gap is one sentence stating it and one sentence on why it matters, meaning what would change downstream if it were filled. Example. "There is no standard benchmark for reasoning on new cases, only retrospective exam-style questions. Current accuracy claims may not hold in practice, where new cases dominate." A gap without the "why it matters" sentence is a complaint. "More research is needed" is not a gap.

## Section 7. Bibliography

- Every cited paper, alphabetical by first author.
- Full citation with authors, title, venue, year, volume, issue and pages where known. Missing details are written as not stated.
- A full working link for each, never shortened.
- The inline key (for example "Author et al. 2024") matches the text.
- No phantom entries (cited but missing here) and no orphans (listed but never cited).

## Section 8. Audit log

A search table.

| # | Query | Filters | Results | Status |
|---|---|---|---|---|
| 1 | broad recon | none | 20 | ok |
| 2 | sub-area 1 | from 2018 | 20 | ok |
| 10 | follow-up on Author 2023 | from 2024 | 7 | thin |

A counts block.

```
Searches run: 10
Unique papers received (after removing duplicates): 47
Papers cited in this guide: 22
Search lanes: PubMed and OpenAlex, about 20 results per query per source
Ceiling: about 200 per source. Received 47 unique.
```

Coverage notes. Which sub-areas were thin, how the choice of lanes limited coverage, which manual searches to add, and which vocabulary shifts the era searches showed.

The audit makes the guide reproducible and checkable. Someone else can rerun the searches and compare.

## Format notes

When the guide is a Word file, use real list styles instead of typed bullet characters, give tables both column widths and cell widths so they render the same in Word, LibreOffice and Google Docs, keep full links, and check the file opens before handing it over. The build steps and checks live in the `document` card. A Markdown guide is fine when the person did not ask for Word.

## Checklist

- All eight sections present.
- Overview is one paragraph of four to six sentences.
- Start here has five to seven papers in the stated order.
- How the field got here has the narrative, the timeline table and the terminology note.
- Each sub-area has all four parts.
- Three to five groups, each from the recurring-author signal.
- Each gap has its "why it matters" sentence.
- Bibliography is alphabetical, linked, with no phantoms or orphans.
- Audit has the search table, the three counts, the lanes, the ceiling and the coverage notes.
- Every link is full and opens.

## Related

- [literature-review.md](literature-review.md) - literature review; the search process that feeds this report.
- [reading-list-from-syllabus.md](reading-list-from-syllabus.md) - bibliography; a reading list uses the same citation and audit discipline.
- [grant-proposal-strategy.md](grant-proposal-strategy.md) - audit log; the grant strategy report ends with the same kind of search log.
- [patent-report-and-legal.md](patent-report-and-legal.md) - audit log; patent reports also record queries, sources and counts.
- [citations.md](citations.md) - bibliography; formatting entries in APA, IEEE, Chicago, Harvard or MLA.
- [brief-templates.md](brief-templates.md) - research report; other report shapes when the reader is not entering a field.
