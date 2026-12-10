# Research deliverable shapes and templates

Which shape to hand over (quick brief, summary, comparison, full report, briefing with audit) and a ready template for each.

Keywords: research report, research brief, quick brief, research summary, comparison, comparison matrix, full report, executive summary, findings, recommendations, audit log, template, write-up, 보고서, 리서치 보고서, 요약 보고서, 비교표, 비교 분석, 템플릿, 경영진 요약

## Pick the format

Ask in this order.

1. Is it weighing several options? Use the comparison.
2. Is it urgent or simple? Use the quick brief.
3. Does it need formal, extensive documentation for a high-stakes decision or several stakeholders? Use the full report.
4. Otherwise use the research summary. It is the default.

| Format | Length | Use for |
| --- | --- | --- |
| Quick brief | About 200 to 400 words | Fast turnaround, a simple topic, a status readout, a first look before deeper work |
| Research summary | About 500 to 1000 words | Most requests |
| Comparison | About 800 to 1200 words | Choosing among tools, vendors, approaches |
| Full report | 1500 words or more | Strategy, formal records, executive or board review, complex topics |
| Sub-question briefing | Varies | General web research run sub-question by sub-question, with an audit block |

Whatever the format, the first two or three sentences answer the question and work alone. A reader who stops there should have the answer, its main reason and how sure you are. Then findings with citations, then what is uncertain, what was not checked and what to look at next, then sources.

## Shared writing rules

- Executive summary. Lead with the most important finding and one or two implications. Two or three sentences for a summary, one paragraph for a full report.
- Findings. Each starts with a one-line headline that states the finding, then the evidence, data or quote, with the citation right after it. Each finding should make sense read alone.
- Recommendations. Specific enough to act on, each with its reason, in priority order. "Improve onboarding" is not a recommendation. "Add a progress indicator to the setup flow, because 7 of 10 users quit at step three" is.
- Tables for structured comparison. Keep to about three to five columns and include a header row.
- Headings. One title, sections, subsections, kept consistent. Headings name what the section holds.
- Mark what is fact from a source, what is the author's view in a source, and what is your inference.
- Note the research date in the title or first line. Every format has a shelf life.
- When asked to save it, write one Markdown file where the project keeps notes, title it with the topic and date or follow the house pattern, and give the path.

## Quick brief template

```markdown
# [Topic], quick brief
Date: [YYYY-MM-DD]

## Summary
[Three or four sentences with the essentials and the answer.]

## Key points
- [Point with its detail and citation]
- [Point with its detail and citation]
- [Point with its detail and citation]

## Next steps
1. [Immediate step]
2. [Follow-up]

## Sources
- [Short source list]
```

## Research summary template

```markdown
# [Topic]
Date: [YYYY-MM-DD]. Scope: [what was and was not covered].

## Executive summary
[Two or three sentences. The answer, its main reason, the confidence.]

## Key findings
### [Finding one as a full sentence]
[Evidence and detail.] Source: [citation]

### [Finding two]
[Evidence and detail.] Source: [citation]

### [Finding three]
[Evidence and detail.] Source: [citation]

## Detailed analysis
### [Theme or sub-question one]
[Discussion with inline citations.]

### [Theme or sub-question two]
[Discussion with inline citations.]

## What is uncertain
- [Gap, conflict or stale source, and who could settle it]

## Conclusions and next steps
1. [Action with its reason]
2. [Action with its reason]

## Sources
- [Title, author or publisher, date, link]
```

## Comparison template

```markdown
# [Topic], comparison
Date: [YYYY-MM-DD]

## Overview
[What is compared, for what decision, and the criteria that matter most.]

## Comparison matrix
| Criterion | Option A | Option B | Option C |
| --- | --- | --- | --- |
| [Criterion one] | [Rating or detail] | [Rating or detail] | [Rating or detail] |
| [Criterion two] | | | |

## Detailed analysis
### Option A
Strengths. [List]
Weaknesses. [List]
Best for. [Use case]
Sources. [Citations]

[Repeat for each option.]

## Recommendation
Choice. [Option]
Why. [Reasoning tied to the criteria and the reader's situation.]
What would change it. [Condition, such as volume crossing a threshold.]

## Sources
```

