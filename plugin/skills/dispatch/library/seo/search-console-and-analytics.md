# Search Console, Bing Webmaster Tools and analytics

How to get and read the owner's own search and traffic data (Google Search Console, Bing Webmaster Tools, GA4 or a privacy-first analytics tool) without misreading what the numbers mean.

Keywords: google search console, gsc, search analytics, performance report, url inspection, page indexing report, bing webmaster tools, ga4, google analytics 4, organic traffic, landing pages, clicks, impressions, ctr, average position, consent mode, matomo, posthog, 서치 콘솔, 구글 서치 콘솔, 빙 웹마스터, 구글 애널리틱스, 자연 검색 유입, 클릭률, 노출수, 평균 순위, 검색 노출

## Access levels decide what you can claim

| Access | What you can check | What stays inferred |
|---|---|---|
| None, public site only | Crawl, render, robots, sitemaps, PageSpeed Insights and CrUX for public URLs, Rich Results Test | Indexation counts, queries, clicks, traffic |
| An API key (Google Cloud) | PageSpeed Insights, CrUX and CrUX History, Natural Language API, Knowledge Graph Search, Web Risk | Same as above |
| Search Console access | Queries, pages, clicks, impressions, CTR, position, URL Inspection, Page indexing, sitemaps, Core Web Vitals report, manual actions, links | Conversions and on-site behavior |
| Analytics access | Organic sessions, landing pages, engagement, key events | Queries |
| Ads account | Keyword Planner volumes | |

State the access level at the top of the report. List every check that needed access you did not have, and label every number as measured (with source and date range) or estimated.

When a tool or credential is tied to one property, make sure it is the audited site's property. Never pull data from a default or different property and present it as the audited site's.

## Google Search Console

### Properties

- Domain property (`sc-domain:example.com`) covers every protocol and subdomain. Verified by DNS. Prefer it.
- URL-prefix property (`https://www.example.com/`) covers only that prefix. Useful for a section or when DNS access is not available.
- Access is granted per user in Settings, Users and permissions. Full permission is enough for reading reports; Owner is needed for some actions, including the Indexing API. A service account is added by its email address like any user.

### Performance report (Search results)

Dimensions are query, page, country, device, search appearance and date. Metrics are clicks, impressions, CTR and average position. Search types are web, image, video and news, plus Discover and Google News as separate reports.

Reading rules.

- Data lags about two to three days and covers about 16 months. Export anything you need to keep longer.
- Average position is an average of the topmost position per impression, weighted by impressions. A new page ranking 80th for many queries drags the average down even when nothing got worse.
- Queries that are rare or could identify a person are anonymized and hidden. Rows by query therefore do not add up to the site total. Take site totals from a query with no query or page dimension. Never sum query rows and call it the total.
- The interface shows 1,000 rows per table. The API returns up to 25,000 rows per request, paginated with `startRow`, and filters support regular expressions in RE2 syntax.
- Clicks from AI Mode are counted in the normal web totals, so classic and AI traffic cannot be cleanly split from totals. Google's AI features are covered in [google-ai-features-guidance.md](google-ai-features-guidance.md).
- A source reports a Search Console logging error that made impressions, CTR and average position unreliable from 13 May 2025 to 27 April 2026, with clicks unaffected and no backfill (unverified). Treat impression and position trends across that window with care, and expect an apparent drop in impressions when the fix landed.
- A source reports newer Search Console features: a branded versus non-branded query filter (from November 2025), a natural-language report configuration helper (2026), a Generative AI performance report with impressions only for AI Overviews and AI Mode (2026), a multimodal search type filter for Lens and image searches (2026), and verified social and video platform accounts as properties (2026) (all unverified). Use them when the interface shows them; do not invent API parameters for them.

### Quick wins from the performance report

1. Queries where the page sits in positions 4 to 10 (or 8 to 20 for page two) with high impressions. Small improvements move real clicks. The method is in [rankings-push.md](rankings-push.md).
2. Pages with high impressions and CTR well below what their position usually earns. Rewrite the title and description to match the intent. See [on-page.md](on-page.md).
3. Queries where two or more of your pages swap places. Possible cannibalization; see [keyword-research-and-clustering.md](keyword-research-and-clustering.md).
4. Pages that lost clicks between two equal periods. See [traffic-drops-and-recovery.md](traffic-drops-and-recovery.md).

