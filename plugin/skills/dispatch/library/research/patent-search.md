# Patent search

How to run a patent search that fits its purpose (novelty, freedom to operate, landscape, acquisition diligence or invalidation), with classification follow-up, family grouping and the right date for each purpose.

Keywords: patent search, prior art, prior art search, novelty search, patentability, freedom to operate, fto, patent landscape, patent diligence, invalidity search, cpc, ipc, patent classification, patent family, priority date, google patents, espacenet, uspto, patentscope, claims, 특허 검색, 선행기술 조사, 특허 조사, 자유실시, 특허 분석, 특허 지형, 무효 자료, 특허 분류, 우선일

## The rule that shapes everything

A patent search is never generic. Before any search, commit to one purpose, because each purpose uses a different strategy, ranks hits differently and stresses different parts of the report. Running a novelty search and calling it freedom to operate gives wrong answers in dangerous ways.

| Purpose | The question it answers | What goes wrong with a generic search |
|---|---|---|
| Novelty (patentability) | Is my invention new enough to file? | Misses close claim language, so it looks novel when it is not |
| Freedom to operate | If I sell this in a given country, could I be sued? | Includes expired or abandoned patents, so it looks blocked when it is not |
| Competitive landscape | Who works in this space and where is it heading? | Misses classification trends, so the picture is partial |
| Acquisition diligence | Does the target really own what it claims? | Skips the assignment chain, so ownership gaps go unseen |
| Invalidity (litigation prior art) | Can this specific patent be knocked out? | Includes art published after the priority date, which is useless |

Out of scope, and flagged at the start. Trademarks (a different register and different searches), copyright (no formal registry search, rights arise on creation) and trade secrets (not public by definition). Point the person to suitable help or counsel.

Every result is search signal, not legal advice. The rules for saying so are in [patent-report-and-legal.md](patent-report-and-legal.md) and they are not optional.

## Intake

Ask one question at a time. Skip the ones that do not apply.

1. The invention, in two or three sentences. What it does and what is new about it. Reject mush such as "AI for healthcare" once, with the follow-up "what does it do that existing systems do not?", then proceed and record the caveat in the report.
2. The purpose, one of the five above. If the answer is "all of them", ask for the main one. The others can run as follow-up searches later.
3. Jurisdictions, for freedom to operate, landscape and diligence only. United States, Europe, China, Japan, Korea, international applications under the PCT, or worldwide. Freedom to operate only matters where the product is made, used or sold. Skip this for novelty (the art that counts is worldwide) and invalidity (the target patent sets the jurisdiction).
4. Known prior art. A patent number or paper already seen. Searching next to one known document is far more precise than starting cold. Accept "none", but ask whether they have seen any related work informally.
5. Risk tolerance, for novelty and freedom to operate. Strict (one close hit means abandon this path, so rank hard and surface verdict-grade hits) or signal-gathering (breadth and the lay of the land).
6. Counsel status, for novelty and freedom to operate. Have they spoken with a patent attorney, and do they accept the output is a technical assessment only. This turns on the full disclaimer.

Do not reopen intake once searching starts.

Headless defaults. If no purpose was stated, infer it from the wording ("can I patent" means novelty, "can we launch" means freedom to operate, "who is filing" means landscape, "does the company own" means diligence, "invalidate" or "kill" means invalidity). If nothing fits, run a landscape search, which carries the least legal exposure. For freedom to operate with no jurisdiction given, use the United States and Europe and say so. State every chosen reading in the report.

## Where to search

| Source | Strength |
|---|---|
| Google Patents | Broad coverage, free, good full text and classification filters. The usual workhorse |
| Espacenet (European Patent Office) | Worldwide coverage, strong for non-US documents and families |
| `USPTO` Patent Public Search | The full US collection. Assignment records are searched separately at the `USPTO` assignment database |
| WIPO `PATENTSCOPE` | International (PCT) applications and many national collections |
| The Lens | Patents linked to scholarly papers, with citation data. Its API needs a key |
| National office databases | For depth in one country, such as the Korean, Japanese or Chinese office |
| Scholarly and web search | Papers, products, manuals and standards are prior art too |

Search one call at a time with about a second between calls, and confirm each response first. If one source throttles, wait, retry once, then take that query to another source and log the switch. The integrity rules (cite only what this session returned, three counts, retry once, stop after three failures) are the same as in [literature-review.md](literature-review.md).

## Query plans by purpose

Novelty, about 6 or 7 queries.
- Three narrow queries on the invention's own technical terms.
- Two broad concept queries with synonyms, across two sources.
- One classification-limited query once the class is known (see below).
- Optional, the forward citations of the closest document.
- Rank by how closely each document's claims and disclosure match the invention's elements. Show the first independent claim word for word for the top hits.

Freedom to operate, about 8 to 15 queries, more with more jurisdictions.
- Two or three queries per jurisdiction, using that jurisdiction's office or filter.
- Live patents only. Exclude expired, lapsed and abandoned ones. Also watch published applications that could still grant with claims that cover the product.
- A classification follow-up after the first hits.
- Read independent and dependent claims, since both matter for infringement.
- Rank by claim-by-claim risk. A patent is high risk when at least one independent claim reads on the product as designed.

Competitive landscape, about 8 to 10 queries.
- Two or three broad queries on the technology space, not the specific invention.
- Pull the classes from the top hits.
- One query per top-five filer to gauge each portfolio.
- Optional, citation data to find foundational patents.
- Rank by filing count and recency. Report the top five filers and up to three emerging entrants (first filing in this space within the last two years), plus a ten-year filing trend per top filer.

