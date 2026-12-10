# Crawl budget, facets, pagination and server logs

How to stop parameters, filters, pagination and site size from wasting crawl or hiding pages, and how to read server logs to see what crawlers really fetch.

Keywords: crawl budget, crawl depth, click depth, faceted navigation, filters, url parameters, session id, pagination, infinite scroll, load more, index bloat, server logs, log file analysis, googlebot verification, crawl stats, fetch size limit, 크롤 예산, 크롤링 예산, 패싯 내비게이션, 필터 URL, 페이지네이션, 로그 분석, 서버 로그, 색인 비대

## When crawl budget matters

Crawl budget is how many URLs a search engine is willing and able to fetch from a site in a given time. It is the product of two things. Crawl capacity is how hard the crawler can hit the server without hurting it, and it falls when the server slows down or returns errors. Crawl demand is how much the engine wants the URLs, driven by popularity, freshness and how many it already knows.

Google's own guidance says most sites never need to think about it. It matters for these cases.

- Very large sites, on the order of a million or more unique pages that change about weekly.
- Medium sites, on the order of ten thousand or more pages, whose content changes daily.
- Any site where a big share of URLs sits in the Discovered, currently not indexed state in Search Console.

For a small site with indexing trouble, the cause is almost never budget. Look at quality, duplication, internal links and directives first. See [crawl-and-index.md](crawl-and-index.md).

## Facts about how Google crawls

