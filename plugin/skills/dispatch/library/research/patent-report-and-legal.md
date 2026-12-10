# Patent report and legal disclaimer

The verdict scale for each patent search purpose, the eight report sections, and the disclaimer rules that keep a technical search from being read as legal advice.

Keywords: patent report, patent verdict, novelty opinion, fto report, freedom to operate report, patentability report, invalidity report, patent landscape report, legal disclaimer, not legal advice, patent attorney, attorney-client privilege, claim chart, design around, 특허 보고서, 특허 조사 보고서, 선행기술 보고서, 법적 고지, 면책 문구, 변리사, 회피 설계, 클레임 차트

## Verdict scales

Each purpose has its own scale. The verdict is a technical triage, not a legal conclusion.

Novelty.
- Novel. The closest documents leave clear room to differentiate.
- Potentially novel. Real overlap with the closest art, so claims need careful drafting around it.
- Not novel. One earlier document appears to disclose every element as described.

A rough triage rule from practice is to call overlap of the closest document's claims with the invention's elements under about 30 percent novel, 30 to 60 percent potentially novel, and above 60 percent not novel. Treat these as triage bands only. The legal test is element by element, and one fully anticipating document decides it regardless of percentages.

Freedom to operate, given per jurisdiction.
- Clear. No live patent found that appears to read on the product.
- Flagged. One or two live patents may read on it, and a design-around looks possible.
- High risk. Three or more may read on it, so design changes or a license path are needed.

Competitive landscape.
- Concentrated. The top three filers hold more than about 60 percent of the patents in the space.
- Competitive. The top ten hold about 60 to 90 percent, a mature market.
- Emerging. A long tail of filers, the market is still forming.

Acquisition diligence.
- Portfolio verified. Claimed patents are owned, assignment chains are clean, nothing is orphaned.
- Partial verification. Some claimed patents were not found, or a chain is unclear.
- Ownership risk. Significant claimed patents are not owned by the target, or there are major gaps in the chain.

Invalidity.
- Knock-out found. One earlier document discloses every element of the broadest claim.
- Strong obviousness combination. Several documents together cover every element.
- Weak obviousness. Relevant art, but the argument is uphill.
- No material art found. The patent looks strong against this set of art.

## Report sections

Eight sections. Which ones expand depends on the purpose.

1. Summary and verdict. A banner naming the purpose, the one-line verdict, three or four key findings, and the disclaimer where it is mandatory.
2. Closest prior art. Five to ten documents in ranked order. For each, the linked number and title, assignee, priority and filing dates, the first independent claim in italics, a relevance score and one or two sentences on why it is relevant.
3. Patent landscape. A table of the top ten filers by count, the ten-year filing trend, and the distribution across classification codes. Full for landscape and diligence, short otherwise.
4. Citation signals. Foundational patents (often those cited 50 or more times) and recent citation activity, as a proxy for current interest. When no citation data was available, say manual review is recommended and leave the table out.
5. Geographic coverage. Filings by jurisdiction for the top ten hits. For freedom to operate, landscape and diligence. Left out for novelty and invalidity.
6. Freedom-to-operate flags, for freedom to operate only. For each flagged patent, the link, jurisdiction, the relevant claims, a high, medium or low risk level and a mitigation note.
7. Strategy and recommendations, by purpose. Novelty gets claim differentiation ideas. Freedom to operate gets design-around hints and a country strategy. Landscape gets a who-to-watch list and emerging entrants. Diligence gets red flags in the portfolio. Invalidity gets knock-out candidates ranked, with a claim-by-claim analysis. Every recommendation that bears on filing, licensing or launching says a patent attorney must review it.
8. Audit log. Each query with its source, results and status, the three counts (sent, shown, cited), limits of the tools used, failed steps, the counsel answer from intake, and a final reminder to consult a patent attorney.

How each purpose bends the report.

| Purpose | Expand | Shorten |
|---|---|---|
| Novelty | 2 (eight to ten hits with full first claims), 7 | 3, 5 |
| Freedom to operate | 6, 5, 7 | 3 |
| Landscape | 3, 5, 7 | 2, 4 |
| Diligence | 3 as a portfolio table, 5, 7 | 2 |
| Invalidity | 2 as ranked knock-out candidates, 7 | 3, 5 |

Link format. Use full links that open the document in the source the session used, for example a Google Patents page for the publication number. Name the file patent_<invention>_<purpose>_<date>. Close with a chat summary of the path, the purpose, the verdict, the three counts and any tool limits, plus the attorney reminder. For a Word file, the build and checks live in the `document` card.

## The disclaimer is a safety rule

Patent decisions carry money and legal exposure. A reader who confuses search signal with an opinion can be sued after a launch, lose an application after spending on it, or pour money into a direction the search could not justify. The disclaimer prevents that foreseeable harm.

When it is mandatory, and where it goes.

| Purpose | Disclaimer | Where |
|---|---|---|
| Novelty | Mandatory, full version | Section 1, section 7 and section 8 |
| Freedom to operate | Mandatory, full version | Section 1, section 7 and section 8 |
| Landscape | Recommended, short version | Section 8 |
| Diligence | Strongly recommended, short version | Section 8, and section 7 names the attorney review for the deal |
| Invalidity | Strongly recommended, short version | Section 8, and section 7 names the attorney review |

What the full version must say, in plain words.
- This document is search signal, not legal advice.
- The verdict is a technical assessment of the documents found in this session.
- Novelty and freedom-to-operate conclusions have legal consequences and need qualified counsel.
- Before filing or licensing, consult a registered patent attorney or agent in each relevant jurisdiction, and give them this report as a starting point. They verify it independently and give an opinion.
- Their opinion is privileged. This report is not privileged and could be requested in later litigation as evidence of what was known. Nothing here creates an attorney-client relationship.

The short version. "This document is search signal. Consult a patent attorney before any decision based on it."

Why the limits are real, so the disclaimer is specific rather than boilerplate.
- Recent applications may not be indexed yet, and unpublished applications cannot be seen at all.
- Documents may sit in unexpected classes.
- Prior art may be outside patents, in papers, products, manuals or talks.
- Documents may be in languages the search did not cover.
- Law differs by country. For example, the United States moved to a first-inventor-to-file system in March 2013 and gives inventors a one-year grace period for their own disclosures, while many other countries, including those under the European Patent Convention, have no general grace period. Doctrines such as equivalents also differ.

Rules.
- Keep the disclaimer even when the requester says they are a patent attorney. The document may reach a colleague or client later.
- Never bury it in fine print. For mandatory purposes it appears three times.
- Never cut it to make the report feel more authoritative. Authority comes from the method (claim text, family grouping, classification follow-up), and a clear statement of the role adds to it.
- "Consult your attorney" alone is not enough. Say what the verdict means, what counsel adds and what the search could not cover.

## Checklist

- The purpose was chosen before searching, and the verdict uses that purpose's scale.
- Every verdict rests on claim text, or is flagged as abstract only.
- Families are grouped and counted once.
- The date that matters for the purpose is shown for each hit.
- The classification follow-up ran and the dominant classes appear in the report.
- Citation data was used only if actually retrieved.
- The disclaimer is in every place the table requires.
- The audit has every query, the three counts and the failures.

## Related

- [patent-search.md](patent-search.md) - patent search; intake, query plans, classification, families and dates.
- [literature-review-report.md](literature-review-report.md) - audit log; the same search log discipline for academic work.
- [brief-templates.md](brief-templates.md) - research report; other report shapes and executive summaries.
- [competitive-analysis.md](competitive-analysis.md) - competitive landscape; combining filing data with market research.