Acquisition diligence, about 6 to 12 queries.
- Two or three queries on the target's name, plus subsidiaries and former names.
- Searches on key named inventors.
- Assignment record lookups to check the chain of title.
- Group all hits by family.
- Rank families by citations (foundational or niche), recency (active work or legacy) and claim breadth. Check whether patents sit in the core business or on the edges.

Invalidity, about 5 to 8 queries.
- Fetch the target patent first. Its priority date, claims and classes.
- Classification queries limited to before the priority date.
- Keyword queries on the language of the broadest independent claim, limited the same way.
- Optional, the documents cited by the target and documents citing them.
- Rank by knock-out potential. Highest is a single earlier document that discloses every element of the broadest claim.

## Classification follow-up, always

Keyword search alone misses prior art written in other words. A 1995 patent may say "neural network for visual classification" where a new one says "machine learning for image recognition". Fields borrow each other's terms, and drafters sometimes pick unusual words on purpose to widen claim scope. Patent classification exists to bridge this.

- CPC (Cooperative Patent Classification) is run jointly by the European Patent Office and the `USPTO` and has been used since 2013. It is the most detailed scheme, with roughly 250,000 subdivisions. Prefer it.
- IPC (International Patent Classification) is run by WIPO, has roughly 70,000 to 80,000 subdivisions, and is the fallback for older documents and offices that do not use CPC.
- Both are hierarchies. For example G06N covers computing based on specific computational models, G06N3/00 those based on biological models, G06N3/04 network architecture, and G06N3/045 combinations of networks.

The routine.
1. Run the first keyword queries for the chosen purpose.
2. Read the classes of the top five hits.
3. If three or more of the five share a class, that is the dominant class. If they are spread, take the most frequent class across the top ten. If still spread, use the top two.
4. Use the most specific class that at least two top hits share (G06N3/045, not just G06N). A bare top-level class is too broad.
5. Run one query with the same keywords limited to that class, one per dominant class.
6. Merge, remove duplicates and rank again. Record the follow-up in the audit and show the dominant classes in the report.

Do not trust the class of the single top hit, which may be an outlier. Do not skip the follow-up to save a query. It usually turns up a few more documents per class, some of them the vocabulary-mismatch cases that matter most. Examples of what it catches. Expert-system and decision-support patents from the 1990s next to modern "AI diagnosis" filings. Stereolithography resin patents from the 1980s next to "3D printing polymer" filings. Preference-matching patents next to "recommender" filings.

The cost of skipping it, by purpose. In a novelty search, a false "novel" that an examiner later overturns. In freedom to operate, false confidence about a patent written in other words. In invalidity, a weak case because the knock-out art used another field's terms. In landscape and diligence, a missing view of the technology's lineage.

## Families

One invention is often filed in several countries, for example US, European, Japanese and Chinese members of one family from one priority filing. Group hits by family (the family identifier, or the shared priority number) and report each family once, listing its member countries. Treating members as separate hits inflates counts and confuses risk. If grouping is incomplete, say so in the audit and suggest manual checking.

## Dates

Four dates differ, and the report must show the one that matters for the purpose.

| Date | Meaning |
|---|---|
| Priority date | The earliest filing the application claims. Often earlier than the filing date |
| Filing date | When this application was submitted |
| Publication date | When the application became public, usually about 18 months after priority |
| Grant date | When the patent was granted, later than publication |

| Purpose | The date that matters |
|---|---|
| Novelty | Prior art is anything public before your own filing or priority date |
| Freedom to operate | Grant date and current legal status (in force, expired, lapsed) |
| Landscape | Publication date, when the knowledge became public |
| Diligence | Grant date and the assignment record dates |
| Invalidity | The target's priority date, which is the cutoff for prior art |

## Reading claims

- For each close hit, pull the first independent claim (usually the broadest and the main vehicle for anticipation or obviousness) and the dependent claims that add the inventive step.
- Anticipation needs one earlier document that discloses every element of the claim. Obviousness can combine documents. Map elements one by one instead of judging overall similarity.
- If claim text cannot be pulled, fall back to the abstract and mark the rationale as abstract only.

## Error handling

| Situation | What to do |
|---|---|
| The person will not pick a purpose | Do not start. Ask again with examples, or apply the headless default |
| A generic invention description | Ask once what it does that existing systems do not |
| A source throttles | Wait, retry once, move the query to another source, log it |
| No key for a citation service | Skip citation signals, say manual review is recommended. Never invent citation data |
| Claim text unavailable | Use the abstract and flag it |
| Fewer than three hits overall | Report it as niche art or a real gap. Never fabricate |
| Three failures in a row | Stop and report what is missing |
| An invalid target patent number | Check the number format and ask the person to confirm |
| The report fails to build | Save the raw results as a data file so the work is not lost |

## Common mistakes

- Searching before a purpose is chosen.
- Asking all the intake questions at once.
- Keyword search with no classification follow-up.
- Counting family members as separate hits.
- Mixing up priority, filing, publication and grant dates.
- A verdict with no claim text behind it.
- Suggesting design-arounds without saying a patent attorney must review them.

## Related

- [patent-report-and-legal.md](patent-report-and-legal.md) - patent search; verdict scales, report sections and the mandatory disclaimer.
- [literature-review.md](literature-review.md) - prior art; scholarly papers count as prior art and are searched the same way.
- [search-strategy.md](search-strategy.md) - search operators; query writing, broadening and narrowing in general.
- [competitive-analysis.md](competitive-analysis.md) - competitive landscape; a patent landscape adds filing data to competitor research.
- [../brainstorm/landscape-search.md](../brainstorm/landscape-search.md) - prior art; a quick scan before a design decision without a formal patent search.
