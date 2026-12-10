# Grant funding search

How to find where a research idea fits a funder. Position the idea against the literature, find which institutes and review panels fund similar work, and spot active calls, with NIH as the worked case.

Keywords: grant search, research funding, funding opportunity, nih grant, nih reporter, funded projects, institute, study section, nosi, notice of special interest, foa, funding opportunity announcement, program officer, research positioning, significance, innovation, nsf award search, cordis, ntis, 연구비, 연구 과제, 과제 공모, 연구비 검색, 지원 기관, 연구 제안, 국가연구개발, 과제 탐색

## What this produces

A funding strategy the researcher can edit, copy from and share with a mentor. It covers how the idea sits against current evidence, which institutes and review panels fund nearby work, which open calls fit, which funded projects overlap, and what to do next. It is not a finished application.

The source practice covers NIH only and treats other funders as out of scope. The method below works for any funder that publishes its funded projects, so the agent can apply it elsewhere. Flag at the start when the funder is not NIH and say which parts (mechanisms, due dates) do not transfer.

## Integrity rules

The same as for a literature review. Cite only what this session's searches returned. Label anything from memory as background, outside the counts. Keep queries sent, results shown and results cited as three separate numbers. Retry a failed call once after about three seconds, and stop after three failures in a row and report what is missing. Run calls one after another with about a second between them. Never fill a thin facet from memory, and never invent the details of a call that could not be fetched. Full detail is in [literature-review.md](literature-review.md).

## Intake

One question at a time.

1. The research idea in two or three sentences. The question, what is new, and why it matters clinically or practically. Push back once on mush such as "biomarkers for disease X".
2. Career stage. Pre-doctoral, postdoctoral, early career (first major grant or career award), independent investigator, or senior PI with program-scale work.
3. Preliminary data. None, pilot (early single-site findings), strong (several experiments, ready for a major grant), or validated (multi-site, ready to publish).
4. Environment. Research-intensive institution, mid-tier, resource-constrained, or an academic and industry partnership.
5. Submission posture. New application, resubmission with reviewer comments to answer, or still exploring.
6. Known targets. Institutes already in mind, or "no preference, find the right ones", which is the common case.

Why each matters. Stage, scope and data together decide which mechanism is fundable. Environment limits realistic scope and opens programs aimed at smaller institutions. A resubmission needs a reviewer-response section. "Exploring" shifts the weight toward the landscape and away from strategy.

Headless defaults. Early career, pilot data, research-intensive institution, new application, no preferred institute. State these in the report as assumptions.

## Step 1. Position the idea in five searches

Run one literature search per facet, in order.

| Facet | Query pattern | What it gives |
|---|---|---|
| Established | the idea plus "evidence" | What is already known |
| Stakes | the topic plus mortality, burden, cost or prevalence | Why it matters |
| Current approaches | the topic plus standard of care, current treatment or approach | The state of the art |
| Adjacent methods | a related technique applied to the topic | Methods that could transfer |
| Gaps | the topic plus limitations, unanswered, future directions or challenge | Where the opening is |

From each facet, pull two or three quotable findings with their citations. Draft positioning language in the pattern "The field has established X (citations), but Y remains unanswered (citations)". This becomes the seed of the application's significance and innovation sections.

## Step 2. Map who funds this

Search the funder's public database of funded projects. For NIH this is RePORTER. Comparable databases exist elsewhere, such as NSF Award Search for the US National Science Foundation, `CORDIS` for EU framework programme projects, Gateway to Research for UK Research and Innovation, and NTIS for Korean national R&D projects.

Run two searches.

- Narrow, with the key terms joined by AND, limited to active projects. This finds direct overlap.
- Broad, with terms, synonyms and related concepts joined by OR. This finds adjacent work.

Limit both to a recent window. For NIH, use the current federal fiscal year plus the three before it. The federal fiscal year runs from 1 October to 30 September and is named for the year it ends in, so 1 October 2026 starts fiscal year 2027. Compute the window from today's date at run time. A hardcoded year list goes stale.

Then count.

- The administering institute of each project (for NIH, the institute or center code such as NCI, `NHLBI` or NIMH). The top three are the likely homes.
- The review panel of each project (for NIH, the study section). The top two are where the application will likely be reviewed. Some projects have none listed, so skip blanks.
- Call numbers that appear in the records. For NIH, notices of special interest carry numbers in the form NOT-<IC>-<YY>-<NNN>, for example NOT-OD-24-123. A notice tells you an institute has a stated interest in the area, which helps when the project fits it.

For each notice number found, fetch the notice from the funder's guide and read its scope and expiry date. If the fetch fails, log the number as not fetched and leave it out. Never write details of a notice you could not open. Model memory produces plausible fake notice numbers.

Tool note. NIH RePORTER's API takes searches as POST requests with a JSON body, so a fetch tool that only sends GET requests cannot query it. Use a tool that can POST, or the RePORTER web search, and say which in the audit. The API needs no key for public data.

## Step 3. Match the mechanism

Covered in [grant-proposal-strategy.md](grant-proposal-strategy.md), with the career stage, scope and data matrix, the mechanism table, due dates and the report.

## Error handling

| Situation | What to do |
|---|---|
| A positioning facet returns nothing | Say so in the report with a note to check the wording. Do not fill it |
| The narrow funded-project search returns fewer than 5 | Record the low count and lean on the broad search |
| A notice cannot be fetched | Log it as not fetched and continue |
| The database errors | Retry once after about 3 seconds, then log and continue with what you have |
| An access error (401 or 403) | Stop and say the connection or key needs checking |
| Three failures in a row | Stop and report what is missing |
| The report fails to build | Save the raw data so the work is not lost |

## Common mistakes

- Firing searches in parallel and tripping rate limits.
- Trying to query a POST-only API with a GET-only fetch tool, which fails quietly and leaves the institute section hollow.
- Hardcoded fiscal years.
- Recommending a mechanism from career stage alone.
- Filling thin facets from memory.
- Skipping the audit or the program officer step.
- Blurring results found, shown and cited.

## Related

- [grant-proposal-strategy.md](grant-proposal-strategy.md) - grant strategy; mechanism matching, due dates, the program officer step and the report.
- [literature-review.md](literature-review.md) - literature search; the positioning facets use the same search discipline.
- [problem-selection-risk-and-impact.md](problem-selection-risk-and-impact.md) - impact; framing why the project matters before writing the significance section.
- [rd-program-budget.md](rd-program-budget.md) - budget; indirect costs and program budgets once funding is won.
- [search-strategy.md](search-strategy.md) - search query; AND and OR searches and widening a thin search.