Comparison rules. Use the same rows for every option. Include "do nothing" or the current setup when it is a real option. Give hidden costs their own rows (setup, migration, exit, per-unit fees). When the best choice depends on the reader's size or case, say which option wins at which size. A comparison needs at least two options; with one, say so.

## Full report template

```markdown
# [Title]
Date: [YYYY-MM-DD]. Prepared by: [name].

## Executive summary
[One paragraph that covers the whole document.]

## Background and context
[Why this was researched, what questions it answers.]

## Method
- Sources consulted: [number and kinds]
- Period covered: [dates]
- Scope: [included and excluded]
- Depth: [quick, standard or rigorous]

## Key findings
### [Theme one]
Summary. [One sentence.]
Details.
- [Point with evidence and citation]
- [Point with evidence and citation]

### [Theme two]
[Same structure.]

## Data and evidence
[Tables, quotes, figures with sources.]

## Implications
Short term. [Immediate effects.]
Long term. [Strategic effects.]

## Recommendations
### Priority 1. [Action]
- What. [Specific action]
- Why. [Reason from the findings]
- How. [First steps]

### Priority 2. [Action]

## Appendix
- Open questions for later research
- Related documents
- Full source list
```

## Sub-question briefing with audit

Use this for general research done by decomposing the question and searching the web.

```markdown
# [Question], briefing
Generated [YYYY-MM-DD]. Depth: [quick or standard].

## Short answer
[Two or three sentences.]

## Findings
### [Sub-question one]
[Two to four paragraphs with inline citations. Disagreements named.]

### [Sub-question two]

## Cross-cutting patterns
[One or two paragraphs. Where sources agree, where they conflict, what none covers.]

## Sources
1. [Title, publisher, date, link]. Tier: primary, secondary or tertiary.
2. ...

## Audit
Queries sent: [N]. Sources received: [M]. Sources cited: [K].
Failures: [count, and whether the three-in-a-row stop triggered].
Sub-questions: [list].
Not covered: [sub-questions with limited public signal].
```

A sub-question you could not answer stays in the brief with "limited public signal on this". Never drop it quietly.

## Customer question brief

Use when the research answers a question a customer asked, or prepares a reply.

```markdown
## Research. [Question]

### Answer
[Direct answer, bottom line first.]
Confidence. [High, medium or low] because [what drives it].

### Key findings
- [Finding with specific detail and source]

### Context and nuance
[Caveats, edge cases, version limits.]

### Sources
1. [Source], what it contributed

### Gaps and unknowns
- [What could not be confirmed, and who could]

### Next steps
- [Reply to the customer, verify with a person, or research further]
```

Before it goes to a customer, flag anything about roadmap, pricing, legal or security for review, and note if it differs from what the customer was told before. See `internal-knowledge-search.md`.

## Mistakes to avoid

- A summary that only describes the topic and never answers.
- Findings with no citation next to them.
- A comparison where each option has different rows.
- A full report for a question that needed three sentences.
- Recommendations that do not trace to a finding.
- Leaving out the audit counts so a thin base looks thick.

## Related

- [synthesis-and-confidence.md](synthesis-and-confidence.md) shares findings and confidence. It produces the content these templates hold.
- [citations.md](citations.md) shares sources section. It covers how to cite inside these templates.
- [competitive-analysis.md](competitive-analysis.md) shares comparison matrix. It holds the competitive versions.
- [rigorous-investigation.md](rigorous-investigation.md) shares full report. It adds the saved research folder.
- [../plain-writing/shaping-a-piece.md](../plain-writing/shaping-a-piece.md) shares document structure. It covers shaping any long piece of writing.
