# Crawling and indexing

How to prove that search engines can reach, read and index the pages that should rank, and keep out the ones that should not: robots.txt, robots meta and X-Robots-Tag, status codes, redirects, canonicals, duplicate variants and the index coverage report.

Keywords: robots.txt, meta robots, x-robots-tag, noindex, nofollow, nosnippet, canonical, rel canonical, redirect, 301, 302, 308, 404, 410, soft 404, status code, duplicate url, trailing slash, indexability, crawlability, page indexing report, 크롤링, 색인, 인덱싱, 색인 생성, 캐노니컬, 표준 URL, 리디렉션, 중복 페이지, 상태 코드

## The pipeline, and why order matters

A page reaches search results in five steps. Each step fails in its own way, so diagnose them in order and stop at the first one that breaks.

1. Discovery. The engine learns the URL from a link, a sitemap, a redirect or a feed.
2. Crawling. The crawler checks robots.txt, then fetches the URL and reads the status code and headers.
3. Rendering. Google runs the page's JavaScript in a later pass to see the final DOM. See [javascript-rendering.md](javascript-rendering.md).
4. Indexing. The engine reads robots directives, picks one canonical URL from each group of duplicates, and decides whether the page is worth keeping.
5. Serving. Ranking and snippet controls decide what shows.

Two facts trip people up more than any other.

- robots.txt controls crawling, not indexing. A blocked URL can still be indexed from links alone, shown with no snippet. To keep a page out of the index, let it be crawled and serve `noindex`.
- A crawler can only obey what it can fetch. A `noindex` or a canonical on a page blocked by robots.txt is never seen.

## Gather the evidence first

For each priority URL and one URL per template, record these once and reuse them across the audit.

```bash
# Status, final URL and number of hops, following redirects
curl -s -o /dev/null -L -w "%{http_code} %{url_effective} %{num_redirects}\n" "https://example.com/page"

# Every hop with its headers (look for Location, X-Robots-Tag, Link rel=canonical)
curl -sIL "https://example.com/page"

# Raw HTML as the smartphone crawler would request it
curl -s -A "Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X Build/MMB29P) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)" "https://example.com/page" -o page-raw.html
```

- Keep the raw HTML and the rendered DOM side by side for every key page. Titles, canonicals, robots tags and links can differ between them.
- A faked Googlebot user agent shows how the server treats that string, not how Google sees the page. Real Googlebot comes from Google's IP ranges. The ground truth is URL Inspection in Search Console (live test and indexed version).
- Some servers answer `curl -I` (a HEAD request) differently from GET. If a HEAD result looks odd, repeat with GET before reporting it.
- If the site returns 403, 429 or a bot challenge to your fetches, say so and report those checks as not tested. Never report the page as broken or empty because your own client was blocked. Do not try to get around bot protection.
- Only audit a localhost, staging or private host when the owner controls it and asked for it. Staging sites must be kept out of the index with authentication, not with robots.txt alone.

## robots.txt

### How it is read

- One file per protocol, host and port, at the root: `https://www.example.com/robots.txt` does not cover `https://shop.example.com` or `http://www.example.com`.
- Plain UTF-8 text. Google reads the first 500 KiB and ignores the rest.
- Rules sit in groups that start with one or more `User-agent:` lines. A crawler obeys only the one group with the most specific matching user agent. It does not merge that group with the `*` group, so a `Googlebot` group must repeat every rule it still needs.
- Inside the chosen group, the most specific (longest) matching path wins. When an `Allow` and a `Disallow` match with equal length, Google picks the less restrictive one, `Allow`.
- `*` matches any run of characters and `$` anchors the end of the URL. Paths are case-sensitive. `Disallow:` with an empty value allows everything.
- `Sitemap:` lines take absolute URLs, may appear anywhere, and may point to another host.
- Not supported by Google. `noindex` in robots.txt (dropped September 2019), `crawl-delay` (ignored by Google, honored by Bing and Yandex), and `host` (an old Yandex directive).

### How the status code of robots.txt is treated by Google

| robots.txt response | What Google does |
|---|---|
| 200 | Parses and obeys the file |
| 3xx | Follows up to five redirect hops, then treats it as not found |
| 4xx except 429 | Treats the site as having no restrictions, so everything may be crawled |
| 5xx or 429 | Treats the whole site as disallowed at first and stops crawling. If the error lasts, Google falls back to its last cached copy for up to about 30 days, and after that may crawl as if there were no file if the rest of the site is reachable |

