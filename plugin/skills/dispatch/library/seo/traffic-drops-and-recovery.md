# Traffic drops and recovery

How to diagnose a fall in organic traffic: confirm it is real, find where it is concentrated, line it up against site changes, tracking changes, seasonality and search engine updates, separate technical, content, link and results-page causes, and plan a measured recovery.

Keywords: traffic drop, organic traffic decline, ranking drop, lost rankings, core update, spam update, algorithm update, google search status dashboard, manual action, seasonality, tracking error, click-through drop, ai overviews impact, recovery plan, 트래픽 감소, 순위 하락, 코어 업데이트, 구글 업데이트, 수동 조치, 계절성, 트래픽 회복, 원인 분석

## When to open this file

"Our traffic dropped", "rankings fell after an update", or a monitoring alert. Baselines and drift checks are in [monitoring-and-drift.md](monitoring-and-drift.md); Search Console and analytics reading rules in [search-console-and-analytics.md](search-console-and-analytics.md); moving a single page back up in [rankings-push.md](rankings-push.md).

## Defaults when nobody can be asked

- Compare equal periods: the 28 days after the drop against the 28 days before, and the same 28 days a year earlier for seasonality.
- Use Search Console clicks as the main measure of organic search; analytics sessions as the second.
- Every cause is a hypothesis until evidence supports it. A date overlap with an update is never proof.
- Do not recommend large rewrites, deletions or disavows before the diagnosis is done.

## Step 1. Is the drop real?

1. Check both sources. Search Console clicks fell but analytics did not, or the reverse, points to measurement. Analytics alone dropping often means a tag, consent banner, filter, domain or redirect change broke tracking (see [tracking debugging](../data-analysis/tracking-debugging.md)).
2. Check Search Console's own notes and known data issues for the period. One source reports a logging error that made impressions, click-through and position unreliable from May 2025 to April 2026 while clicks stayed correct (unverified); where such notes exist, rely on clicks.
3. Check seasonality: the same period last year, and the query trend in Google Trends.
4. Check whether demand fell rather than visibility: impressions down with stable position means fewer searches; position down means lost rankings; impressions stable with clicks down means a click-through problem (a new results-page feature, an AI Overview, a worse title, or a rich result lost).

## Step 2. Where is it concentrated?

Split the change by:

- page and template (one section or the whole site);
- query (branded or not, head terms or long tail, one topic cluster);
- device and country;
- search type and appearance (web, image, video, News, Discover; rich results lost);
- directory or subdomain.

A drop concentrated on one template or directory usually points to a technical or content cause there. A broad, even drop across topics often lines up with a core update or site-wide quality signals. A drop on branded queries points to demand, reputation or a navigational change, not SEO.

## Step 3. Line it up against changes

Build a timeline of everything that changed around the drop date:

| Kind | Examples | Where to look |
|---|---|---|
| Site releases | Templates, navigation, rendering, URL changes, migrations, redesigns | Deploy logs, the team, drift comparisons ([monitoring-and-drift.md](monitoring-and-drift.md)) |
| Indexing controls | robots.txt, `noindex`, canonicals, redirects, sitemaps | Page indexing report, URL Inspection, crawl ([crawl-and-index.md](crawl-and-index.md)) |
| Server health | Errors, timeouts, slow responses, blocked bots or CDN rules | Crawl stats report, server logs ([crawl-budget-facets-and-logs.md](crawl-budget-facets-and-logs.md)) |
| Content | Pages removed, merged, rewritten, dates bumped, thin pages published at scale | CMS history, archived copies |
| Links | Lost links, a removed partner, a link scheme flagged | Links report, backlink data ([backlink-audit.md](backlink-audit.md)) |
| Penalties and security | Manual actions, hacked content, security issues | Search Console Security and Manual Actions |
| Search engine updates | Core, spam, reviews and Discover updates | Google Search Status Dashboard (status.search.google.com) |
| Results page changes | AI Overviews, new features, more ads, competitors | Manual checks of the main queries |

For search engine updates, list every confirmed update in the window, not only the most recent; overlapping rollouts are common. A drop that starts mid-rollout and continues after it ended is more likely related than one that started weeks before.

Confirmed updates (Google Search Status Dashboard) the sources record for 2025 and 2026; the later ones could not be checked here:

| Update | Dates |
|---|---|
| March 2025 core update | 13 to 27 March 2025 |
| June 2025 core update | 30 June to 17 July 2025 |
| August 2025 spam update | 26 August to 22 September 2025 |
| December 2025 core update | 11 to 29 December 2025 (reported) |
| February 2026 Discover update | 5 to 27 February 2026 (reported, Discover only) |
| March 2026 spam update | 24 March 2026, under a day (reported) |
| March 2026 core update | 27 March to 8 April 2026 (reported) |
| May 2026 core update | 21 May to 2 June 2026 (reported) |
| June, August and September 2026 spam updates | Late June, mid August, late September to early October 2026 (unverified) |

Google also says it ships smaller core changes it does not announce, so not every movement has a named update. Descriptions of what an update "targeted" are usually third-party interpretation; Google's statement for core updates is generic.

## Step 4. Diagnose by cause

| Evidence | Likely cause | Next step |
|---|---|---|
| Pages dropped out of the index, crawl errors, rendering changes | Technical | Fix and request re-crawl; see [crawl-and-index.md](crawl-and-index.md), [javascript-rendering.md](javascript-rendering.md) |
| A migration or URL change around the date | Migration fault | Check redirect mapping and parity; see [migrations-and-redesigns.md](migrations-and-redesigns.md) |
| Manual action notice | Policy violation | Fix, document, reconsideration request; see [link-spam-policy-and-paid-links.md](link-spam-policy-and-paid-links.md) |
| Broad loss across topics during a core update, no technical cause | Quality and helpfulness relative to competitors | Content and trust review; see [content-quality-and-eeat.md](content-quality-and-eeat.md) |
| Loss during a spam update | Spam signals (scaled content, link schemes, site reputation abuse, expired domains) | Remove the pattern; see [ai-writing-and-readability.md](ai-writing-and-readability.md#spam-policies-that-touch-content) |
| Specific pages lost to competitors with better-matched formats | Intent shift | Compare with the current top results; see [search-intent-and-sxo.md](search-intent-and-sxo.md) |
| Positions held, clicks fell | Results-page change (AI Overview, new features) or snippet | Improve titles and descriptions, target answer formats, track AI visibility; see [on-page.md](on-page.md), [google-ai-features-guidance.md](google-ai-features-guidance.md) |
| Two pages now alternate for one query | Cannibalization | Merge or re-target; see [keyword-research-and-clustering.md](keyword-research-and-clustering.md) |
| Links lost from a few strong domains | Authority loss | Reclaim or replace; see [backlink-audit.md](backlink-audit.md) |
| Map pack visibility fell, organic held | Local factors | See [local-seo.md](local-seo.md) |

## Step 5. Recover

- Fix technical causes first; they recover fastest, often within days to weeks of re-crawling.
- For core update losses, there is no quick fix. Improve the affected content substantially (not cosmetic date bumps), remove or improve unhelpful pages, and expect movement mostly at later core updates, though Google says smaller unannounced changes can also lift a site in between.
- For spam updates, remove the offending pattern fully; recovery can take months as systems re-evaluate.
- For manual actions, recovery follows an accepted reconsideration request.
- For results-page changes, accept that some clicks will not come back; measure visibility and conversions alongside clicks, and work on AI answer visibility.
- Change one thing at a time where possible, record the date, and compare equal periods afterwards.

## Report

```text
Traffic drop review: [site], [drop date]
Is it real: Search Console against analytics, data issues, seasonality
Size and shape: clicks and impressions before and after, by page, query, device, country
Timeline: releases, indexing changes, content, links, updates in the window
Most likely causes, each with evidence and confidence (observation, association, cause)
Ruled out, with evidence
Recovery plan in order, with owners and what to measure when
Not checked, and why
```

## Related

- [monitoring-and-drift.md](monitoring-and-drift.md) shares "baseline". Catching changes before they cost traffic.
- [search-console-and-analytics.md](search-console-and-analytics.md) shares "search console". Reading the data correctly.
- [content-quality-and-eeat.md](content-quality-and-eeat.md) shares "helpful content". Core update recovery work.
- [rankings-push.md](rankings-push.md) shares "ranking drop". Recovering individual pages.
- [audit-procedure.md](audit-procedure.md) shares "audit". The full audit when the cause is unclear.
- [migrations-and-redesigns.md](migrations-and-redesigns.md) shares "migration". Drops after a move.