- Crawl rate adjusts itself. It backs off when responses slow down or return 5xx or 429. The manual crawl rate setting in Search Console was removed in January 2024. To influence crawling, keep the server fast, fix errors, keep sitemaps accurate and remove crawl traps.
- Googlebot fetches only the first part of each file. Google's crawling documentation (as updated in 2026) says Googlebot for Search reads the first 2 MB of an HTML file and the first 64 MB of a PDF, uncompressed, while 15 MB is the default for Google's crawler infrastructure in general. Content, links and structured data past the cut are not seen. Inline base64 images, huge inline CSS or JavaScript, and bloated navigation can push the main content past it. Keep the main content and JSON-LD early in the HTML. (The 2 MB figure is from a source reporting the 2026 docs; confirm on Google's crawling docs before quoting it.)
- Each resource the page needs (CSS, JavaScript, API calls made during rendering) also costs crawl. Caching and fewer resources help large sites.
- Google's crawling and robots reference moved to its own section of Google's developer docs in late 2025, and the files listing Google's crawler IP ranges moved with it. Check the current location before linking to it (unverified detail).
- Conditional requests save crawl. Return 304 Not Modified when `If-Modified-Since` or `If-None-Match` shows the page has not changed.
- AMP gives no ranking advantage of its own. A source reports that from July 2026 Google Search links straight to publisher-hosted AMP URLs, so do not recommend AMP Cache, AMP Viewer or signed exchanges (unverified). Audit AMP pages against the same content and quality rules as any other page, and check that the AMP and canonical versions agree.

## Click depth and orphan pages

- Important pages sit within about three clicks of the homepage. Pages buried deeper get crawled less often and carry less internal link weight.
- An orphan page has no internal links pointing to it. It may be found through a sitemap but is treated as unimportant. Find orphans by comparing three lists: URLs found by crawling from the homepage, URLs in the sitemaps, and URLs that get traffic in analytics or Search Console. A URL in the second or third list but not the first is an orphan.
- Internal links must be real `<a href="...">` elements with crawlable URLs. Links that exist only as click handlers, buttons or fragment routes are not followed. See [javascript-rendering.md](javascript-rendering.md).
- Fixing depth and orphans is architecture work. See [site-architecture.md](site-architecture.md) and [navigation-and-internal-links.md](navigation-and-internal-links.md).

## URL parameters

Parameters multiply URLs. A product listing with three sort orders, four page sizes and a session ID can turn one page into dozens.

| Parameter kind | Examples | What to do |
|---|---|---|
| Tracking | `utm_source`, `gclid`, `fbclid` | Self-referencing canonical to the clean URL. Never link to tracking URLs internally. |
| Session or user | `sessionid`, `sid` | Move to cookies. Never put them in URLs crawlers can reach. |
| Sort and view | `sort=price`, `view=grid`, `per_page=48` | Canonical to the default view, and block in robots.txt if crawl waste is large. |
| Filters (facets) | `color=red`, `size=10` | Decide per facet. See the next section. |
| Pagination | `page=2` | Keep crawlable and self-canonical. See below. |
| Content-changing | `id=123`, `lang=de` | Treat as real pages. Better still, move them into clean paths. |

- Google retired the URL Parameters tool in Search Console in 2022. Control parameters with canonicals, robots.txt, internal linking and consistent URL generation.
- Always emit parameters in one fixed order, so `?color=red&size=10` and `?size=10&color=red` never both exist.

## Faceted navigation

Filters on category pages (color, size, brand, price, rating) can create millions of combinations. Most have no search demand and many return the same or empty results.

1. List each facet and decide whether any of its values match real searches. "Red running shoes" may have demand. "Red running shoes size 10 sorted by price" does not.
2. For facets with demand, give each valuable value a clean, static, indexable URL (for example `/running-shoes/red/`) with unique title, H1, intro text and a self-canonical. Link to it from the category page and the sitemap.
3. For facets without demand, keep them out of the crawl. Google's faceted navigation guidance (published December 2024) recommends blocking those filter URLs in robots.txt, or using URL fragments for filter state, which crawlers ignore. A canonical or `noindex` alone still lets the crawler spend budget fetching every combination.
4. Return a 404 for filter combinations with no results, instead of an empty 200 page.
5. Never let two facets stack without limit. Cap indexable combinations to the ones with measured demand, usually one facet, sometimes two.
6. Keep filter links that should not be crawled out of plain `<a href>` links if they would create traps, or block their URL pattern.

The ecommerce angle (category pages, variants, stock) is in [ecommerce.md](ecommerce.md).

## Pagination

- Google stopped using `rel="next"` and `rel="prev"` as an indexing signal in 2019. Bing may still read them as a hint. They do no harm.
- Each page in a series is linked with a plain `<a href>` to the next and previous pages, and ideally to the first and a few nearby pages.
- Each page in a series has a self-referencing canonical. Never canonical page 2 and beyond to page 1; that hides the items listed only on later pages.
- Do not `noindex` paginated pages that are the only path to the items they list. If you must, make sure every item is reachable another way (sitemap, other categories).
- A "view all" page is fine when it loads fast. Then the series pages may canonical to it.
- Infinite scroll and load more buttons need real paginated URLs behind them, for example `?page=3`, each loadable on its own. Update the address bar with the History API as the user scrolls.
- Titles on page 2 and beyond can add "Page 2" to avoid duplicate titles.

## Index bloat

Index bloat is many indexed URLs with no search value: tag and date archives, internal search results, filter combinations, printer versions, thin location pages, author pages with one post. It wastes crawl and drags on site-wide quality.

1. Compare the indexed count (Page indexing report) with the count of pages that should rank.
2. Group the excess by URL pattern.
3. For each group decide. Remove and return 404 or 410 when worthless with no links. Redirect when it has links or traffic and a close equivalent exists. Merge thin pages into a stronger one. Use `noindex` when users need the page but searchers do not. Block in robots.txt only after the pages have dropped from the index, and only when crawl waste matters.
4. Fix the cause, usually a template or CMS setting that generates the pages, or they come back.

## Server log analysis

Logs show what crawlers actually fetch, which no crawler tool or report can fully show. Use them on large sites, after migrations and when indexing is slow.

### What you need

Access logs covering at least two to four weeks, with timestamp, client IP, method, URL, status, bytes, response time if available, and user agent. Ask the owner or host. CDN logs count too, since many requests never reach the origin.

### Verify the crawler first

User agent strings are easy to fake. Before trusting a line as Googlebot, verify it.

- Reverse DNS on the IP must end in `googlebot.com`, `google.com` or `googleusercontent.com`, and a forward lookup of that name must return the same IP.
- Or match the IP against the JSON lists of IP ranges that Google publishes for its crawlers and fetchers.
- Bing publishes a similar verification method for bingbot (reverse DNS ending in `search.msn.com`). AI crawlers are covered in [ai-crawler-access-and-llms-txt.md](ai-crawler-access-and-llms-txt.md).

```bash
# Reverse then forward lookup for one IP (Git Bash or Linux)
nslookup 66.249.66.1
nslookup crawl-66-249-66-1.googlebot.com
```

### Questions to answer

| Question | How to read it |
|---|---|
| Which sections get crawled and how often | Count verified crawler hits per URL pattern per day |
| Is crawl wasted | Share of hits on parameters, facets, internal search, redirects and errors |
| Are key pages crawled | List priority URLs with zero or rare hits in the period |
| Status code health | Share of 3xx, 4xx and 5xx served to crawlers, and which URLs |
| Speed for crawlers | Response time trend; slow responses lower crawl capacity |
| New pages | Days from publish to first crawler hit |
| Orphans | URLs crawlers hit that your site crawl never found, often old links or sitemaps |
| Mobile versus desktop crawler | Smartphone Googlebot should dominate |

A simple tally of crawler hits by status and by first path segment, from a combined-format log, works for a first look.

```bash
# Hits by status code for lines claiming Googlebot (verify IPs separately)
grep -i "googlebot" access.log | awk '{print $9}' | sort | uniq -c | sort -rn

# Hits by first path segment
grep -i "googlebot" access.log | awk '{print $7}' | cut -d/ -f2 | cut -d? -f1 | sort | uniq -c | sort -rn | head -20
```

Field positions differ between log formats. Check a few raw lines before trusting the columns.

### The Crawl stats report

Search Console's Crawl stats report (Settings) gives a sampled view without logs: total requests, download size, average response time, and splits by response code, file type, purpose (discovery or refresh) and Googlebot type, plus host status for robots.txt fetching, DNS and server connectivity. Use it when logs are not available, and say it is sampled.

## Report lines

- Name the URL pattern, the evidence (counts from logs or the crawl, sample URLs), the waste or the gap, and the fix.
- Facet and parameter traps that create unbounded URLs on a large site are High. Key pages never crawled in the log window are High. Pagination canonicalised to page 1 is High when items are only reachable through it.
- Say when log data was missing, sampled or partial, and treat counts as lower bounds.

## Related

- [crawl-and-index.md](crawl-and-index.md) shares "duplicate url". robots.txt, canonicals, status codes and the Page indexing report.
- [sitemaps.md](sitemaps.md) shares "crawl". Sitemaps as the discovery path for deep pages.
- [javascript-rendering.md](javascript-rendering.md) shares "infinite scroll". Crawlable links and rendered content.
- [site-architecture.md](site-architecture.md) shares "click depth". Flattening the hierarchy.
- [navigation-and-internal-links.md](navigation-and-internal-links.md) shares "orphan pages". Linking pages back into the structure.
- [ecommerce.md](ecommerce.md) shares "faceted navigation". Filters and variants on stores.
- [ai-crawler-access-and-llms-txt.md](ai-crawler-access-and-llms-txt.md) shares "server logs". Verifying and counting AI crawlers.
- [search-console-and-analytics.md](search-console-and-analytics.md) shares "crawl stats". Reading Search Console reports.