### URL Inspection

Shows Google's view of one URL: whether it is on Google, coverage state, whether robots.txt allows it, whether indexing is allowed or blocked by a meta tag or header, the page fetch result (success, soft 404, blocked, not found, access denied, server error, redirect error), last crawl time, crawled as mobile or desktop, the user-declared canonical and the Google-selected canonical, and detected rich result types. The live test fetches and renders the page now and shows the rendered HTML, screenshot and blocked resources.

The URL Inspection API returns the same fields with a quota of 2,000 inspections a day and 600 a minute per property. Use it to check the index status of a sample of priority URLs. Report canonical mismatches as their own table.

### Other reports to read in an audit

| Report | What to look for |
|---|---|
| Page indexing | Indexed versus not indexed counts and the reasons. The reason table is in [crawl-and-index.md](crawl-and-index.md) |
| Sitemaps | Submitted files, last read date, errors, submitted counts. Indexed truth comes from the Page indexing report filtered by sitemap |
| Core Web Vitals | Failing URL groups by template, mobile and desktop |
| HTTPS | URLs not served over HTTPS |
| Enhancements (rich results) | Errors and warnings per structured data type |
| Manual actions | Any action means a human reviewer found a policy violation. Critical |
| Security issues | Hacked content, malware, social engineering. Critical |
| Links | Top linked pages, top linking sites, anchor text, internal links per page |
| Crawl stats | Request volume, response times, status codes, host problems. See [crawl-budget-facets-and-logs.md](crawl-budget-facets-and-logs.md) |
| Removals | Temporary removals someone requested, which can explain a page missing from results |

### API notes