A robots.txt that times out or returns 5xx is a Critical finding. It can stop crawling of the whole site.

### Audit checklist

- The file exists at the root and returns 200. A 404 is allowed, but say it means no crawl rules and no declared sitemap.
- Nothing that should rank is disallowed. Check every priority URL against the rules, including the smartphone crawler group if one exists.
- CSS, JavaScript, images and API endpoints the page needs to render are not blocked. Blocked resources can leave the rendered page empty or broken in Google's view.
- No leftover `Disallow: /` from staging. This is the most common launch-day disaster.
- Pages you want removed from the index are not blocked; they carry `noindex` instead, so the crawler can see it.
- Infinite or worthless URL spaces are blocked when they waste crawl: internal search results, endless calendars, sort and session parameters, cart and checkout steps.
- Every sitemap is listed with an absolute URL, and each listed sitemap actually loads. A stale `Sitemap:` line pointing at a 404 is its own finding, separate from whether a working sitemap exists elsewhere.
- AI crawlers are set on purpose, one decision per crawler and purpose. The full method is in [ai-crawler-access-and-llms-txt.md](ai-crawler-access-and-llms-txt.md).

### Example

```
# Keep internal search and endless sort orders out of the crawl
User-agent: *
Disallow: /search
Disallow: /*?sort=
Disallow: /*&sort=
Disallow: /cart
Allow: /

Sitemap: https://www.example.com/sitemap_index.xml
```

### Testing

- Search Console has a robots.txt report (Settings) that shows the fetched versions and errors per host. The old robots.txt Tester was retired in late 2023.
- URL Inspection says whether a URL is blocked.
- Google publishes its own open-source robots.txt parser, which implements the longest-match rule. Python's built-in `urllib.robotparser` applies rules in file order instead, so it can disagree with Google on overlapping `Allow` and `Disallow` lines. Use it only as a rough check and say so.

## Robots meta tag and X-Robots-Tag

Put indexing rules in the page head or in the HTTP response header. The header is the only option for PDFs, images and other non-HTML files.

```html
<meta name="robots" content="noindex, follow">
<meta name="googlebot" content="nosnippet">
```

```
X-Robots-Tag: noindex
X-Robots-Tag: googlebot: noindex, nofollow
```

| Directive | Effect |
|---|---|
| `noindex` | Do not show the page in results |
| `nofollow` | Do not follow links on the page |
| `none` | Same as `noindex, nofollow` |
| `nosnippet` | No text or video snippet, and no use in AI Overviews and AI Mode |
| `max-snippet:N` | Snippet at most N characters (0 means none, -1 means no limit) |
| `max-image-preview:none, standard or large` | Size of image previews |
| `max-video-preview:N` | Seconds of video preview |
| `noimageindex` | Do not index images on the page |
| `notranslate` | No translation link in results |
| `unavailable_after: <date>` | Drop the page after that date |
| `indexifembedded` | Allow indexing of content embedded through an iframe even when that URL has `noindex` |

- The HTML attribute `data-nosnippet` on a `span`, `div` or `section` keeps just that text out of snippets.
- `noarchive` no longer does anything at Google, which removed the cached page link in 2024. Bing still reads it.
- When directives conflict, the most restrictive one wins.
- Directives in a `googlebot` meta tag apply only to Google, and those in `bingbot` only to Bing.

### Checks

- No `noindex` on a page that should rank, in raw HTML, rendered DOM or header. Check all three.
- No leftover `noindex` from staging, a CMS "discourage search engines" switch, or an SEO plugin default on a whole post type.
- If the raw HTML says `noindex` and JavaScript removes it, Google may still honor the raw `noindex` and may not render the page at all. Serve the correct directive in the first response.
- A page that is both blocked in robots.txt and tagged `noindex` stays in limbo. Pick one goal: to deindex, unblock and keep `noindex` until it drops, then block if crawl waste matters.
- Robots tags inside `<body>` or after invalid head markup may be missed, because a parser that meets body content closes the head early. Put meta tags high in the head.

## Status codes

