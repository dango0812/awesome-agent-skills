# Rankings push

How to move pages that already rank on page two onto page one, fix results with weak click-through, and launch new pages so they start strong.

Keywords: striking distance, page two, positions 8 to 20, rankings push, low ctr, click-through rate, title rewrite, cannibalization, keyword cannibalization, quick wins, refresh content, new page launch, request indexing, 순위 올리기, 2페이지, 클릭률, 키워드 잠식, 카니발리제이션, 콘텐츠 갱신, 새 페이지 출시

An audit finds what is broken. Once the foundations hold (crawl, index, speed, on-page basics), the cheapest growth is usually a page the search engine already finds relevant. It is closer to page one than any new page, and it needs a small, targeted change rather than a new build.

## Find the candidates

Pull query and page pairs from the Search Console performance report for the last 28 days. Compare with the previous 28 days so a one-off spike does not mislead you. Use every returned row before you filter or cut the list, so good queries are not lost just because they sit outside the top rows by impressions.

| Bucket | Filter | Fix type |
|---|---|---|
| Striking distance | Average position 8 to 20, impressions above a floor that fits the site (often 100 or more a month) | Content and links |
| Weak click-through | Position 1 to 5, CTR well below other pages of the site at similar positions | Title and meta description only |
| Near the top | Position 4 to 7 on a revenue query | Content, links and the format the results page rewards (a table, steps, a short definition) |

Notes on the data.

- Average position is an average over every impression. A page that shows at 3 for one query variant and 30 for another averages near 16. Check the query and page together.
- Search Console data is sampled and hides anonymized queries, so totals by query will not add up to page totals.
- Google reported a logging error that inflated impressions from 13 May 2025 until 27 April 2026. Clicks were not affected, but impressions, CTR and average position were, and the historical figures were not corrected. Do not compare impressions, CTR or position across 27 April 2026. Compare clicks instead, or keep both periods on the same side of that date.

Rank the candidates by business value, not by impressions. A position 11 query that brings demo requests beats a position 9 glossary term with three times the impressions. Use analytics conversions where you have them; headless and without analytics, rank commercial and transactional queries above informational ones and say so.

## Check for cannibalization first

If two of your pages rank for the same query, positions often swap between them and neither climbs. In the performance report, filter by the query and look at the pages tab. Two or more URLs for one query, with positions that alternate over time, is the sign.

Pick one owner page, the one with the best intent match and the most links. Merge the useful parts of the other into it and 301 redirect the old URL to the owner. If the second page serves a real, different intent, re-target it to that intent instead (new title, H1 and focus) and link it to the owner. Record each case in the cannibalization map of the report.

## Diagnose against the top three

Open the three results ranking above you. For each, write down the concrete reason it wins. Usually it is one of these.

- Intent match. It answers the question the searcher asked; yours answers a neighboring one. A pricing query answered by a features page loses.
- A missing section. It covers a sub-question you skip. People Also Ask and the subheadings across the top results show what searchers expect.
- Freshness. Its facts, screenshots or year are current and yours are not.
- Format. It has the table, the steps or the tool the query calls for.
- Links. More and stronger pages link to it, inside its site and from outside.

If you cannot name a reason, do not guess with a rewrite. The gap is more likely authority than the page, and the fix is links (see [link-building-and-digital-pr.md](link-building-and-digital-pr.md)), not more content.

## Make the smallest change that closes the gap

- Answer the query in the first two sentences, then expand. This is also the passage AI answers tend to quote.
- Add the missing section. Do not rewrite the whole page; a page that already ranks has signals worth keeping.
- Put the query in the title and H1 if it reads naturally. If the title already fits, leave it.
- Add internal links to the page from your strongest related pages, with anchor text that describes the target. This is often the biggest single lever and the most neglected one. See [navigation-and-internal-links.md](navigation-and-internal-links.md).
- Refresh what is stale: facts, screenshots, the year where the content really changed, broken links. Change the visible date only after a real update.
- For weak click-through only, change the title and meta description and nothing else, so you can tell what caused any change. Title patterns are in [on-page.md](on-page.md).

## Measure, wait, stop

1. Before the edit, record the starting position, impressions, clicks and CTR for the query and page, with the date.
2. Make one change set per page.
3. Wait three to four weeks before judging or editing again. Rankings take time to settle, and stacked changes make it impossible to know what worked.
4. Compare the same length of period before and after, on the same side of any known data break.
5. If two rounds move nothing, stop editing. The page is probably limited by intent mismatch (the engine wants a different kind of page) or by authority, and more on-page work will not fix either. Move to links, or build the page type the results page shows.

## Run it on a schedule

Turn the push into a weekly routine. Each week, pull the candidates, skip any page still in its three to four week cooldown, pick the top few by business value, make one change each, and log the baseline. Stop working a page after two rounds with no movement. Keep the log in one place so the next audit can see what was tried, and never recommend a change that already failed. A weekly run usually pairs with a link prospecting routine for the pages whose gap is authority.

## Launching a new page

A new page should launch with everything it needs to be found, so it does not spend months as an orphan.

- Internal links from at least three relevant existing pages, with descriptive anchors.
- A unique title and meta description that match the target query.
- One H1, in line with the title.
- A self-referencing canonical.
- Listed in the XML sitemap.
- Structured data where the page type supports it ([structured-data.md](structured-data.md)).
- Main content in the server-rendered HTML, not only after scripts run ([javascript-rendering.md](javascript-rendering.md)).
- Indexable. No stray noindex, not blocked in robots.txt.
- Linked into the right conversion path (see `marketing-copy` for the page's words and calls to action).

After launch, request indexing once with URL Inspection in Search Console. Asking again does not speed anything up. If the page is still not indexed after a few weeks, work through the indexing causes in [crawl-and-index.md](crawl-and-index.md) instead of resubmitting. For Bing and other engines that support it, IndexNow can notify them of the new URL.

## Related

- [audit-synthesis-and-prioritization.md](audit-synthesis-and-prioritization.md) shares "quick wins". Where this sits in the order of work.
- [traffic-drops-and-recovery.md](traffic-drops-and-recovery.md) shares "click-through rate". Reading Search Console changes over time.
- [search-console-and-analytics.md](search-console-and-analytics.md) shares "positions 8 to 20". Pulling and filtering the performance data.
- [on-page.md](on-page.md) shares "title rewrite". Title and description patterns for weak click-through.
- [search-intent-and-sxo.md](search-intent-and-sxo.md) shares "intent". When the gap is the wrong page type.
- [keyword-research-and-clustering.md](keyword-research-and-clustering.md) shares "keyword cannibalization". Mapping one page per intent.
- [content-quality-and-eeat.md](content-quality-and-eeat.md) shares "refresh content". Real updates against date bumps.
- [link-building-and-digital-pr.md](link-building-and-digital-pr.md) shares "striking distance". When the gap is authority.
- [audit-report-and-deliverables.md](audit-report-and-deliverables.md) shares "cannibalization". The cannibalization map table.
