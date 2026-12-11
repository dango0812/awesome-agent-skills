# Backlink data sources

Where link data comes from with or without a budget: Search Console and Bing for your own sites, free APIs, the public Common Crawl web graph, commercial indexes, and direct checks of known links, with what each sees, its blind spots and how much to trust it.

Keywords: backlink data, backlink checker, free backlink tools, search console links report, bing webmaster tools, moz api, common crawl, web graph, ahrefs, semrush, majestic, link index, data confidence, referring domains data, 백링크 데이터, 백링크 확인 도구, 무료 백링크 도구, 서치 콘솔 링크, 빙 웹마스터, 커먼 크롤

## When to open this file

Before a backlink audit or link gap, to choose sources and to label every figure with where it came from. The audit method is in [backlink-audit.md](backlink-audit.md).

## Sources compared

| Source | Access | Sees | Blind spots | Trust |
|---|---|---|---|---|
| Google Search Console Links report | Verified owners, free | Top linking sites, top linked pages, top anchor text, as Google sees them | Sampled and capped exports, no history, no authority or spam data, your own sites only | High for what it shows |
| Bing Webmaster Tools | Verified owners, free | Inbound link source and target URLs, anchors, sampled counts; comparison between properties registered to the same account | Bing's smaller index, your own registered sites only | Medium |
| Commercial indexes (Ahrefs, Semrush, Majestic, Moz paid, DataForSEO and similar) | Paid | Any domain, page-level links, anchors, history of new and lost links, their own authority and spam scores | Cost; each index differs; scores are vendor estimates | High for coverage, scores are heuristics |
| Moz API free tier | API key, free signup | Domain and page authority, spam score, link counts, referring domains, anchors | Small monthly quota (reported as about 2,500 rows and one request every ten seconds; recheck), lag of days, smaller index | Fairly high |
| Common Crawl web graph | Public, no key | Domain-level graph: in-links, harmonic centrality, PageRank-style rank for each release (each covers three crawl months) | No anchors, no page-level links, months old, partial coverage | Low; presence and rank only |
| Direct verification of known links | Your own fetches | Whether a given link exists now, its anchor and `rel` | Only links you already know about | Very high for those links |
| Free vendor tools (Ahrefs Webmaster Tools for verified sites, limited free checkers) | Free with limits | Varies | Truncated lists, verified-site limits | Medium |

## How much to believe each figure

When combining sources, weight each by confidence and say so. A working scale: a commercial index 1.0, direct verification 0.95 (for the links it checks), Moz 0.85, Bing 0.7, Common Crawl 0.5. A combined factor is the weighted average of source scores. Where two sources disagree, prefer the higher-confidence one and note the difference.

Rules that follow from the scale:

- Domain-level graph data alone never supports a health score or a per-factor score; report it as low-confidence presence and rank.
- Every figure in a report carries its source and, where known, its date.
- New and lost link trends need a source with history; free sources give a snapshot only.
- Bing comparisons work only between properties both registered to the same account; never use them for an arbitrary competitor.

## Biases in free data

1. Popularity: free crawls favour popular sites and miss niche ones.
2. Truncation: free tools cap lists at a few hundred or thousand links, hiding the long tail.
3. Own-site limits: Search Console, Bing and free vendor webmaster tools only cover verified properties.
4. No quality data: raw graph data has no authority or spam signal.
5. Lag: free sources update monthly at best.

Even so, free sources usually capture the strongest links, which carry most of the value, and for small sites (under a few hundred links) they can show most of the meaningful profile. Commercial indexes claim tens of trillions of known links; treat such figures as marketing, and compare indexes on your own domain.

## When a paid index is worth it

Recommend one when the work needs competitor gaps against sites you do not own, history of new and lost links, page-level data at scale, several client sites, or a careful clean-up before a reconsideration request. Estimate the cost first and get approval (see [strategy-and-planning.md](strategy-and-planning.md#paid-data-sources)).

## Free routes, step by step

1. Export the Search Console Links report (top linking sites, top linked pages, anchors).
2. Add Bing Webmaster Tools and export its inbound links.
3. If a free Moz key exists, pull authority, spam score and referring domains for the site and its top competitors within the quota.
4. Pull the Common Crawl web graph rank for the domain and competitors for a rough comparison.
5. Verify the most important known links directly.
6. Label every figure, list what each source cannot see, and score only what was measured.

## Related

- [backlink-audit.md](backlink-audit.md) shares "backlink audit". The audit these sources feed.
- [link-building-and-digital-pr.md](link-building-and-digital-pr.md) shares "referring domains". Using the data for outreach.
- [search-console-and-analytics.md](search-console-and-analytics.md) shares "search console". The links report and other first-party data.
- [competitive analysis](../research/competitive-analysis.md) shares "competitor research". Studying competitors beyond links.