| Code | Meaning for search | Use it for |
|---|---|---|
| 200 | Page can be indexed | Real content |
| 301, 308 | Permanent move, a strong signal that the target is canonical | Moved or merged URLs |
| 302, 307, 303 | Temporary move, a weak canonical signal | Short-lived moves, geo or login bounces |
| 304 | Not modified, saves crawl | Conditional requests with `If-Modified-Since` or `ETag` |
| 404 | Gone or never existed, dropped from the index over time | Removed pages with no replacement |
| 410 | Gone on purpose, treated almost the same as 404 and sometimes dropped a little faster | Content deliberately removed |
| 401, 403 | Not indexed | Private areas |
| 429 | Slow down, crawl rate falls | Short overload only |
| 500, 502, 504 | Server errors, crawl slows and long-running errors drop pages | Never on purpose |
| 503 with `Retry-After` | Temporary unavailability | Planned maintenance of hours, not days |

- Google does not render JavaScript on pages that return a non-200 status. Content or tags injected by script on a 404 page are never seen.
- A soft 404 is a page that says "not found" or is empty but returns 200. Return a real 404 or 410. Custom error pages must keep the error status.
- Redirecting every removed page to the homepage is also treated as a soft 404. Redirect to a close equivalent or return 404 or 410.
- Keeping a site on 503 for more than a day or two risks pages dropping. For longer outages, serve a static page and keep 200 only if the content is real.
- Out of stock and discontinued product rules are in [ecommerce.md](ecommerce.md).

## Redirects

- Permanent moves use 301 or 308. Temporary ones use 302 or 307. Google treats both kinds as redirects, but only the permanent kind strongly moves the canonical.
- One hop to the final URL. Google follows up to 10 hops, but every hop costs crawl and adds latency, and long chains can lose signals. Flag any chain of two or more hops; it is worth fixing when it sits on many URLs or on key pages. A loop is Critical.
- Fold protocol and host fixes into one hop. `http://example.com/page` should go straight to `https://www.example.com/page`, not through `https://example.com/page` first.
- Server-side redirects are best. A meta refresh with zero delay is read as permanent and a delayed one as temporary. JavaScript redirects work only after rendering, so use them as a last resort.
- Point internal links, canonicals, hreflang and sitemaps at the final URL, never at a redirect.
- Keep redirects for at least a year after a move, and longer while old URLs still get links or traffic. Migration maps are in [migrations-and-redesigns.md](migrations-and-redesigns.md).

Check a sample of old URLs, every variant of the homepage, and the most-linked URLs.

```bash
for u in http://example.com/ http://www.example.com/ https://example.com/ https://www.example.com/index.html; do
  curl -s -o /dev/null -L -w "$u  %{http_code}  %{num_redirects} hop(s)  %{url_effective}\n" "$u"
done
```

## Canonicals

`rel="canonical"` is a strong hint, not a directive. Google weighs it with other signals: redirects, sitemap inclusion, internal links, hreflang, HTTPS over HTTP, and cleaner URLs. When the signals disagree, Google picks its own canonical.

### Rules

- One canonical per page, an absolute URL, in the `<head>`. A canonical in the body is ignored, and two different canonicals cancel each other.
- Every indexable page names itself. Self-referencing canonicals stop parameter and tracking variants from splitting signals.
- The target returns 200, is indexable, is not redirected, and is not blocked by robots.txt.
- Protocol, host, trailing slash and letter case match the version used in internal links and the sitemap.
- The canonical in the raw HTML and the one after rendering are identical. When they differ, Google may use either.
- Never canonical page 2 and beyond of a series to page 1. Each paginated page names itself.
- Never canonical one language version to another. Use hreflang. See [international-and-hreflang.md](international-and-hreflang.md).
- Never combine `noindex` with a canonical to another URL. The signals conflict.
- Cross-domain canonicals are allowed, for example for syndicated articles pointing to the original.
- For PDFs and other files, send the canonical in a header: `Link: <https://example.com/doc>; rel="canonical"`.

### Duplicate variants to test

Request each variant of a key URL. Each one should either 301 to the chosen version or carry a canonical that points to it.

| Variant | Example |
|---|---|
| Protocol | `http://` and `https://` |
| Host | `www.` and the bare domain |
| Trailing slash | `/shoes` and `/shoes/` |
| Letter case | `/Shoes` and `/shoes` |
| Index files | `/shoes/index.html` |
| Parameters | `?utm_source=x`, `?sort=price`, `?sessionid=` |
| Old mobile host | `m.example.com` |
| Print and AMP versions | `/print/`, `/amp/` |
| Staging or IP hosts | `staging.example.com`, the raw server IP |

### Reading the outcome

