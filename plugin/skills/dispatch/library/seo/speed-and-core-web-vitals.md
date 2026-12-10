# Speed and Core Web Vitals for search

How to judge a site's Core Web Vitals the way Google does, find which part of each metric is slow, and turn that into ranked fixes in an SEO audit.

Keywords: core web vitals, cwv, lcp, inp, cls, ttfb, fcp, page speed, pagespeed insights, psi, crux, chrome ux report, field data, lab data, lighthouse, 75th percentile, lcp subparts, page experience, 코어 웹 바이탈, 페이지 속도, 사이트 속도, 로딩 속도, 웹 성능, 필드 데이터, 라이트하우스

## Thresholds

Google judges each metric on field data from real Chrome users, at the 75th percentile of page loads, separately for mobile and desktop. A page passes a metric when at least 75 percent of visits are in the good range.

| Metric | Measures | Good | Needs improvement | Poor |
|---|---|---|---|---|
| LCP, Largest Contentful Paint | Loading of the main content | 2.5 s or less | 2.5 to 4 s | over 4 s |
| INP, Interaction to Next Paint | Responsiveness to taps, clicks and keys | 200 ms or less | 200 to 500 ms | over 500 ms |
| CLS, Cumulative Layout Shift | Visual stability | 0.1 or less | 0.1 to 0.25 | over 0.25 |
| FCP, First Contentful Paint (diagnostic) | First text or image | 1.8 s or less | 1.8 to 3 s | over 3 s |
| TTFB, Time to First Byte (diagnostic) | Server and network response | 0.8 s or less | 0.8 to 1.8 s | over 1.8 s |

- INP replaced FID as a Core Web Vital on 12 March 2024, and FID was removed from the Chrome field tools in September 2024. Do not report FID.
- The thresholds have not changed since the metrics were defined. Claims of a tightened LCP, a "Core Web Vitals 2.0" or new stability metrics come from blogs, not from Google. Ignore them.
- The full list of web vitals and performance budgets for engineering is in [web vitals and budgets](../experiment-loop/web-vitals-and-budgets.md).

## How much it matters for ranking

Core Web Vitals are part of Google's page experience signals. They matter most when competing pages are similar in relevance and quality, so they are closer to a tiebreaker than a lever. A slow page with the best answer can still win. Do not promise ranking gains from speed. Do report speed as a conversion and user issue too, which it is regardless of rankings.

Page experience is guidance, not one ranking system. HTTPS is a light signal. The standalone Page Experience report was removed from Search Console; use the Core Web Vitals and HTTPS reports. Mobile and security checks are in [mobile-security-and-stack.md](mobile-security-and-stack.md).

## Field data versus lab data

| | Field data | Lab data |
|---|---|---|
| Source | Chrome UX Report (CrUX): real Chrome users, 28-day rolling window | Lighthouse in PageSpeed Insights, Chrome DevTools, WebPageTest |
| Use | Judging pass or fail, the numbers Google uses | Finding causes and testing fixes |
| INP | Measured | Not measured; Total Blocking Time is only a proxy |
| Available | Only for pages and origins with enough Chrome traffic | Always |

Rules for reporting.

- Judge on field data. Label lab numbers as lab.
- Report mobile and desktop separately. An all-devices view can hide a mobile failure.
- If CrUX has no data for a URL, it falls back to the origin. If the origin has none either (a 404 from the CrUX API), the site has too little Chrome traffic. Say so, use lab data to find likely problems, and never present a lab number as the field result.
- A Lighthouse performance score is a lab heuristic. Report the metrics and the audits behind it, not the score alone.
- Mobile lab runs in PageSpeed Insights became slower in December 2024 when CPU throttling was raised. Do not compare mobile lab Total Blocking Time across that date.
- Search Console's Core Web Vitals report groups similar URLs and shows the group's status from field data. Use it to find failing templates.

## Getting the data

### PageSpeed Insights

The web tool or the API (`GET https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=...&strategy=MOBILE`, optional `category` values `PERFORMANCE`, `ACCESSIBILITY`, `BEST_PRACTICES`, `SEO`). It returns a Lighthouse lab run plus CrUX field data for the URL (`loadingExperience`) and the origin (`originLoadingExperience`). Each field metric has a p75 value, a distribution and a category. An API key is optional but gives a quota of 25,000 queries a day and 240 a minute. Report the Lighthouse version the response names, rather than assuming the newest.

### CrUX API

`POST https://chromeuxreport.googleapis.com/v1/records:queryRecord` with an API key sent in the `X-Goog-Api-Key` header. Ask by `origin` or `url`, optionally a `formFactor` of `PHONE`, `DESKTOP` or `TABLET`.

- Metric names include `largest_contentful_paint`, `interaction_to_next_paint`, `cumulative_layout_shift`, `first_contentful_paint`, `experimental_time_to_first_byte`, `round_trip_time` (which replaced the effective connection type in 2025), `navigation_types` and `form_factors`.
- Since early 2025 it also returns LCP resource type and the four LCP image subparts (see below).
- The CLS p75 comes back as a string such as `"0.05"`. Parse it as a number.
- The last histogram bin has no `end`.
- Updated daily, with about a two-day lag. Free, 150 queries a minute shared with the History API.

### CrUX History API

`POST https://chromeuxreport.googleapis.com/v1/records:queryHistoryRecord`, same request shape. It returns weekly collection periods (25 by default; a parameter allows more, up to about 40, unverified) as time series, updated on Mondays. Ineligible weeks come back as `"NaN"` densities and `null` percentiles; skip them. Use it to show whether a metric is improving, stable or getting worse, and to line a regression up with a release date.