| API | Quota (per Google's docs as reported by the source) |
|---|---|
| Search Analytics | 1,200 queries a minute per site and per user; 30 million a day per project |
| URL Inspection | 600 a minute and 2,000 a day per site |
| Indexing API | 200 publish requests a day, 380 requests a minute in total, only for job posting and livestream pages |

- Country codes in the API are ISO 3166-1 alpha-3 (`USA`, `GBR`, `DEU`).
- `discover` and `googleNews` types have no query dimension and no position.
- Use read-only scopes (`webmasters.readonly`, `analytics.readonly`) for audits. Request the Indexing API scope only when it is needed.
- On 429 or 5xx, retry with exponential backoff (1, 2, 4, 8, 16 seconds plus random jitter) and honor a `Retry-After` header.

## Bing Webmaster Tools

Bing's index feeds Bing search, Microsoft Copilot answers and several other engines that license it, so it matters for AI visibility as well as Bing traffic.

- Verify the site (it can import from Search Console).
- Read search performance, the index explorer and URL inspection, crawl information, backlinks (Bing shows link data for verified sites, including a comparison between your own verified properties), and its SEO reports.
- Submit sitemaps and use IndexNow for fast discovery. See [sitemaps.md](sitemaps.md).
- Bing honors `crawl-delay` in robots.txt and has its own crawl control setting. A tight crawl delay can slow Bing indexing of a large site.
- AI performance reporting for Copilot citations is covered in [ai-visibility-measurement.md](ai-visibility-measurement.md).

## GA4

### Organic segment

Filter on the session default channel group equal to Organic Search. For landing pages, use the `landingPage` dimension. Useful metrics are sessions, total users, engaged sessions, engagement rate, average engagement time and key events (which replaced "conversions" in 2024). Bounce rate in GA4 is the inverse of engagement rate.

The Data API (`runReport` on `properties/<id>`) takes dimensions, metrics, up to four date ranges for period comparison, and filters. Quotas are token-based per property (about 25,000 tokens a day, 5,000 an hour, 10 concurrent requests); set `returnPropertyQuota` to watch use. A service account needs at least the Viewer role on the property.

### Reading rules

- GA4 counts sessions; Search Console counts clicks. They never match. Compare trends, not totals.
- Consent. In the EEA, Consent Mode v2 with denied defaults means unconsented visits are not recorded as normal sessions, and modelled data may fill part of the gap. EU organic counts look lower than before 2024 for this reason, not because of SEO. Note whether consent mode is configured and how defaults are set, and say EU numbers are conservative. The Digital Markets Act has applied to Google since 7 March 2024; treat year-over-year EU comparisons across that date with care.
- Google kept third-party cookies in Chrome (decision of July 2024) and retired most Privacy Sandbox APIs in October 2025. Do not recommend "cookieless attribution" projects as an SEO priority. Consent Mode v2 and server-side tagging are the current recommendations for EU signal loss.
- AI referrals. A source reports that GA4 added a native AI Assistants channel in 2026 for sessions from ChatGPT, Gemini, Claude, DeepSeek, Copilot and Grok, excluding Google AI Overviews and AI Mode, with no backfill (unverified). Many AI visits arrive without a referrer and land in Direct, so any AI channel undercounts. The full method is in [ai-referral-attribution.md](ai-referral-attribution.md).
- Tracking breaks look like traffic drops. Before diagnosing an SEO drop, check that the tag fires on every template and that nothing changed in consent or filters. See `data-analysis` and [traffic-drops-and-recovery.md](traffic-drops-and-recovery.md).

## Privacy-first analytics (Matomo, PostHog and similar)

The method is the same whatever the tool.

1. Define organic search explicitly and write the definition in the report. In Matomo the standard segment is `referrerType==search`. In PostHog use the session channel type equal to Organic Search when available, otherwise a list of search engine referring domains.
2. Pull organic visits per day, top organic landing pages, and splits by device, country and referrer.
3. Expect keyword data to be mostly "not provided". Browsers hide search terms. Use landing pages as the substitute and send query questions to Search Console.
4. Expect counts to differ from GA4 because of segmentation, attribution windows, bot filtering and cookieless identification. Compare trends.
5. Use read-only credentials. Analytics connectors that can also write (create dashboards, delete data) must be used with read-only keys, and only read queries.
6. If a referrer property is missing because autocapture or web analytics is off, report that instead of reporting zero organic traffic.

## Other Google APIs that help an audit

| API | Use | Caution |
|---|---|---|
| Cloud Natural Language | Entities with salience, sentiment, content categories for a page's text | An internal diagnostic only. It is not Google's quality or E-E-A-T scoring. Needs billing enabled; free monthly units |
| Knowledge Graph Search | Whether a brand or person is a known entity, and how it is described | Presence there is not a ranking factor |
| Web Risk | Whether a URL is flagged for malware or social engineering | Explains sudden deindexing and browser warnings |
| Custom Search JSON | Programmatic results | Closed to new customers since 2025; do not plan around it |
| YouTube Data | Video research. See [images-and-video.md](images-and-video.md) | Quota counted in units |
| Keyword Planner (Ads API) | Search volume ranges and ideas. See [keyword-research-and-clustering.md](keyword-research-and-clustering.md) | Needs an Ads account; volumes are ranges for low-spend accounts |

## Report templates

```
## Search Console performance: <property>, <start> to <end>, <search type>
Totals (from a dimensionless query): clicks, impressions, CTR, average position
Top queries: query, clicks, impressions, CTR, position
Top pages: page, clicks, impressions, CTR, position
Quick wins (position 4 to 10, high impressions): query, position, impressions, clicks, CTR, page, next step
Device split: device, clicks, impressions, CTR, position
Data notes: lag, anonymized queries, any known reporting incidents in the range
```

```
## Index status sample: <property>, <n> URLs inspected
Summary: indexed, not indexed, neutral, errors (count and share)
Detail: URL, verdict, coverage state, fetch state, Google canonical, last crawl
Canonical mismatches: URL, user canonical, Google canonical
Common issues: issue, count, priority, action
Rich results detected: URL, type, status
```

## Related

- [crawl-and-index.md](crawl-and-index.md) shares "page indexing report". Reasons and fixes for unindexed pages.
- [sitemaps.md](sitemaps.md) shares "indexnow". Submission tools for Google and Bing.
- [speed-and-core-web-vitals.md](speed-and-core-web-vitals.md) shares "crux". Field data APIs.
- [rankings-push.md](rankings-push.md) shares "striking distance". Using position data to pick pages.
- [traffic-drops-and-recovery.md](traffic-drops-and-recovery.md) shares "traffic drop". Diagnosing with equal date ranges.
- [ai-referral-attribution.md](ai-referral-attribution.md) shares "ai referrals". Counting visits from AI assistants.
- [monitoring-and-drift.md](monitoring-and-drift.md) shares "baseline". Watching for regressions.
- [tracking debugging](../data-analysis/tracking-debugging.md) shares "analytics". Fixing broken tags before reading trends.
