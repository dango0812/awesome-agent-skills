# Reading search ad data without false conclusions

Avoid the traps in search ad reports before deciding to pause, keep or scale, covering withheld search terms, misleading names, mixed conversion columns, several destinations per group, click-date attribution, experiment arms, short change history, windows, small samples, break-even conversion rate and how to state findings to a client.

Keywords: search terms report, withheld search terms, conversions vs all conversions, click date attribution, experiment arms, change history, small sample, break even conversion rate, wasted spend, verified inferred stale, 검색어 보고서, 숨겨진 검색어, 전환 열, 클릭일 기준 귀속, 표본 크기, 손익분기 전환율, 낭비 지출

Search ad reports are partial by design and plausible by accident. Default views drop data silently, names suggest contents they do not have, and small accounts produce numbers that look like findings. Grading what you find is in [ads-audit.md](ads-audit.md).

## What the data hides

Search terms are a sample. The platform withholds any query searched by too few people; on low-volume accounts 50 to 65 percent of clicks often have no disclosed term (practitioner-reported). Visible terms skew toward common searches.

- Every claim about what a campaign buys carries the ratio, for example "of the 13 clicks disclosed, out of 33 total".
- Pull the report unfiltered first. Filtering to terms with clicks drops impression-only terms, and with a low row limit hides most of the picture.
- Nothing recovers the withheld queries. The query never reaches your site, so analytics or the database can show what each session did (joined on the click ID) but never what was typed.
- Disclosed clicks are the sum of clicks in the report, total clicks come from the campaign for the same window, and withheld is the difference.

Names describe intentions, not contents. A group named "competitor, commercial" can hold only informational keywords. Read the keywords and the search terms.

"Conversions" is several things in one column. The main conversions column counts actions marked primary plus any secondary actions a campaign's custom goal pulls in; the all-conversions column adds the rest. Check campaign goals as well as action settings, since one campaign can mix a page-view proxy, a trial signup and a booked demo. Segment by conversion action before calling anything a lead or demo, check each action's attribution model and click window, and do not read much into one campaign's share under data-driven attribution at low volume.

One group can send traffic to several pages. Ads carry their own final addresses and stale pages linger long after a new one ships. Check which destinations serve and how traffic splits before judging page performance.

Dates are click dates. A conversion recorded today can appear dated a week earlier. When a client says "we got one today" and your pull says the 11th, both are right; say "clicked on the 11th".

Identical campaign names are usually experiment arms. Expired arms inherit the base name and can stay enabled while serving nothing. Check the experiment type and serving status before believing in duplicates.

Change history is short. Field-level detail covers 30 days; resource-level "something changed" covers 90 days; beyond that nothing is recoverable, so say a shift four months ago may have no recoverable explanation. Others change the account too (staff, automated rules, scripts, agents, recommendations, the desktop editor). The change log records which client type made each change; report that rather than guessing who or why. Desktop editor changes may not appear at all, so a missing edit does not prove nobody made one. A repeating weekday and time pattern under one user is a scheduled job.

## The window is not the picture

- Establish how long something has run before quoting efficiency, and quote recent and lifetime figures when they diverge.
- Do not pool across configuration changes. If bids, keywords, budget, ads or targeting changed mid-window, the period averages several experiments. Bid-only changes break cost and volume comparisons but leave intent and audience questions readable.
- Bid strategies in learning cannot be judged or optimized; still fix verified breaks (tracking down, wrong page) first.

## Small numbers

Skepticism runs both ways. One conversion on one click proves no more than zero on five clicks disproves. Zero conversions in a number of clicks only rules out conversion rates at or above these values at 95 percent confidence (lab-checked as one minus 0.05 to the power of one over the clicks).

| Clicks | Rules out rates at or above | What you can say |
|---|---|---|
| 5 | 45 percent | Nothing; zero is expected |
| 10 | 26 percent | Still nothing useful |
| 30 | About 10 percent | You can begin doubting a strong rate |
| 50 | About 6 percent | Meaningful for high-intent search |
| 100 | 3 percent | Underperforming if break-even is above 3 percent |

Before calling spend wasted, compute break-even conversion rate as cost per click divided by target cost per acquisition. A 4-dollar click against a 200-dollar target breaks even at 2 percent. If break-even sits below the plausible range for that traffic, the term is not failing, it is unmeasured. Then estimate how long a readable sample takes at current volume; "let it run" is honest only with a date you will actually know by, and at five clicks a month the honest answer may be never. Sizing method is in [measure-sample-size.md](measure-sample-size.md).

## Documents describe a day

Audits, status documents and proposals were true when written; every number in them is stale until re-pulled. The claims repeated most confidently ("zero conversions", "wasted spend", "wrong intent") are the ones most likely to change. Carry the date with the claim, such as "as of the audit on the 2nd".

## Stating findings

Label each claim. Verified means pulled live this session, unfiltered and reconciled against a total. Inferred means reasoned from verified data and possibly wrong. Stale means from a document, earlier session or the client, with its date. Keep stale claims out of client-facing sentences unless labeled.

The test before anything reaches a client is whether they could disprove it in a minute with their own access, since they have the same reports. Volunteer the limits first (disclosed-click ratio, sample size, configuration changes); it costs nothing and makes the rest credible. If a claim touches a landing page, open the page rather than describing it from its address or a document; calendar embeds and chat widgets load by script and will not show in a static fetch. When a client challenges a finding and is right, concede plainly and move on; stacked retractions cost more credibility than the original error.

| Sounds like | Usually |
|---|---|
| "This campaign has zero conversions" | True the day the document was written |
| "The search terms are junk" | You see about 40 percent of clicks |
| "That group is wrong intent" | It is named that; keywords say otherwise |
| "x dollars wasted on those terms" | Below any readable sample |
| "It converted, so the term works" | One conversion on one click is noise |
| "Performance declined in August" | Bids changed three times that month |
| "Traffic lands on the new page" | Two ads serve, one to the old page |
| "It got a demo" | It got a conversion; check which action |
| "There are duplicate campaigns" | Expired experiment arms |
| "Nobody touched it last quarter" | Detailed history covers only 30 days |

## Related

- [ads-audit.md](ads-audit.md), wasted spend, grading what you find.
- [ads-google-search.md](ads-google-search.md), search terms report, the weekly ritual.
- [measure-sample-size.md](measure-sample-size.md), small sample, how long until readable.
- [../data-analysis/attribution-models.md](../data-analysis/attribution-models.md), click date attribution, how credit is assigned.
- [ads-operating-check.md](ads-operating-check.md), change history, the weekly call.