- URL Inspection shows the user-declared canonical and the Google-selected canonical. A mismatch means other signals outweigh your tag. Line up internal links, sitemap entries and redirects behind your choice.
- After a canonical fix, Google may keep the page in the old duplicate cluster for up to about two weeks while it re-evaluates (Google documentation note as reported in 2026). An unchanged canonical right after a fix does not prove the fix failed. Recheck after that window.
- Near-duplicate pages with different canonicals can still be folded together by Google if their main content is nearly the same. Make them different or merge them.

## Index coverage

When Search Console is available, compare the number of URLs that should be indexed (canonical, 200, indexable pages from your crawl or sitemap) with the indexed count in the Page indexing report. Never use a `site:` search as a count; it is a rough sample.

| Page indexing reason | What it usually means | First action |
|---|---|---|
| Crawled, currently not indexed | Google fetched it and chose not to keep it | Improve uniqueness and value, add internal links, or merge |
| Discovered, currently not indexed | Known but not fetched yet, often crawl capacity or low priority | Reduce crawl waste, link it better, check server speed |
| Duplicate without user-selected canonical | Google sees duplicates and you did not choose | Add self-referencing canonicals and consolidate |
| Duplicate, Google chose different canonical than user | Your canonical lost to other signals | Align links, sitemap and redirects, or accept Google's choice |
| Alternate page with proper canonical tag | Working as intended | None |
| Excluded by noindex tag | `noindex` found | Confirm each one is intended |
| Blocked by robots.txt | Not crawled | Confirm intended |
| Indexed, though blocked by robots.txt | Indexed from links without content | Unblock and `noindex`, or unblock and let it be indexed properly |
| Soft 404 | Thin or empty page with 200 | Add content or return 404 or 410 |
| Not found (404) | Linked or listed URL is gone | Fix the links or redirect if a replacement exists |
| Page with redirect | Listed or linked URL redirects | Update links and sitemaps to the final URL |
| Server error (5xx) | Fetch failed | Check logs and capacity |
| Redirect error | Loop, chain too long, empty or bad target | Fix the redirect |
| Blocked due to unauthorized request (401) or access forbidden (403) | Login or firewall | Confirm intended, or allow the crawler |

- Report "inferred" when no Search Console access exists, and list the checks that needed it.
- Index bloat means many indexed URLs with no search value: tag archives, internal search results, filter combinations, thin location pages. It dilutes crawl and quality signals. Remove, merge, `noindex` or block them, depending on whether they hold links or traffic.
- Google crawls with the smartphone crawler for all sites. Robots tags, canonicals and content on the mobile version are the ones that count. See [mobile-security-and-stack.md](mobile-security-and-stack.md).
- For one-off checks of a few URLs, use URL Inspection and its Request indexing button. For many URLs, use sitemaps. The Indexing API is only for job posting and livestream pages. See [sitemaps.md](sitemaps.md).

## Reporting crawl and index findings

- Name the URL or template, the evidence (status chain, the header or tag you saw, raw versus rendered), the impact and the fix.
- Severity. Anything that blocks indexing of pages that should rank is Critical: a site-wide disallow, a stray `noindex`, a 5xx robots.txt, a redirect loop, canonicals to error pages. Wrong canonicals on templates and long chains on key pages are High. Single stray variants are Medium.
- If the crawl stopped early, say where and why, and treat counts as lower bounds.
- If robots.txt blocks everything or the site cannot be reached, stop and report that. Never describe the site as empty.

## Related

- [crawl-budget-facets-and-logs.md](crawl-budget-facets-and-logs.md) shares "duplicate url". Parameters, faceted navigation, pagination, crawl budget and server logs.
- [javascript-rendering.md](javascript-rendering.md) shares "noindex". Raw versus rendered tags and what Google does with script-injected directives.
- [sitemaps.md](sitemaps.md) shares "indexing". Sitemaps, IndexNow and the Indexing API as discovery signals.
- [search-console-and-analytics.md](search-console-and-analytics.md) shares "page indexing report". URL Inspection and coverage data.
- [ai-crawler-access-and-llms-txt.md](ai-crawler-access-and-llms-txt.md) shares "robots.txt". Per-crawler decisions for AI bots.
- [migrations-and-redesigns.md](migrations-and-redesigns.md) shares "redirect". Redirect maps for moves.
- [url-design.md](url-design.md) shares "trailing slash". Choosing the URL form the canonical should point to.
- [seo hub](../seo.md) for the audit order.
