# Knowledge synthesis and confidence

How to merge results from many sources into one answer, keep real disagreements visible, and say how sure you are in words the reader can act on.

Keywords: synthesis, knowledge synthesis, deduplication, merge sources, conflicting sources, confidence level, uncertainty, summarize results, themes, cross-cutting patterns, adversarial review, counterargument, escalate, 종합, 정리, 요약, 중복 제거, 상충, 신뢰 수준, 불확실성

## The pipeline

1. Deduplicate. Merge the same information found in several places.
2. Cluster. Group related results by theme or sub-question.
3. Rank. Order clusters and items by how well they answer the question.
4. Assess confidence from freshness, authority and agreement.
5. Synthesize a narrative answer with a citation on each claim.
6. Format at the level of detail the result count calls for.

## Deduplicate

Signs that two results are about the same thing.

- The same or very similar text.
- The same author or sender.
- Timestamps within a day or two of each other.
- The same project, document or decision named.
- One refers to the other ("as discussed in the channel", "per the email", "see the doc").

How to merge. Write one item, use the most complete version as the main text, add any detail only another source has, and cite every place it appeared. When choosing the main version, prefer the most complete, then the most authoritative (an official doc over chat), then the most recent for anything that changes over time.

Keep items separate when they reach different conclusions, come from different people with different views, show a decision that changed (version one and version two), or cover different periods.

Worked example. A chat thread on the 14th where the lead says to go with REST, an email on the 15th confirming REST with reasons, the design doc updated on the 15th, and a tracker task marked done on the 15th. These merge into one finding. "The team chose REST over GraphQL for the API redesign. The lead made the call because GraphQL was more than the use case needed. It was discussed in the engineering channel on the 14th, confirmed by email on the 15th, the design doc now reflects it, and the tracker task is closed." Then list all four sources.

## Cluster and write by theme

Group by theme or sub-question, never source by source. "From chat... From email... From the drive..." makes the reader do the synthesis. Under each sub-question, write two to four paragraphs with inline citations. Then add a short section of cross-cutting patterns, one or two paragraphs on what holds across sub-questions: where sources agree, where they fight, what nobody covers. That view does not belong inside any single sub-question, and skipping it loses the most useful part.

## Confidence

Rate each finding, not just the whole report.

| Level | When | How to write it |
| --- | --- | --- |
| High | Several fresh, authoritative sources agree | State it directly. "The team chose REST." |
| Moderate | One source, or the sources are somewhat dated | Say where it came from and as of when, and that it may have changed. "Based on the engineering discussion last month, the team was leaning toward REST. This may have moved since." |
| Low | Old, informal or contradicted sources, or inference | Say what you found, why it is weak, and who could confirm. "I found a three-month-old chat reference but no decision document. Check with the team lead." |
| Unable to determine | Nothing relevant found, or it needs expertise the sources lack | Say so, list where you looked, name who could answer |

Never present a weak finding in the same voice as a strong one. Do not convert confidence into fake precision such as "82 percent sure".

## Conflicts

When sources disagree.

1. Name the conflict plainly.
2. Give each version with its source and date.
3. Say which is more recent or more authoritative, and why that matters here.
4. Say which you lean to and why, or that it cannot be settled from what you have.
5. Say how to settle it (who to ask, what record to check).
6. If the answer goes to a customer, use the most conservative version until it is resolved.

Never average two disagreeing sources into a middle neither one supports. That is a form of fabrication. When qualitative and quantitative evidence disagree, treat it as signal. Check whether they measured different populations, or whether stated preference and actual behavior differ, before choosing.

Example of conflict wording. "Sources disagree on the API approach. A chat thread on 10 January leaned to GraphQL. The lead's email of 15 January confirmed REST, and the design doc updated that day reflects REST. The later, more formal sources point to REST as the final decision; GraphQL was explored first."

## Detail level by result count

| Results | Shape |
| --- | --- |
| 1 to 5 | Give the answer, then each result with its context. No summarizing needed |
| 5 to 15 | The answer, then a short summary per theme, then the three to five key sources and a count of the rest |
| Over 15 | The answer from the most relevant results, then the main findings each with how many sources support it, then the top three sources, the total count, and an offer to go deeper on any part |

Rules for all sizes. Lead with the answer, not with how you searched. Synthesize instead of listing raw results. Keep the nuance and caveats that change what the reader would do. Give enough detail that the reader can decide whether to open a source. Do not trim so hard that useful detail is lost, and do not pad with results that only matched a keyword.

## Check your own conclusion

Before settling, run an adversarial pass. These four questions are the default set.

1. What evidence would prove this wrong, and did I search for it?
2. What is the strongest counterargument a well-informed skeptic would make? Write it fairly.
3. Which claim rests on the weakest source, and what happens to the conclusion without it?
4. What did I not search for, and could it change the answer?

If you stated hypotheses up front, mark each confirmed, refuted or under-determined with the evidence. Search on purpose for disconfirming evidence with queries such as "X criticism", "X failed", "problems with X", "X versus Y". Research that only confirms is the failure this pass exists to stop.

## Answer directly or escalate

Answer directly when official documentation clearly covers it, several reliable sources agree, the question is factual and not sensitive, and no commitment, date or price is involved.

Check with a person first when the answer involves roadmap promises or dates, pricing or contract terms, legal, security, privacy or compliance questions, a precedent or a new expectation, a customer's custom setup, sources that contradict each other, expertise you lack, or a customer at risk where a wrong answer would make it worse. Route by subject. A subject expert for technical depth, product for roadmap and capability, legal or compliance for terms and data handling, billing for money, engineering for custom setups and bugs, leadership for exceptions.

## Mistakes to avoid

- Listing results by source.
- Burying the answer under the method.
- Silently picking one side of a conflict.
- Dropping the outlier because the rest agree.
- Treating "no result" as "no", when it may mean the source was not searched or is not connected.
- Confident wording on a single dated chat message.

## Related

- [source-evaluation.md](source-evaluation.md) shares authority and freshness. It rates the inputs to confidence.
- [brief-templates.md](brief-templates.md) shares findings and summaries. It gives the shapes the synthesis fills.
- [rigorous-investigation.md](rigorous-investigation.md) shares adversarial pass and hypotheses. It runs this check with saved evidence.
- [qualitative-synthesis.md](qualitative-synthesis.md) shares themes and affinity grouping. It synthesizes interviews and feedback.
- [../brainstorm/premise-challenge.md](../brainstorm/premise-challenge.md) shares counterargument. It challenges the premise behind a plan.