The old CrUX Dashboard in Looker Studio was shut down at the end of November 2025. Use CrUX Vis or the APIs.

### Many pages at once

PageSpeed Insights tests one URL per call. For a site-wide lab sweep after a deploy, run Lighthouse over a list of URLs (open-source tools crawl a site and run Lighthouse on each route, reporting a median per category), or use Search Console's grouped report for field status. Treat site-wide lab medians as a regression check, not as the field verdict.

## Diagnose LCP

LCP splits into four subparts. Find the biggest one before fixing anything.

| Subpart | What it is | Typical fixes |
|---|---|---|
| Time to first byte | Server and network until the first byte | Caching, a CDN, faster backend, fewer redirects. Aim under 0.8 s |
| Resource load delay | From first byte until the browser starts fetching the LCP resource | Put the LCP image in the HTML (not CSS or script), `fetchpriority="high"`, a preload hint, never lazy load it |
| Resource load duration | Download time of the LCP resource | Compress, size correctly, modern formats (WebP, AVIF), responsive `srcset`, CDN |
| Element render delay | From resource loaded until painted | Remove render-blocking CSS and scripts, inline critical CSS, avoid client-side rendering of the hero, fonts that do not hide text |

Total LCP is the sum of the four. CrUX reports the subparts for pages whose LCP element is an image. When the LCP element is text, look at TTFB, render-blocking resources and fonts.

Common causes. Unoptimized hero image, hero injected by JavaScript, lazy-loaded hero, slow TTFB, render-blocking third-party scripts, web fonts that delay text.

## Diagnose INP

INP is the slowest interaction (roughly the worst, ignoring outliers) during a visit. It splits into input delay (main thread busy when the user acts), processing time (event handlers) and presentation delay (rendering the next frame).

- Break long tasks into chunks under 50 ms. Yield to the main thread between steps.
- Keep event handlers light; defer non-urgent work.
- Cut and defer third-party scripts (chat, tag managers, ads, A/B testing).
- Keep the DOM small. Very large DOMs (thousands of nodes; some audit tools warn around 1,500) slow every update.
- Avoid layout thrashing (reading layout then writing styles repeatedly).
- Reduce hydration cost on framework sites.

Lab tools cannot measure INP. Use field data, or record interactions in the DevTools Performance panel.

## Diagnose CLS

- Images, video and iframes without `width` and `height` (or an `aspect-ratio`).
- Ads, embeds and banners without reserved space.
- Content inserted above existing content after load, such as cookie bars pushing the page, late promos, or "related" blocks.
- Web fonts that swap with different metrics. Use `font-display: swap` or `optional`, preload key fonts, and adjust fallback font metrics.
- Animations that move layout properties instead of `transform`.

Shifts within 500 ms of a user input do not count.

## Fix order

1. The metric that fails in field data on the template with the most search traffic.
2. Within LCP, the largest subpart.
3. Fixes that help all three metrics: fewer and later third-party scripts, a lighter main thread.

Engineering detail for each fix lives in `lean-code` and `experiment-loop`: see [frontend performance](../experiment-loop/frontend-performance.md) and [web page benchmark](../experiment-loop/web-page-benchmark.md). This file decides what matters for search; those decide how to build it.

## Tooling notes (snapshot)

These change often. Check before quoting them.

- Lighthouse 13 (October 2025) moved performance audits to insight-based audits aligned with the DevTools Performance panel and removed some legacy audits. The performance score weighting did not change. The PWA category was removed in Lighthouse 12.
- A source reports a Lighthouse "Agentic Browsing" category added during 2026 that returns a pass ratio rather than a 0 to 100 score (unverified). See [agent-readiness.md](agent-readiness.md).
- A source reports that Chrome measures soft navigations in single page apps by default from version 151 and that CrUX added experimental soft navigation metrics in late 2026, with no ranking use (unverified). Ranking still uses full page loads.
- Share-of-origins figures (how many sites pass all three metrics) are published in the CrUX release notes each month. Quote them only with the month and source; they go stale fast.

## Report template

```
## Core Web Vitals: <URL or origin>, <mobile or desktop>

Field data (CrUX, 28 days ending <date>)
| Metric | p75 | Rating | Good threshold | Good / NI / Poor share |
| LCP | | | 2,500 ms | |
| INP | | | 200 ms | |
| CLS | | | 0.1 | |
| FCP | | | 1,800 ms | |
| TTFB | | | 800 ms | |

Trend (CrUX History, weekly): <improving, stable, worse>, change <x> percent since <date>
Lab (Lighthouse <version>): performance <score>, LCP element <element>, largest LCP subpart <name>
Top opportunities: <audit, estimated saving>
Fixes in order: <fix, metric, evidence, effort>
Data notes: <no field data, origin fallback, lab only>
```

## Related

- [mobile-security-and-stack.md](mobile-security-and-stack.md) shares "page experience". Mobile usability and HTTPS checks.
- [javascript-rendering.md](javascript-rendering.md) shares "hydration". Rendering strategy and script cost.
- [images-and-video.md](images-and-video.md) shares "lcp image". Image formats, sizing and lazy loading.
- [search-console-and-analytics.md](search-console-and-analytics.md) shares "core web vitals report". Search Console and API access.
- [monitoring-and-drift.md](monitoring-and-drift.md) shares "regression". Catching speed regressions after releases.
- [web vitals and budgets](../experiment-loop/web-vitals-and-budgets.md) shares "core web vitals". Budgets and CI enforcement.
- [frontend performance](../experiment-loop/frontend-performance.md) shares "lcp". Engineering fixes by layer.
- [web page benchmark](../experiment-loop/web-page-benchmark.md) shares "page speed". Measuring a branch against a baseline.
